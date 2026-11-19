# __DepolarinStokMevcuduRezervli

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Stok × depo mevcudu − açık sipariş miktarı. GeraPOSWeb (DepolarinStokMevcuduRepository) kullanıyor. Depo transferlerini (ST_DepoTransferi) tamamen dışlar → transfer yapılan firmada depo mevcutları yanlış; siparişin kalanını değil tamamını (CIKANMIKTAR) düşer → kısmi sevk edilmiş sipariş fazla düşülür.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Depolar_FID` | int | ✓ |  |
| 2 | `DEPOKODU` | varchar(10) | ✓ |  |
| 3 | `DEPOADI` | varchar(20) | ✓ |  |
| 4 | `TOPLAMGIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 5 | `TOPLAMCIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 6 | `MEVCUT` | decimal(38,6) | ✓ |  |
| 7 | `StokKart_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, DEPOKODU, Depolar_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `CIKANMIKTAR, DURUMKODU, Depolar_FID, StokKart_FID`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, ISLEMKODU, StokKart_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5e4da09bfa)"

    ````sql
    CREATE FUNCTION [dbo].[__DepolarinStokMevcuduRezervli]()
    RETURNS TABLE
    AS
    RETURN
    
    select T.Depolar_FID, D.DEPOKODU, D.DEPOADI, Convert(decimal(18,6), 0) as TOPLAMGIRENMIKTAR, Convert(decimal(18,6), 0) as TOPLAMCIKANMIKTAR, SUM(T.MEVCUT) as MEVCUT, StokKart_FID from
    (select Depolar_FID, SUM(ISNULL(GIRENMIKTAR, 0)) - SUM(ISNULL(CIKANMIKTAR, 0)) - ISNULL((Select SUM(ISNULL(CIKANMIKTAR,0)) from SIPARISDT where SIPARISDT.StokKart_FID = View_STOKHAREKETLERI.StokKart_FID and SIPARISDT.Depolar_FID = View_STOKHAREKETLERI.Depolar_FID and SIPARISDT.DURUMKODU!='SP_Tamamlandi' and SIPARISDT.DURUMKODU!='SP_Karsilandi' and SIPARISDT.DURUMKODU!='SP_IptalEdildi'), 0) as MEVCUT , StokKart_FID from View_STOKHAREKETLERI where ISLEMKODU!='ST_DepoTransferi' and Depolar_FID is not null group by StokKart_FID, Depolar_FID) T LEFT JOIN DEPOLAR D ON Depolar_FID = Depolar_ID
    where StokKart_FID is not null
    Group By Depolar_FID,D.DEPOKODU,D.DEPOADI, StokKart_FID ;
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DepolarinStokMevcuduRezervli.md`</small>
