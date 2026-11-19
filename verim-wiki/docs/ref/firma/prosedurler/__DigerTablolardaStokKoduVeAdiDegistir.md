# __DigerTablolardaStokKoduVeAdiDegistir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Stok kodu/adı değişince sipariş, takım ve reçete tablolarındaki kopyaları günceller (GeraPOS).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, KODU`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `StokAdi, StokKodu`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `StokAdi, StokKodu`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ANAMAMULADI, ANAMAMULKODU`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `HAMSTOKADI, HAMSTOKKODU`

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c05d668fd6)"

    ````sql
    CREATE PROCEDURE [dbo].[__DigerTablolardaStokKoduVeAdiDegistir]
    	(
    	@stokKart_ID	INT
    	)
    AS
    BEGIN
    DECLARE	@updatedStokKodu varchar(100), @updatedStokAdi varchar(100);
    SELECT	@updatedStokKodu = STOKKODU, @updatedStokAdi = STOKADI
    		FROM STOKKART with(nolock) WHERE StokKart_ID = @stokKart_ID;
    UPDATE SIPARISDT with (readpast) SET KODU = @updatedStokKodu, ACIKLAMA = @updatedStokAdi  WHERE StokKart_FID = @stokKart_ID and DURUMKODU!='SP_Karsilandi' and DURUMKODU!='SP_Tamamlandi' and DURUMKODU!='SP_Iptal Edildi' and BARKOD is null;
    UPDATE SIPARISDT with (readpast) SET KODU = @updatedStokKodu, ACIKLAMA = @updatedStokAdi+' '+BARKOD  WHERE StokKart_FID = @stokKart_ID and DURUMKODU!='SP_Karsilandi' and DURUMKODU!='SP_Tamamlandi' and DURUMKODU!='SP_Iptal Edildi' and BARKOD is not null;--SADECE KARSILANMAMSILAR
    UPDATE __URETIMRCTDT  with (readpast)SET HAMSTOKKODU = @updatedStokKodu, HAMSTOKADI= @updatedStokAdi WHERE StokKart_FID = @stokKart_ID;
    UPDATE __URETIMRCT with (readpast) SET ANAMAMULKODU = @updatedStokKodu, ANAMAMULADI= @updatedStokAdi WHERE StokKart_FID = @stokKart_ID;
    UPDATE SIPARISTAKIMDT with (readpast) SET StokKodu = substring(@updatedStokKodu, 0, 30), StokAdi= substring(@updatedStokAdi, 0, 75) WHERE StokKart_FID = @stokKart_ID and SiparisDT_FID in (SELECT dt.SiparisDT_ID FROM SIPARISDT as dt
     where DURUMKODU!='SP_Karsilandi' and DURUMKODU!='SP_Tamamlandi' and DURUMKODU!='SP_Iptal Edildi');
    UPDATE TAKIMURUN with (readpast) SET StokKodu = substring(@updatedStokKodu, 0, 50) , StokAdi= substring(@updatedStokAdi, 0, 75) WHERE StokKart_FID = @stokKart_ID;
    RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DigerTablolardaStokKoduVeAdiDegistir.md`</small>
