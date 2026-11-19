# __UrunToplamaOnayiVer

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırına ürün toplama onayı verir — rezerv tamamsa satırı UrunToplamaOnay=1 yapar, sevk edilmemiş barkodları siparişten ayırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |
| 2 | `@kullanici_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID, Siparis_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `UrunToplamaOnay`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `MIKTARI, SiparisDT_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `Kullanici_FID, SevkiyatTuru`

## Çağırdığı prosedür / fonksiyonlar

[__SiparisRezervKontrolUrunToplama](../prosedurler/__SiparisRezervKontrolUrunToplama.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b9f7df2ebb)"

    ````sql
    CREATE PROCEDURE [dbo].[__UrunToplamaOnayiVer]
    	@siparisDT_FID int,
    	@kullanici_FID int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	declare @geriDonusTip bit, @geriDonusDurum varchar(200)
    	declare @sevkiyatTuru varchar(20)
    	select  @sevkiyatTuru = _secenek.SevkiyatTuru from __SECENEKLER as _secenek where _secenek.Kullanici_FID=@kullanici_FID
    
    	if(((select UrunToplamaOnay from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) is null) or ((select UrunToplamaOnay from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) = ''))
    	BEGIN
    		if((select ISNULL(UrunToplamaOnay, 0) from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) != 1)
    		BEGIN
    			if(@sevkiyatTuru='Normal Sevkiyat')
    			BEGIN
    				DECLARE @rezervTamam bit
    				EXEC [dbo].[__SiparisRezervKontrolUrunToplama] @siparisDT_FID = @siparisDT_FID, @rezervTamam = @rezervTamam OUTPUT
    
    				if(@rezervTamam=1)
    				BEGIN
    					update SEVKIYATBARKOD with (readpast) set Siparis_FID=null, SiparisDT_FID=null, SiparisTakimDT_FID=null where SiparisDT_FID=@siparisDT_FID and ISNULL(SevkEdildi, 0)=0
    
    					update SIPARISDT with (readpast) set UrunToplamaOnay=1 where SiparisDT_ID=@siparisDT_FID
    					set @geriDonusDurum='Olumlu'
    					set @geriDonusTip = 1
    				END
    				ELSE
    				BEGIN
    					set @geriDonusDurum='Miktar Stoktan Sevk Durumunda Değil'
    					set @geriDonusTip = 0
    				END
    			END
    			ELSE IF(@sevkiyatTuru='Ürün Bazlı Sevkiyat')
    			BEGIN
    				/*Ürün bazlı barkod üretme işlemi*/
    				declare @faturaMiktari decimal(18,6), @siparisMiktari decimal(18,6)
    
    				select @faturaMiktari = ISNULL(SUM(MIKTARI),0) from FATURADT with(nolock) where SiparisDT_FID = @siparisDT_FID
    				select @siparisMiktari = MIKTARI from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID
    
    				if(@faturaMiktari!=@siparisMiktari)
    				BEGIN
    					DECLARE @rezervTamamUrun bit
    					EXEC [dbo].[__SiparisRezervKontrolUrunToplama] @siparisDT_FID = @siparisDT_FID, @rezervTamam = @rezervTamamUrun OUTPUT
    					if(@rezervTamamUrun = 1)
    					BEGIN
    						update SEVKIYATBARKOD with (readpast) set Siparis_FID=null, SiparisDT_FID=null, SiparisTakimDT_FID=null where SiparisDT_FID=@siparisDT_FID and ISNULL(SevkEdildi, 0)=0
    						update SIPARISDT with (readpast) set UrunToplamaOnay=1 where SiparisDT_ID=@siparisDT_FID
    						set @geriDonusDurum='Olumlu'
    						set @geriDonusTip = 1
    					END
    					ELSE
    					BEGIN
    						set @geriDonusDurum='Miktar Stoktan Sevk Durumunda Değil'
    						set @geriDonusTip = 0
    					END
    				END
    				ELSE
    				BEGIN
    					set @geriDonusDurum='Ürün Karşılanmıştır'
    					set @geriDonusTip = 0
    				END
    			END
    		END
    		ELSE
    		BEGIN
    			set @geriDonusDurum='Daha Önce Ürün Toplama Onayı Verilmiştir'
    			set @geriDonusTip = 0
    		END
    	END
    	ELSE
    	BEGIN
    		set @geriDonusDurum='Daha Önce Ürün Toplama Onayı Verilmiştir'
    			set @geriDonusTip = 0
    	END
    
    	select @geriDonusDurum as geriDonusDurum, @geriDonusTip as geriDonusTip
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UrunToplamaOnayiVer.md`</small>
