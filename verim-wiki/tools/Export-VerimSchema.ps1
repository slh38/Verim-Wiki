<#
.SYNOPSIS
  Verim veritabanlarının şemasını (tablo, kolon, view, SP, trigger, fonksiyon, bağımlılık, satır sayısı)
  SALT OKUNUR sorgularla çıkarır ve data/raw/<key>/schema.json olarak yazar.

.DESCRIPTION
  - Ek kurulum gerektirmez (Windows PowerShell 5.1 + .NET Framework System.Data.SqlClient).
  - SQL Server 2014 ve üzeri ile uyumludur.
  - Hiçbir veriyi değiştirmez; sadece sistem kataloglarını okur.
  - Parolalar config/sources.json'a yazılmaz; ilgili ortam değişkeninden okunur.

.EXAMPLE
  $env:VERIM_TEST_SQL_PASSWORD = '...'
  .\tools\Export-VerimSchema.ps1                 # tüm kaynaklar
  .\tools\Export-VerimSchema.ps1 -Keys test-verim3,local-verim21
#>
[CmdletBinding()]
param(
    [string[]]$Keys,
    [string]$WikiRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
$config = Get-Content (Join-Path $WikiRoot 'config\sources.json') -Raw -Encoding UTF8 | ConvertFrom-Json

function Get-ConnectionString($srv, $db) {
    $cs = "Server=$($srv.server);Database=$db;Application Name=verim-wiki-export;Connect Timeout=15;"
    if ($srv.auth -eq 'windows') { return $cs + 'Integrated Security=true;' }
    $pwd = [Environment]::GetEnvironmentVariable($srv.passwordEnv)
    if (-not $pwd) { throw "Ortam değişkeni '$($srv.passwordEnv)' tanımlı değil." }
    return $cs + "User ID=$($srv.user);Password=$pwd;"
}

function Invoke-Rows($conn, [string]$sql, [hashtable]$params) {
    $cmd = $conn.CreateCommand()
    $cmd.CommandText = $sql
    $cmd.CommandTimeout = 300
    if ($params) { foreach ($k in $params.Keys) { [void]$cmd.Parameters.AddWithValue($k, $params[$k]) } }
    $da = New-Object System.Data.SqlClient.SqlDataAdapter $cmd
    $dt = New-Object System.Data.DataTable
    [void]$da.Fill($dt)
    $cols = @($dt.Columns | ForEach-Object { $_.ColumnName })
    $list = New-Object System.Collections.Generic.List[object]
    foreach ($r in $dt.Rows) {
        $o = [ordered]@{}
        foreach ($c in $cols) { $v = $r[$c]; $o[$c] = if ($v -is [System.DBNull]) { $null } else { $v } }
        $list.Add($o)
    }
    return ,$list
}

$Q = @{
meta = @"
SELECT DB_NAME() AS db, @@SERVERNAME AS server_name,
       CAST(SERVERPROPERTY('ProductVersion') AS varchar(30)) AS product_version,
       CAST(SERVERPROPERTY('Edition') AS varchar(100)) AS edition,
       d.compatibility_level, d.collation_name, d.recovery_model_desc, d.is_auto_close_on,
       CONVERT(varchar(19), GETDATE(), 120) AS extracted_at
FROM sys.databases d WHERE d.database_id = DB_ID()
"@
objects = @"
SELECT o.object_id, s.name AS [schema], o.name, RTRIM(o.type) AS type, o.type_desc,
       CONVERT(varchar(19), o.create_date, 120) AS create_date,
       CONVERT(varchar(19), o.modify_date, 120) AS modify_date,
       OBJECT_NAME(o.parent_object_id) AS parent,
       OBJECT_DEFINITION(o.object_id) AS definition,
       tr.is_disabled, tr.is_instead_of_trigger,
       STUFF((SELECT ',' + te.type_desc FROM sys.trigger_events te WHERE te.object_id = o.object_id FOR XML PATH('')), 1, 1, '') AS trigger_events
FROM sys.objects o
JOIN sys.schemas s ON s.schema_id = o.schema_id
LEFT JOIN sys.triggers tr ON tr.object_id = o.object_id
WHERE o.is_ms_shipped = 0 AND o.type IN ('U','V','P','TR','FN','IF','TF')
ORDER BY o.type, o.name
"@
columns = @"
SELECT OBJECT_NAME(c.object_id) AS [object], c.column_id, c.name, t.name AS type,
       c.max_length, c.precision, c.scale, c.is_nullable, c.is_identity, c.is_computed,
       dc.definition AS default_value, cc.definition AS computed_definition, c.collation_name
FROM sys.columns c
JOIN sys.objects o ON o.object_id = c.object_id AND o.is_ms_shipped = 0 AND o.type IN ('U','V','IF','TF')
JOIN sys.types t ON t.user_type_id = c.user_type_id
LEFT JOIN sys.default_constraints dc ON dc.object_id = c.default_object_id
LEFT JOIN sys.computed_columns cc ON cc.object_id = c.object_id AND cc.column_id = c.column_id
ORDER BY [object], c.column_id
"@
params = @"
SELECT OBJECT_NAME(p.object_id) AS [object], p.parameter_id, p.name, t.name AS type,
       p.max_length, p.precision, p.scale, p.is_output, p.has_default_value
FROM sys.parameters p
JOIN sys.objects o ON o.object_id = p.object_id AND o.is_ms_shipped = 0
JOIN sys.types t ON t.user_type_id = p.user_type_id
ORDER BY [object], p.parameter_id
"@
indexes = @"
SELECT OBJECT_NAME(i.object_id) AS [table], i.name AS [index], i.type_desc, i.is_primary_key, i.is_unique,
       STUFF((SELECT ',' + c.name + CASE WHEN ic.is_descending_key = 1 THEN ' DESC' ELSE '' END
              FROM sys.index_columns ic JOIN sys.columns c ON c.object_id = ic.object_id AND c.column_id = ic.column_id
              WHERE ic.object_id = i.object_id AND ic.index_id = i.index_id AND ic.is_included_column = 0
              ORDER BY ic.key_ordinal FOR XML PATH('')), 1, 1, '') AS columns,
       STUFF((SELECT ',' + c.name
              FROM sys.index_columns ic JOIN sys.columns c ON c.object_id = ic.object_id AND c.column_id = ic.column_id
              WHERE ic.object_id = i.object_id AND ic.index_id = i.index_id AND ic.is_included_column = 1
              FOR XML PATH('')), 1, 1, '') AS included
FROM sys.indexes i
JOIN sys.objects o ON o.object_id = i.object_id AND o.is_ms_shipped = 0 AND o.type = 'U'
WHERE i.type > 0
ORDER BY [table], i.index_id
"@
foreign_keys = @"
SELECT fk.name, OBJECT_NAME(fk.parent_object_id) AS [table], pc.name AS [column],
       OBJECT_NAME(fk.referenced_object_id) AS ref_table, rc.name AS ref_column,
       fk.delete_referential_action_desc AS on_delete, fk.is_disabled
FROM sys.foreign_keys fk
JOIN sys.foreign_key_columns fkc ON fkc.constraint_object_id = fk.object_id
JOIN sys.columns pc ON pc.object_id = fkc.parent_object_id AND pc.column_id = fkc.parent_column_id
JOIN sys.columns rc ON rc.object_id = fkc.referenced_object_id AND rc.column_id = fkc.referenced_column_id
ORDER BY [table], fk.name
"@
dependencies = @"
SELECT OBJECT_NAME(d.referencing_id) AS referencing, d.referenced_entity_name AS referenced,
       d.referenced_minor_id, d.is_ambiguous, d.referenced_database_name
FROM sys.sql_expression_dependencies d
JOIN sys.objects o ON o.object_id = d.referencing_id AND o.is_ms_shipped = 0
WHERE d.referenced_entity_name IS NOT NULL
"@
row_counts = @"
SELECT t.name AS [table], SUM(CASE WHEN p.index_id IN (0,1) THEN p.rows ELSE 0 END) AS [rows]
FROM sys.tables t JOIN sys.partitions p ON p.object_id = t.object_id
GROUP BY t.name
"@
table_types = @"
SELECT tt.name AS type_name, c.column_id, c.name, t.name AS type, c.max_length, c.precision, c.scale, c.is_nullable
FROM sys.table_types tt
JOIN sys.columns c ON c.object_id = tt.type_table_object_id
JOIN sys.types t ON t.user_type_id = c.user_type_id
ORDER BY tt.name, c.column_id
"@
}

# Nesne bazında okuma/yazma bilgisi (hangi SP hangi tabloya YAZIYOR?)
$refEntitiesSql = @"
SELECT DISTINCT referenced_entity_name AS referenced, referenced_minor_name AS [column],
       is_selected, is_updated, is_select_all
FROM sys.dm_sql_referenced_entities(@name, 'OBJECT')
WHERE referenced_entity_name IS NOT NULL
"@

$targets = $config.databases
if ($Keys) { $targets = $targets | Where-Object { $Keys -contains $_.key } }

foreach ($t in $targets) {
    $srv = $config.servers.($t.server)
    $outDir = Join-Path $WikiRoot "data\raw\$($t.key)"
    New-Item -ItemType Directory -Force $outDir | Out-Null
    $sw = [Diagnostics.Stopwatch]::StartNew()
    Write-Host "[$($t.key)] $($srv.server) / $($t.db) ..." -NoNewline
    $conn = New-Object System.Data.SqlClient.SqlConnection (Get-ConnectionString $srv $t.db)
    try {
        $conn.Open()
        $result = [ordered]@{ source = $t }
        foreach ($k in 'meta','objects','columns','params','indexes','foreign_keys','dependencies','row_counts','table_types') {
            $result[$k] = Invoke-Rows $conn $Q[$k]
        }
        $result.meta = $result.meta[0]

        # Okuma/yazma ayrımı: SP, trigger, view, fonksiyon başına
        $usage = New-Object System.Collections.Generic.List[object]
        $failed = New-Object System.Collections.Generic.List[string]
        foreach ($o in $result.objects | Where-Object { $_.type -in 'P','TR','V','FN','IF','TF' }) {
            try {
                $rows = Invoke-Rows $conn $refEntitiesSql @{ '@name' = "[$($o.schema)].[$($o.name)]" }
                foreach ($r in $rows) { $r['referencing'] = $o.name; $usage.Add($r) }
            } catch { $failed.Add($o.name) }
        }
        $result['usage'] = $usage
        $result['usage_failed'] = $failed

        $json = $result | ConvertTo-Json -Depth 8 -Compress
        [IO.File]::WriteAllText((Join-Path $outDir 'schema.json'), $json, (New-Object System.Text.UTF8Encoding $false))
        Write-Host (" OK  nesne={0} kolon={1} kullanim={2} (bozuk ref: {3})  {4:n0} sn" -f `
            $result.objects.Count, $result.columns.Count, $usage.Count, $failed.Count, $sw.Elapsed.TotalSeconds)
    } catch {
        Write-Host " HATA: $($_.Exception.Message)" -ForegroundColor Red
    } finally { $conn.Dispose() }
}
