# __SEPETDETAY_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen sepet opsiyonlarını __SEPETDETAY_DEL'e kopyalar.

## Trigger bilgisi

- **Tablo:** [__SEPETDETAY](../tablolar/__SEPETDETAY.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__SEPETDETAY_DEL](../tablolar/__SEPETDETAY_DEL.md) — kolonlar: `Birimi, Fiyat, Miktar, SepetDetay_ID, Sepet_FID, StokAdi, StokDetayFiyat, StokDetay_FID, StokKart_FID, StokKodu, ToplamFiyat, ToplamMiktar`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 806cdbd3b1)"

    ````sql
    
    CREATE TRIGGER [dbo].[__SEPETDETAY_DELETE]
    ON [dbo].[__SEPETDETAY]
    AFTER DELETE
    AS
    BEGIN
        SET NOCOUNT ON;
    
    	INSERT INTO [dbo].[__SEPETDETAY_DEL]
               ([SepetDetay_ID]
          ,[Sepet_FID]
          ,[StokDetay_FID]
          ,[StokDetayFiyat]
          ,[StokKart_FID]
          ,[StokKodu]
          ,[StokAdi]
          ,[Miktar]
          ,[ToplamMiktar]
          ,[Birimi]
          ,[Fiyat]
          ,[ToplamFiyat])
    		   (select
    		    deleted.[SepetDetay_ID]
          , deleted.[Sepet_FID]
          , deleted.[StokDetay_FID]
          , deleted.[StokDetayFiyat]
          , deleted.[StokKart_FID]
          , deleted.[StokKodu]
          , deleted.[StokAdi]
          , deleted.[Miktar]
          , deleted.[ToplamMiktar]
          , deleted.[Birimi]
          , deleted.[Fiyat]
          , deleted.[ToplamFiyat] from deleted)
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPETDETAY_DELETE.md`</small>
