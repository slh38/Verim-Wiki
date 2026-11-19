# SP$BakimTaksitToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tüm cariler için SP$BakimTaksitToplamlariWithID'yi çağırır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `CariKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 02d20a4f9e)"

    ````sql
    
    
    
    CREATE PROC dbo.[SP$BakimTaksitToplamlari]
    AS
    
    BEGIN
    
    DECLARE @xID			int,
    		@cariKart_ID	int
    
    DECLARE CARIKARTLAR CURSOR FOR SELECT DISTINCT dbo.CARIKART.CariKart_ID
    									FROM dbo.CARIKART INNER JOIN
    												dbo.TAKSITPLANI ON dbo.CARIKART.CariKart_ID = dbo.TAKSITPLANI.CariKart_FID
    OPEN CARIKARTLAR
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	EXEC DBO.SP$BakimTaksitToplamlariWithID @cariKart_ID;
    
    	FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID
    END
    CLOSE CARIKARTLAR
    DEALLOCATE CARIKARTLAR
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimTaksitToplamlari.md`</small>
