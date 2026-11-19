# View_KasaBakiyeleri

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa × döviz bazında toplam giriş (BORC), çıkış (ALACAK) ve bakiye — KASAISLEM'den hesaplanır; KASAKART toplamlarının doğrulama kaynağı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ToplamBorc` | decimal(38,6) | ✓ |  |
| 2 | `ToplamAlacak` | decimal(38,6) | ✓ |  |
| 3 | `Bakiye` | decimal(38,6) | ✓ |  |
| 4 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 5 | `KasaKart_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ALACAK, BORC, KasaKart_FID, PARABIRIMI`
- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `KasaKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$KasaBakiyeHesapla](../fonksiyonlar/FN$KasaBakiyeHesapla.md), [TGR_KASAKART_InsteadOf_Update](../triggerlar/TGR_KASAKART_InsteadOf_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c43092c47c)"

    ````sql
    CREATE VIEW dbo.View_KasaBakiyeleri
    AS
    SELECT     SUM(dbo.KASAISLEM.BORC) AS ToplamBorc, SUM(dbo.KASAISLEM.ALACAK) AS ToplamAlacak, SUM(dbo.KASAISLEM.BORC) - SUM(dbo.KASAISLEM.ALACAK)
                          AS Bakiye, dbo.KASAISLEM.PARABIRIMI, dbo.KASAKART.KasaKart_ID
    FROM         dbo.KASAISLEM INNER JOIN
                          dbo.KASAKART ON dbo.KASAISLEM.KasaKart_FID = dbo.KASAKART.KasaKart_ID
    GROUP BY dbo.KASAISLEM.PARABIRIMI, dbo.KASAKART.KasaKart_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_KasaBakiyeleri.md`</small>
