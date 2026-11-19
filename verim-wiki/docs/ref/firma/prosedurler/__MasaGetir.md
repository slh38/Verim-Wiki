# __MasaGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> POS masa ekranı — (isteğe göre bir departmandaki) masaları, açık adisyon faturası, tarihi, kalan borcu ve son sipariş zamanıyla listeler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@departmanId` | int |  |

## Açıklama

Parametre: `@departmanId` (0 = tüm departmanlar).

`__MASALAR LEFT JOIN FATURA ON PerFatura_FID = masa AND KAPATMA = '-' AND ACIKLAMA4 = 'AdisyonFisi'`. Dönen alanlar: masa ID/adı, `Fatura_ID` (NULL = boş masa), `TARIH`, **kalan tutar** = `NETBORC` − bu faturaya bağlı KASAISLEM/BANKAISLEM tahsilatları, `SEVKTARIHIFDT` (son eklenen satırın zamanı — mutfak/bekleme süresi), `RetailFatura_FID`.

Çağıran: GeraPOSWeb `MasaGetirRepository` (masa listesi ekranı). Benzer view: `__ViewMASALAR` (e-fatura durumlarıyla).

Not: `set statistics io, time on` satırı kodda bırakılmış (hata ayıklama kalıntısı).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `CariKart_FID, Fatura_FID, TLBORC`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA4, CariKart_FID, EFaturaNO, EFaturaTipi, Fatura_ID, KAPATMA, NETBORC, PerFatura_FID, RetailFatura_FID, SAAT, SECIM, TARIH`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, SEVKTARIHI`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `CariKart_FID, Fatura_FID, TLBORC`
- [__MASALAR](../tablolar/__MASALAR.md) — kolonlar: `Departman_FID, ID, MasaAdi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 147b830361)"

    ````sql
    CREATE PROCEDURE [dbo].[__MasaGetir]
    	@departmanId INT
    AS
    BEGIN
    	set statistics io, time on
    	SET NOCOUNT ON;
    
    IF( @departmanId=0 )
    BEGIN
    
    SELECT       dbo.__MASALAR.ID, dbo.__MASALAR.MasaAdi, dbo.FATURA.Fatura_ID, dbo.FATURA.TARIH, dbo.FATURA.NETBORC - ISNULL((SELECT SUM(ISNULL(TLBORC, 0)) FROM KASAISLEM WHERE Fatura_FID = dbo.FATURA.Fatura_ID AND CariKart_FID = dbo.FATURA.CariKart_FID), 0) - ISNULL((SELECT SUM(ISNULL(TLBORC, 0)) FROM BANKAISLEM WHERE Fatura_FID = dbo.FATURA.Fatura_ID AND CariKart_FID = dbo.FATURA.CariKart_FID), 0) as NETBORC, dbo.FATURA.EFaturaNO, dbo.FATURA.EFaturaTipi, Convert(time, dbo.FATURA.SAAT) as SAAT, dbo.FATURA.SECIM, dbo.FATURA.ACIKLAMA
    ,  (SELECT MAX(SEVKTARIHI) FROM FATURADT WITH(NOLOCK) WHERE Fatura_FID = dbo.FATURA.Fatura_ID) as SEVKTARIHIFDT , dbo.FATURA.RetailFatura_FID
    FROM            dbo.__MASALAR LEFT OUTER JOIN
                             dbo.FATURA ON dbo.__MASALAR.ID = dbo.FATURA.PerFatura_FID AND dbo.FATURA.KAPATMA = '-' AND dbo.FATURA.ACIKLAMA4 = 'AdisyonFisi' order by ID
    
    END
    else
    BEGIN
    SELECT       dbo.__MASALAR.ID, dbo.__MASALAR.MasaAdi, dbo.FATURA.Fatura_ID, dbo.FATURA.TARIH,  dbo.FATURA.NETBORC - ISNULL((SELECT SUM(ISNULL(TLBORC, 0)) FROM KASAISLEM WHERE Fatura_FID = dbo.FATURA.Fatura_ID AND CariKart_FID = dbo.FATURA.CariKart_FID), 0) - ISNULL((SELECT SUM(ISNULL(TLBORC, 0)) FROM BANKAISLEM WHERE Fatura_FID = dbo.FATURA.Fatura_ID AND CariKart_FID = dbo.FATURA.CariKart_FID), 0) as NETBORC, dbo.FATURA.EFaturaNO, dbo.FATURA.EFaturaTipi, Convert(time, dbo.FATURA.SAAT) as SAAT, dbo.FATURA.SECIM, dbo.FATURA.ACIKLAMA
    ,  (SELECT MAX(SEVKTARIHI) FROM FATURADT WITH(NOLOCK) WHERE Fatura_FID = dbo.FATURA.Fatura_ID) as SEVKTARIHIFDT , dbo.FATURA.RetailFatura_FID
    FROM            dbo.__MASALAR LEFT OUTER JOIN
                             dbo.FATURA ON dbo.__MASALAR.ID = dbo.FATURA.PerFatura_FID AND dbo.FATURA.KAPATMA = '-' AND dbo.FATURA.ACIKLAMA4 = 'AdisyonFisi' where Departman_FID = @departmanId order by ID
    END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MasaGetir.md`</small>
