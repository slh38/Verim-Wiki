# SP$BakimIndMasHizKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> INDMASHIZ toplamlarını yeniden hesaplar (Gider sürümünün genel hâli).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ISLEMKODU, IndMasHiz_FID, STOKDOVIZEDERI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7f2efa7b7c)"

    ````sql
    
    CREATE PROC [dbo].[SP$BakimIndMasHizKartToplamlari]
    AS
    
    BEGIN
    
    With toplamlar as (
    SELECT IndMasHiz_FID, SUM(STOKDOVIZEDERI)BORC,0 ALACAK FROM FATURADT
    WHERE IndMasHiz_FID IS NOT NULL AND (ISLEMKODU = 'FT_Alis' or ISLEMKODU = 'FT_SatisIade' or ISLEMKODU = 'IR_Alis' or ISLEMKODU = 'IR_AlisIade' or ISLEMKODU = 'FT_Mustahsil')
    Group By IndMasHiz_FID
    UNION
    SELECT IndMasHiz_FID,0,SUM(STOKDOVIZEDERI)ALACAK FROM FATURADT
    WHERE IndMasHiz_FID IS NOT NULL AND(ISLEMKODU = 'FT_Satis' or ISLEMKODU = 'FT_AlisIade' or ISLEMKODU = 'IR_Satis' or ISLEMKODU = 'IR_SatisIade')
    Group By IndMasHiz_FID
    )
    UPDATE INDMASHIZ
    SET BORC = (Select sum(BORC) from toplamlar where IndMasHiz_FID = IndMasHiz_ID),
    ALACAK = (Select sum(ALACAK) from toplamlar where IndMasHiz_FID = IndMasHiz_ID)
    Where TURU <> 'Gider'
    
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimIndMasHizKartToplamlari.md`</small>
