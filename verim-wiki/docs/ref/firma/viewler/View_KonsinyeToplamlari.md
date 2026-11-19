# View_KonsinyeToplamlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Stok başına konsinye/emanet giren-çıkan toplamı (FATURADT, ISLEMKODU IR_KonsinyeGiris/Cikis ve sözlükte olmayan IR_EmanetGiris/Cikis). SP$BakimStokKartToplamlari ve View_STOKBAKIM okur.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `ToplamGiren` | decimal(38,6) | ✓ |  |
| 3 | `ToplamCikan` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, ISLEMKODU, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$BakimStokKartToplamlari](../prosedurler/SP$BakimStokKartToplamlari.md), [View_StokBakim](../viewler/View_StokBakim.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bb251b8f4c)"

    ````sql
    
    CREATE VIEW [dbo].[View_KonsinyeToplamlari]
    AS
    
    SELECT StokKart_FID,SUM(GIRENMIKTAR) as ToplamGiren,SUM(CIKANMIKTAR) as ToplamCikan
    		FROM FATURADT
    		WHERE (ISLEMKODU = 'IR_KonsinyeGiris')
    				or (ISLEMKODU = 'IR_EmanetGiris')
    				or (ISLEMKODU = 'IR_KonsinyeCikis')
    				or (ISLEMKODU = 'IR_EmanetCikis')
    		Group By StokKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_KonsinyeToplamlari.md`</small>
