# __CM

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Üretim aşaması çıkış toplamları (miktar, Miktar2, Miktar3) — üretim aşama takibi için.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@AsamaId` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_FID` | int | ✓ |  |
| 2 | `CIKANMiktar2` | decimal(38,6) | ✓ |  |
| 3 | `CIKANMiktar3` | decimal(38,6) | ✓ |  |
| 4 | `CIKAN` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__ASAMAURT](../tablolar/__ASAMAURT.md) — kolonlar: `AsamaUrt_ID, UretimAsamaAdi_FID, Uretim_FID`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md) — kolonlar: `MIKTAR, Miktar2, Miktar3, OncekiAsama, UretimAsamaAdi_FID, Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash dac5feccf3)"

    ````sql
    CREATE FUNCTION [dbo].[__CM]
    (
    	-- Add the parameters for the function here
    	@AsamaId int
    )
    RETURNS TABLE
    AS
    RETURN
    (
    select * from ((SELECT     Max(Uretim_FID) as Uretim_FID,   SUM(Miktar2) AS CIKANMiktar2, SUM(Miktar3) AS CIKANMiktar3, SUM(MIKTAR) AS CIKAN
     FROM            __URETIMASAMA AS a with(nolock)
     WHERE        (UretimAsamaAdi_FID =
                                  (SELECT        TOP (1) UretimAsamaAdi_FID
                                    FROM            __ASAMAURT AS __ASAMAURT_1 with(nolock)
    WHERE        (AsamaUrt_ID >
    (SELECT        AsamaUrt_ID
    FROM            __ASAMAURT AS ur with(nolock)
    WHERE        (Uretim_FID = a.Uretim_FID) AND (UretimAsamaAdi_FID = @AsamaId))) AND (Uretim_FID = a.Uretim_FID)))
     GROUP BY Uretim_FID, OncekiAsama) union all  (SELECT      Max(Uretim_FID),   SUM(Miktar2) AS Miktar2, SUM(Miktar3) AS Miktar3, SUM(MIKTAR) AS MIKTAR
     FROM            __URETIMASAMA with(nolock)
     WHERE        (UretimAsamaAdi_FID = - 1) AND (OncekiAsama = @AsamaId)
     GROUP BY Uretim_FID, OncekiAsama)) as tttt
    )
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CM.md`</small>
