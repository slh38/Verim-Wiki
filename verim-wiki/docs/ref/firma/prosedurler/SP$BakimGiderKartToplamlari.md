# SP$BakimGiderKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> INDMASHIZ (gider kartı) borç/alacak toplamlarını yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, BORC, IndMasHiz_FID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `Alacak, Borc, IndMasHiz_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ALACAK, BORC, IndMasHiz_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f379b54803)"

    ````sql
    
    CREATE PROC [dbo].[SP$BakimGiderKartToplamlari]
    AS
    
    BEGIN
    
    With toplamlar as (
    
    SELECT IndMasHiz_FID, SUM(BORC)BORC,SUM(ALACAK)ALACAK FROM KASAISLEM
    WHERE IndMasHiz_FID IS NOT NULL
    Group By IndMasHiz_FID
    UNION
    SELECT IndMasHiz_FID, SUM(BORC),SUM(ALACAK) FROM BANKAISLEM
    WHERE IndMasHiz_FID IS NOT NULL
    Group By IndMasHiz_FID
    UNION
    SELECT IndMasHiz_FID, SUM(ALACAK),SUM(BORC) FROM FATURA
    WHERE IndMasHiz_FID IS NOT NULL
    Group By IndMasHiz_FID
    )
    UPDATE INDMASHIZ
    SET BORC = (Select sum(BORC) from toplamlar where IndMasHiz_FID = IndMasHiz_ID),
    ALACAK = (Select sum(ALACAK) from toplamlar where IndMasHiz_FID = IndMasHiz_ID)
    Where TURU = 'Gider'
    
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimGiderKartToplamlari.md`</small>
