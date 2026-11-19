# SP$FaturaTempTablosuOlustur

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Belge UUID'si adına global geçici tablo (##<tip>_<uuid>) oluşturup belge satırlarının toplam alanlarını içine kopyalar — ekranda belge toplamlarını hızlı hesaplamak için.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@tip` | varchar(1) |  |
| 2 | `@belge_uuid` | varchar(36) |  |

## Açıklama

Parametreler: `@tip` (ör. 'F'), `@belge_uuid`. Varsa siler, dinamik SQL ile `##F_<uuid>` tablosunu (Belge_UUID, BelgeDT_UUID, TOPLAM, KDVTL, INDTL, TOPLAMMALIYET, OTVTUTARI, TEVKIFAT_KDVSI, GIRENMIKTAR, CIKANMIKTAR, SATICIPRIMI, MIKTARI, EkVergiler, SATIRTUTARI…) PK ile oluşturur ve doldurur.

**Not:** Dinamik SQL'de UUID doğrudan birleştiriliyor; UUID kullanıcıdan gelmediği sürece risk yok. API'den çağrılması önerilmez.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_UUID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e2d8e68f4b)"

    ````sql
    
    
    
    CREATE PROC [dbo].[SP$FaturaTempTablosuOlustur]
    (
        @tip varchar(1),
        @belge_uuid varchar(36)
    )
    AS
    BEGIN
        DECLARE @SQL NVARCHAR(MAX);
        DECLARE @tblname NVARCHAR(200) = '##' + @tip + '_' + @belge_uuid;
    	DECLARE @indexadi NVARCHAR(30) = 'PK_' + @tip + '_' +@belge_uuid;
    
        -- Eğer tablo varsa sil
        IF OBJECT_ID('tempdb..' + @tblname) IS NOT NULL
            EXEC('DROP TABLE ' + @tblname);
    
        -- Dinamik CREATE TABLE sorgusu oluştur
        SET @SQL = '
        CREATE TABLE ' + @tblname + ' (
            Belge_UUID VARCHAR(36) NOT NULL,
            BelgeDT_UUID VARCHAR(36) NOT NULL,
            TOPLAM DECIMAL(18, 6),
            KDVTL DECIMAL(18, 6),
            INDTL DECIMAL(18, 6),
            TOPLAMMALIYET DECIMAL(18, 6),
            OTVTUTARI DECIMAL(18, 6),
            TEVKIFAT_KDVSI DECIMAL(18, 6),
            GIRENMIKTAR DECIMAL(18, 6),
            CIKANMIKTAR DECIMAL(18, 6),
            SATICIPRIMI DECIMAL(18, 6),
            MIKTARI DECIMAL(18, 6),
            EkVergiler DECIMAL(18, 6),
            SATIRTUTARI DECIMAL(18, 6),
            MASRAF DECIMAL(18, 6),
    		KdvFarki DECIMAL(18, 6),
    		AltIndOrani DECIMAL(18,6),
    		ALTIND DECIMAL(18,6)
            CONSTRAINT ' + QUOTENAME(@indexadi) + ' PRIMARY KEY (BelgeDT_UUID)
        );
        ';
    
        EXEC sp_executesql @SQL;
    
    	SET @belge_uuid = REPLACE(@belge_uuid,'_','-');
    
    	PRINT @belge_uuid;
    
    	IF EXISTS (SELECT 1 FROM FATURA WHERE Fatura_UUID = @belge_uuid)
    	BEGIN
    
    	SET @SQL = 'INSERT INTO [dbo].' + @tblname +
    	'([Belge_UUID],[BelgeDT_UUID],[TOPLAM],[KDVTL],[INDTL],[TOPLAMMALIYET],[OTVTUTARI],[TEVKIFAT_KDVSI],[GIRENMIKTAR],[CIKANMIKTAR],[SATICIPRIMI],[MIKTARI],[EkVergiler],[SATIRTUTARI],[KdvFarki],[MASRAF])
    	SELECT [Fatura_UUID],[FaturaDT_UUID],[TOPLAM],[KDVTL],[INDTL],[TOPLAMMALIYET],[OTVTUTARI],[TEVKIFAT_KDVSI],[GIRENMIKTAR],[CIKANMIKTAR],[SATICIPRIMI],[MIKTARI],[EkVergiler],[SATIRTUTARI],[KdvFarki],
    	[MASRAF]
    	FROM FATURADT
    	WHERE Fatura_UUID = ' + CHAR(39) + @belge_uuid + CHAR(39)
    	PRINT @SQL;
    	EXEC sp_executesql @SQL;
    	END
    
    END
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FaturaTempTablosuOlustur.md`</small>
