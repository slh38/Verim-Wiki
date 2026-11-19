# __SevkiyatOnayiVer

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırına sevkiyat onayı verir — rezerv kontrolü yapar, gerekli koli barkod sayısını hesaplayıp eksikse üretir, satırı 'SP_Hazirlaniyor' yapar (URETICIKODU='1').

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |
| 2 | `@kullanici_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, DURUMU, URETICIKODU`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `MIKTARI, SiparisDT_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, SiparisDT_FID, SiparisTakimDT_ID, StokKart_FID`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `StokKart_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID, StokSevkMiktari`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `Kullanici_FID, ParcaliSevkiyat, SevkiyatTuru`

## Çağırdığı prosedür / fonksiyonlar

[FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md), [__SiparisRezervKontrol](../prosedurler/__SiparisRezervKontrol.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1c415ee33d)"

    ````sql
    CREATE PROCEDURE [dbo].[__SevkiyatOnayiVer]
    	@siparisDT_FID int,
    	@kullanici_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @geriDonusTip bit, @geriDonusDurum varchar(200)
    
    	declare @parcaliSevkiyat bit
    	declare @sevkiyatTuru varchar(20)
    	select  @sevkiyatTuru = _secenek.SevkiyatTuru, @parcaliSevkiyat = ISNULL(ParcaliSevkiyat, 0) from __SECENEKLER as _secenek where _secenek.Kullanici_FID=@kullanici_FID
    
    	if(((select URETICIKODU from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) is null) or ((select URETICIKODU from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) = ''))
    	BEGIN
    		if((select ISNULL(URETICIKODU,-1) from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID) != '1')
    		BEGIN
    			if(@sevkiyatTuru='Normal Sevkiyat')
    			BEGIN
    				/*takim ve parcali var mi*/
    				if(@parcaliSevkiyat=1 and (select Count(*) from SIPARISTAKIMDT with(nolock) where dbo.SIPARISTAKIMDT.SiparisDT_FID = @siparisDT_FID)>0)
    					BEGIN
    						DECLARE @birTakimTamam bit = 0
    
    						DECLARE takımlar CURSOR LOCAL FAST_FORWARD FOR
    						SELECT SiparisTakimDT_ID, StokKart_FID, Birimi
    						FROM SIPARISTAKIMDT with(nolock)
    						WHERE SiparisDT_FID = @siparisDT_FID
    
    						DECLARE @takimID int, @stokKartID int, @birim varchar(20)
    						DECLARE @gerekliBarkod int, @mevcutBarkod int, @stokMiktari decimal(18,6), @carpan decimal(18,6)
    
    						OPEN takımlar
    						FETCH NEXT FROM takımlar INTO @takimID, @stokKartID, @birim
    
    						WHILE @@FETCH_STATUS = 0
    						BEGIN
    							SELECT @stokMiktari = ISNULL((SELECT StokSevkMiktari FROM __REZERVSTOK WHERE SiparisTakimDT_FID = @takimID), 0)
    
    							SELECT @carpan = ISNULL((SELECT CARPAN FROM (SELECT * FROM [dbo].[FN$StokBirimGetir](@stokKartID)) AS B WHERE B.BIRIM = @birim), 1)
    
    							SELECT @gerekliBarkod = ISNULL(ROUND(@stokMiktari * @carpan, 0), 1)
    							SELECT @mevcutBarkod = (SELECT COUNT(*) FROM SEVKIYATBARKOD with(nolock) WHERE SiparisTakimDT_FID = @takimID)
    
    							IF (@stokMiktari>0 AND @mevcutBarkod = @gerekliBarkod)
    							BEGIN
    								SET @birTakimTamam = 1
    								BREAK
    							END
    
    							FETCH NEXT FROM takımlar INTO @takimID, @stokKartID, @birim
    						END
    
    						CLOSE takımlar
    						DEALLOCATE takımlar
    
    						IF (@birTakimTamam = 1)
    						BEGIN
    							UPDATE SIPARISDT WITH (READPAST)
    							SET URETICIKODU = '1', DURUMKODU = 'SP_Hazirlaniyor', DURUMU = 'Hazırlanıyor'
    							WHERE SiparisDT_ID = @siparisDT_FID
    
    							SET @geriDonusDurum = 'Olumlu (Takım Satırlarından En Az Biri Uygun)'
    							SET @geriDonusTip = 1
    
    						END
    						ELSE
    						BEGIN
    							SET @geriDonusDurum = 'Takım Satırlarından Hiçbiri Sevkiyat Koşullarını Sağlamadı'
    							SET @geriDonusTip = 0
    
    						END
    					END
    				else
    				BEGIN
    					/*Normal Sevkiyat Icin Barkod Üretimi*/
    				declare @olusmasiGerekenBarkodSayisi int
    				if((select Count(*) from SIPARISTAKIMDT with(nolock) where dbo.SIPARISTAKIMDT.SiparisDT_FID = @siparisDT_FID)>0)
    				BEGIN
    				SELECT @olusmasiGerekenBarkodSayisi = (select SUM(ARA.MIKTAR) AS TOPLAM from (select ISNULL((Select __REZERVSTOK.StokSevkMiktari from __REZERVSTOK where __REZERVSTOK.SiparisTakimDT_FID = SIPARISTAKIMDT.SiparisTakimDT_ID), 1) as MIKTAR, ISNULL((select CARPAN from (SELECT * FROM [dbo].[FN$StokBirimGetir] (SIPARISTAKIMDT.StokKart_FID)) as BIRIMLER where BIRIMLER.BIRIM=SIPARISTAKIMDT.Birimi),1) as CARPAN, (SELECT COUNT(*) FROM STOKKOLI with(nolock) WHERE STOKKOLI.StokKart_FID = SIPARISTAKIMDT.StokKart_FID) AS KOLI FROM dbo.STOKKOLI with(nolock) RIGHT OUTER JOIN dbo.SIPARISTAKIMDT with(nolock) ON dbo.STOKKOLI.StokKart_FID = dbo.SIPARISTAKIMDT.StokKart_FID WHERE (dbo.SIPARISTAKIMDT.SiparisDT_FID = @siparisDT_FID)) AS ARA)
    				END
    				ELSE
    				BEGIN
    				SELECT @olusmasiGerekenBarkodSayisi = (select SUM(ARA.MIKTAR) AS TOPLAM from (select ISNULL((Select __REZERVSTOK.StokSevkMiktari from __REZERVSTOK where __REZERVSTOK.SiparisDT_FID = SIPARISDT.SiparisDT_ID), 1) as MIKTAR, SIPARISDT.REFCARP as CARPAN, (SELECT COUNT(*) FROM STOKKOLI with(nolock) WHERE STOKKOLI.StokKart_FID = SIPARISDT.StokKart_FID) AS KOLI FROM dbo.STOKKOLI with(nolock) RIGHT OUTER JOIN dbo.SIPARISDT with(nolock) ON dbo.STOKKOLI.StokKart_FID = dbo.SIPARISDT.StokKart_FID WHERE (dbo.SIPARISDT.SiparisDT_ID = @siparisDT_FID)) AS ARA)
    				END
    
    				DECLARE @rezervTamam bit
    				EXEC [dbo].[__SiparisRezervKontrol] @siparisDT_FID = @siparisDT_FID, @rezervTamam = @rezervTamam OUTPUT
    
    				set @rezervTamam = 1
    
    				declare @barkodTamam bit
    				set @barkodTamam = 1
    				if((select COUNT(*) from SEVKIYATBARKOD with(nolock) where SiparisDT_FID = @siparisDT_FID) != @olusmasiGerekenBarkodSayisi)
    				BEGIN
    					set @barkodTamam = 0
    				END
    
    				if(@rezervTamam=1 and @barkodTamam=1)
    				BEGIN
    					update SIPARISDT with (readpast) set URETICIKODU='1', DURUMKODU = 'SP_Hazirlaniyor', DURUMU = 'Hazırlanıyor' where SiparisDT_ID=@siparisDT_FID
    					set @geriDonusDurum='Olumlu'
    					set @geriDonusTip = 1
    				END
    				ELSE
    				BEGIN
    					IF(@rezervTamam=@barkodTamam)
    					BEGIN
    						set @geriDonusDurum='Miktar Stoktan Sevk Durumunda Değil ve Sevk Barkodları Eksik'
    						set @geriDonusTip = 0
    					END
    					ELSE
    					BEGIN
    						IF(@rezervTamam=0)
    						BEGIN
    							set @geriDonusDurum='Miktar Stoktan Sevk Durumunda Değil'
    							set @geriDonusTip = 0
    						END
    						ELSE IF(@barkodTamam=0)
    						BEGIN
    							set @geriDonusDurum='Sevk Barkodları Oluşmamış'
    							set @geriDonusTip = 0
    						END
    					END
    				END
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
    					if((select COUNT(*) from SEVKIYATBARKOD with(nolock) where SiparisDT_FID = @siparisDT_FID)=0)
    					BEGIN
    						DECLARE @rezervTamamUrun bit
    						EXEC [dbo].[__SiparisRezervKontrol] @siparisDT_FID = @siparisDT_FID, @rezervTamam = @rezervTamamUrun OUTPUT
    						if(@rezervTamamUrun = 1)
    						BEGIN
    							declare @takim bit
    							select @takim = ISNULL(TakimUrun, 0) from SIPARISDT with(nolock) where SiparisDT_ID = @siparisDT_FID
    
    							if(@takim=1)
    							BEGIN
    								--takimli
    								EXEC	[dbo].[__TakimIcinTopluSevkiyatBarkod] @siparisDT_FID = @siparisDT_FID
    								update SIPARISDT with (readpast) set URETICIKODU='1' where SiparisDT_ID=@siparisDT_FID
    								set @geriDonusDurum='Olumlu'
    								set @geriDonusTip = 1
    							END
    							else
    							BEGIN
    								--takimsiz
    								EXEC	[dbo].[__NormalSiparisIcinTopluSevkiyatBarkod] @siparisDT_FID = @siparisDT_FID
    								update SIPARISDT with (readpast) set URETICIKODU='1' where SiparisDT_ID=@siparisDT_FID
    								set @geriDonusDurum='Olumlu'
    								set @geriDonusTip = 1
    							END
    						END
    						ELSE
    						BEGIN
    							set @geriDonusDurum='Miktar Stoktan Sevk Durumunda Değil'
    							set @geriDonusTip = 0
    						END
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
    			set @geriDonusDurum='Daha Önce Sevk Onayı Verilmiştir'
    			set @geriDonusTip = 0
    		END
    	END
    	ELSE
    	BEGIN
    		set @geriDonusDurum='Daha Önce Sevk Onayı Verilmiştir'
    			set @geriDonusTip = 0
    	END
    
    
    	select @geriDonusDurum as geriDonusDurum, @geriDonusTip as geriDonusTip
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SevkiyatOnayiVer.md`</small>
