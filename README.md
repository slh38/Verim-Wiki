# SQL-API

Verim ERP veritabanı dokümantasyonu (`verim-wiki/`) ve ileride yazılacak API.

## Wiki'yi açmak

```powershell
cd C:\Users\USER\Desktop\SQL-API\verim-wiki
.\.venv\Scripts\mkdocs.exe serve
```

Tarayıcıda: http://127.0.0.1:8000

## Veritabanlarından güncellemek

```powershell
cd C:\Users\USER\Desktop\SQL-API\verim-wiki
$env:VERIM_TEST_SQL_PASSWORD = '...'   # test sunucusu parolası (dosyaya yazılmaz)
.\tools\Update-Wiki.ps1 -Serve
```

Ayrıntılar: `verim-wiki/docs/rehber/kullanim.md`. Yapay zeka ajanları için kurallar: `AGENTS.md`.
