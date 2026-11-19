# __ViewMASALAR

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Masalar + açık adisyon faturası (KAPATMA='-', ACIKLAMA4='AdisyonFisi') + e-belge durumları + son satır zamanı — masa ekranı view'ı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ID` | int |  |  |
| 2 | `Departman_FID` | int | ✓ |  |
| 3 | `MasaAdi` | varchar(50) | ✓ |  |
| 4 | `Fatura_ID` | int | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `NETBORC` | decimal(18,6) | ✓ |  |
| 7 | `SEVKTARIHI` | datetime | ✓ |  |
| 8 | `EFaturaNO` | varchar(20) | ✓ |  |
| 9 | `EFaturaDurumu` | varchar(40) | ✓ |  |
| 10 | `EFaturaAltDurumu` | varchar(100) | ✓ |  |
| 11 | `EFaturaGIBCode` | varchar(10) | ✓ |  |
| 12 | `EFaturaTipi` | varchar(20) | ✓ |  |
| 13 | `EFaturaTuru` | varchar(20) | ✓ |  |
| 14 | `SEVKTARIHIFDT` | datetime | ✓ |  |
| 15 | `SECIM` | bit | ✓ |  |
| 16 | `SAAT` | time | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA4, EFaturaAltDurumu, EFaturaDurumu, EFaturaGIBCode, EFaturaNO, EFaturaTipi, EFaturaTuru, Fatura_ID, KAPATMA, NETBORC, PerFatura_FID, SAAT, SECIM, SEVKTARIHI, TARIH`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, SEVKTARIHI`
- [__MASALAR](../tablolar/__MASALAR.md) — kolonlar: `Departman_FID, ID, MasaAdi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b3bbdd667c)"

    ````sql
    
    CREATE VIEW [dbo].[__ViewMASALAR]
    AS
    SELECT        TOP (100) PERCENT dbo.__MASALAR.ID, dbo.__MASALAR.Departman_FID, dbo.__MASALAR.MasaAdi, dbo.FATURA.Fatura_ID, dbo.FATURA.TARIH,
                             dbo.FATURA.NETBORC, dbo.FATURA.SEVKTARIHI, dbo.FATURA.EFaturaNO, dbo.FATURA.EFaturaDurumu, dbo.FATURA.EFaturaAltDurumu,
                             dbo.FATURA.EFaturaGIBCode, dbo.FATURA.EFaturaTipi, dbo.FATURA.EFaturaTuru, dbo.FATURADT.SEVKTARIHI AS SEVKTARIHIFDT, dbo.FATURA.SECIM,
                             dbo.FATURA.SAAT
    FROM            dbo.__MASALAR WITH (NOLOCK) LEFT OUTER JOIN
                             dbo.FATURA ON dbo.__MASALAR.ID = dbo.FATURA.PerFatura_FID AND dbo.FATURA.KAPATMA = '-' AND dbo.FATURA.ACIKLAMA4 = 'AdisyonFisi' LEFT OUTER JOIN
                             dbo.FATURADT ON dbo.FATURA.Fatura_ID = dbo.FATURADT.Fatura_FID AND dbo.FATURADT.FaturaDT_ID =
                                 (SELECT        MAX(FaturaDT_ID) AS Expr1
                                   FROM            dbo.FATURADT
                                   WHERE        (Fatura_FID = dbo.FATURA.Fatura_ID))
    ORDER BY dbo.__MASALAR.ID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ViewMASALAR.md`</small>
