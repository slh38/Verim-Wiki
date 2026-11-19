# __J_FATURA_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen faturaya bağlı stok fişlerini ve satış faturasının otomatik 'Fire Fişi'ni siler.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Açıklama

- Satış faturasıysa `ACIKLAMA = '<FATURANO> nolu Fatura için Fire Fişi'` olan STOKFISI'yi siler (GeraPOS'un lokasyon stoğu yetmediğinde açtığı fire fişi).
- `STOKFISI.Fatura_FID = silinen fatura` olan tüm stok fişlerini döngüyle siler (hızlı üretim, takım ürün fişleri).

**Not:** `__FaturaWebIslemleri` fire fişini `'<FATURANO> nolu için Fire Fişi'` metniyle açıyor ("Fatura" kelimesi yok); bu trigger o metinle eşleşmez, yani web'den açılan fire fişleri bu yoldan silinmez.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md)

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
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash df1a4a211c)"

    ````sql
    
    CREATE TRIGGER [dbo].[__J_FATURA_DELETE]
       ON  [dbo].[FATURA]
       AFTER DELETE
    AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @fatura_ID int
    declare @faturaIslemTipi varchar(50), @faturaNo varchar(50)
    select @faturaIslemTipi = ISLEMTIPI, @faturaNo = FATURANO,  @fatura_ID = Fatura_ID from deleted with(nolock)
    IF(@faturaIslemTipi = 'Satış Faturası')
    BEGIN
    	declare @stokFisi_Id int
    	select @stokFisi_Id = StokFisi_ID from STOKFISI with(nolock) where ACIKLAMA = @faturaNo + ' nolu Fatura için Fire Fişi'
    
    	while((select Count(*) from STOKFISI with(nolock) where StokFisi_ID = @stokFisi_Id)>0)
    	BEGIN
    		delete STOKFISI with (readpast) where StokFisi_ID = @stokFisi_Id
    	END
    
    END
    	while((select Count(*) from STOKFISI with(nolock) where Fatura_FID = @fatura_ID)>0)
    	BEGIN
    	delete STOKFISI with (readpast) where Fatura_FID = @fatura_ID
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__J_FATURA_DELETE.md`</small>
