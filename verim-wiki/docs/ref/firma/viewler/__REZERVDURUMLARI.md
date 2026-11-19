# __REZERVDURUMLARI

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırlarının rezerv durumu (stoktan, üretimden, üretilecek, sevk edilen) özeti.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` 🔑 identity | int |  |  |
| 2 | `STOKADI` | varchar(100) | ✓ |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |
| 4 | `MEVCUT` | decimal(19,6) | ✓ |  |
| 5 | `SiparisMiktari` | decimal(18,6) | ✓ |  |
| 6 | `DepoSevkMiktari` | decimal(38,6) | ✓ |  |
| 7 | `BekleyenMiktar` | decimal(38,6) | ✓ |  |
| 8 | `SevkEdilenMiktar` | decimal(38,6) | ✓ |  |
| 9 | `StokSevkMiktari` | decimal(38,6) | ✓ |  |
| 10 | `UretimSevkMiktari` | decimal(38,6) | ✓ |  |
| 11 | `UretilecekMiktar` | decimal(38,6) | ✓ |  |
| 12 | `UretimdekiMiktar` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `MEVCUT, REZERVMIKAR, STOKADI, STOKKODU, StokKart_ID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `BekleyenMiktar, DepoSevkMiktari, SevkEdilenMiktar, StokKart_FID, StokSevkMiktari, Tamamlandi, UretilecekMiktar, UretimSevkMiktari`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `GERCEKLESENURT, StokKart_FID, URETIMMIKTARI, Uretim_ID`
- [__URETIMBITTI](../tablolar/__URETIMBITTI.md) — kolonlar: `Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 79ec8f83dc)"

    ````sql
    
    CREATE VIEW [dbo].[__REZERVDURUMLARI]
    AS
    SELECT        StokKart_ID, STOKADI, STOKKODU, MEVCUT, REZERVMIKAR AS SiparisMiktari,
                                 (SELECT        SUM(DepoSevkMiktari) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS DepoSevkMiktari,
                                 (SELECT        SUM(BekleyenMiktar) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS BekleyenMiktar,
                                 (SELECT        SUM(SevkEdilenMiktar) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS SevkEdilenMiktar,
                                 (SELECT        SUM(StokSevkMiktari) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv_1
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS StokSevkMiktari,
                                 (SELECT        SUM(UretimSevkMiktari) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv_2
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS UretimSevkMiktari,
                                 (SELECT        SUM(UretilecekMiktar) AS Expr1
                                   FROM            dbo.__REZERVSTOK AS rezerv_3
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)
                                   GROUP BY StokKart_FID, Tamamlandi
                                   HAVING         (Tamamlandi = 0)) AS UretilecekMiktar,
                                 (SELECT        ISNULL(SUM(URETIMMIKTARI), 0) - ISNULL(SUM(GERCEKLESENURT), 0) AS Expr1
                                   FROM            dbo.__URETIM AS uretim
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID) AND (ISNULL(URETIMMIKTARI, 0) <> ISNULL(GERCEKLESENURT, 0)) and not exists(select __URETIMBITTI.Uretim_FID from __URETIMBITTI where __URETIMBITTI.Uretim_FID = uretim.Uretim_ID)
                                   GROUP BY StokKart_FID) AS UretimdekiMiktar
    FROM            dbo.STOKKART WITH (nolock)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVDURUMLARI.md`</small>
