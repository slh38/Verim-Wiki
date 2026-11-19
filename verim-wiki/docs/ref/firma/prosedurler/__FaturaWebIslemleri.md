# __FaturaWebIslemleri

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> GeraPOSWeb API'sinin fatura/irsaliye kaydettiği SP — başlık + satırları TVP ile alır, tek transaction'da belge, satır, stok, fire fişi ve log kayıtlarını oluşturur; yeni belgenin ID'sini döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciId` | int |  |
| 2 | `@FirmaId` | int |  |
| 3 | `@Fatura` | __FaturaWebType |  |
| 4 | `@FaturaDetay` | __FaturaDetayWebType |  |

## Açıklama

## Çağıran

**GeraPOSWeb API** (`FaturaRepository.cs`) — `CommandType.StoredProcedure` + `ExecuteScalar`. Mobil/web satış, adisyon kapatma ve web irsaliyesi bu SP ile yazılır.

## Parametreler

| Parametre | Tip | Açıklama |
|---|---|---|
| `@KullaniciId` | int | VerimSQL.KULLANICI.Kullanici_ID — plasiyer, şube, depo varsayılanları ve belge serisi buradan okunur |
| `@FirmaId` | int | VerimSQL.FIRMA.Firma_ID |
| `@Fatura` | `__FaturaWebType` (TVP, 12 kolon) | Tek satır: `MasaId, FaturaId (0 = yeni), CariId, DepoId, Aciklama, Aciklama2, Aciklama3, Aciklama4, SevkAdresi_FID, Faturadresi_FID, IslemKodu, SAYFA` |
| `@FaturaDetay` | `__FaturaDetayWebType` (TVP, 16 kolon) | Satırlar: `SiraNo (1..n), FaturaDetayId (0 = yeni), SepetId, SiparisDT_FID, StokId, Birimi, BirimFiyat, Miktar, Toplam, OZELKOD3, TakimUrun, REFBIRIMI, REFCARP, BARKOD, IND, LOKASYON` |

> TVP'de kolon adı yazım hatalı tanımlı: `Faturadresi_FID` (GeraPOSWeb `FaturaAdresi_FID` adıyla gönderir). ADO.NET TVP'yi kolon **sırasına** göre eşlediği için çalışır; yeni API'de kolon sırası birebir korunmalıdır. Bu adres değeri SP içinde kullanılmıyor.

**Dönüş:** `SELECT @faturaId` (FT_* işlemlerde) ya da `SELECT @irsaliyeId` (IR_*). Hata durumunda **sonuç seti dönmez**.

## Akış

1. Gelen TVP'leri XML olarak `__SQLLOG`'a yazar (her çağrıda 2 log satırı — `__SQLLOG`'un büyümesinin nedeni).
2. Varsayılanlar: plasiyer, şube, depo ← `VerimSQL..KULLANICIVARSAYILAN`; belge serisi ← `VerimSQL..BELGESERISI` (yoksa `'FİS0000000/'`); KDV durumu ← `SECENEK.SATISFTRKDV`; vardiya ← açık `__VARDIYA`; vade ← `CARIKART.VADEGUNU`.
3. ISLEMTIPI/GC_Tipi/HAREKETTURU'yu IslemKodu'ndan belirler (FT_Satis, FT_Alis, FT_AlisIade, FT_SatisIade, IR_Satis, IR_Alis, IR_AlisIade, IR_SatisIade).
4. Belge no: `SP$GetLastSeriNo` (FATURA.FATURANO ya da IRSALIYE.IRSALIYENO).
5. **Yeni belge** (FaturaId ≤ 0): FATURA ya da IRSALIYE'ye INSERT + `TABLODEGKISI` (ekleyen kullanıcı). **Mevcut belge**: sadece cari, açıklamalar, masa, sevk adresi güncellenir.
6. Her satır için:
    - Stok bilgisi `__GeraPOSStokGetir` ile alınır (KDV, birim, maliyet).
    - KDV dahil/hariç hesabı, iskonto.
    - LOKASYON `'X_Y'` biçimindeyse `LOKASYON = X`, `OZELKOD2 = Y`. Lokasyon stoğu yetmiyorsa **'Fire Fişi'** (STOKFISI ST_FireFisi) açılır.
    - Yeni satır: FATURADT INSERT (OZELKOD3 = plasiyer kısa adı, EKALAN1 = '1') → `SP$FisStokToplamlari(@FDTID,'F')` → `SP$SiparisDTKalanToplamlari`.
    - Sepette seçilmiş ürün opsiyonları (`__SEPETDETAY_DEL`) varsa `__FATURASTOKDETAYI`'na yazılır ve satır ACIKLAMA'sı 'Ürün - opsiyon1- opsiyon2' olur. TVP'deki OZELKOD3 doluysa o da `__FATURASTOKDETAYI` açıklaması olarak eklenir.
    - Mevcut satır: miktar/fiyat/tutar alanları güncellenir.
7. Başlık toplamları (KDV, TOPLAM, NETBORC/NETALACAK, TLBORC/…, ARATOPLAM, INDIRIM, ToplamMiktar) **mevcut değere eklenerek** güncellenir.
8. COMMIT; hata olursa ROLLBACK + `__SQLHATALARI`'na yazar.

## Sektöre özgü yazdığı değerler

| Kolon | Yazılan değer |
|---|---|
| `FATURA.PerFatura_FID` | **Masa ID** (@masaId) |
| `FATURA.Rota` | **Açık vardiya ID'si** |
| `FATURA.BELGENO` | O günkü fatura sayısı + 1 (mutfak sıra no) |
| `FATURA.KAPATMA` | `'-'` (FIRMA.ISFTPUPLOAD=1 ise `''`) |
| `FATURA.ACIKLAMA2` | Her zaman NULL (gelen değer sadece 'mobil' kontrolü için kullanılır) |
| `FATURADT.OZELKOD3` | PLASIYER.KISAADI |
| `FATURADT.EKALAN1` | `'1'` |

## Sürümler

| Sürüm | Kaynaklar |
|---|---|
| A | V21, V1, V2 |
| B | Altın, V3 |
| C | V8 |

Farklar için: `tools/show_def.py __FaturaWebIslemleri --diff`.

## Bilinen sorunlar / riskler

1. **Hatalar yutuluyor:** CATCH bloğu hatayı `__SQLHATALARI`'na yazıp sessizce bitiyor; çağıran sadece "sonuç yok" görür. API hata durumunu ayırt edemez.
2. **GC_Tipi tutarsız:** Satış faturasında da `GC_Tipi = 1` yazar (masaüstü satışta 2 kullanır). GC_Tipi'ye göre filtreleyen raporlar web satışlarını yanlış sınıflar.
3. **Toplamlar birikimli:** Mevcut faturaya satır eklenirken/güncellenirken başlık toplamları yeniden hesaplanmaz, eklenir. Güncellenen satırlar başlıkta çift sayılabilir.
4. **Belge no yarışı:** BELGENO `COUNT(*)+1` ile, FATURANO `SP$GetLastSeriNo` ile üretiliyor; eşzamanlı isteklerde aynı numara üretilebilir.
5. **Fire fişi metni** `__J_FATURA_DELETE`'in aradığı metinle eşleşmiyor; fatura silinince web fire fişleri kalır.
6. Satır satır `WHILE` döngüsü + her satırda `__GeraPOSStokGetir` çağrısı — çok satırlı belgelerde yavaş.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, FATURANO, Fatura_UUID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMTIPI, KAPATMA, KDV, KdvDurumKodu, NETALACAK, NETBORC, PARABIRIMI, PerFatura_FID, Plasiyer_FID, Rota, SAAT, SAYFA, SevkAdres_FID, Sube_FID, TARIH, TLALACAK, TLBORC, TOPLAM` …
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, EKALAN1, FATURANO, FaturaDT_UUID, Fatura_FID, Fatura_UUID, GC_Tipi, GIRENMIKTAR, IND, INDTL, IRSALIYENO, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, Irsaliye_FID, Irsaliye_UUID, KDV, KDVSIZTOPLAM, KDVTL, KODU, KdvEderiTL, LOKASYON, MIKTARI, OZELKOD2` …
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMTIPI, Irsaliye_UUID, KDV, KdvDurumKodu, NETALACAK, NETBORC, PARABIRIMI, Plasiyer_FID, SAAT, SevkAdres_FID, Sube_FID, TARIH, TLALACAK, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar` …
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, DONEM, DONEMNO, Depolar_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KdvDurumKodu, PARABIRIMI, TARIH`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMI, CIKANMIKTAR, DONEM, Depolar_FID, ISLEMTARIHI, KODU, LOKASYON, MIKTARI, OZELKOD2, REFBIRIMI, REFCARP, StokFisi_FID, StokKart_FID, TURU`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`
- [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md) — kolonlar: `FaturaDT_FID, FaturaStokDetayAciklama, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati`
- [__SQLHATALARI](../tablolar/__SQLHATALARI.md)
- [__SQLLOG](../tablolar/__SQLLOG.md) — kolonlar: `Loglar, SorguAdi`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU, VADEGUNU`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) — kolonlar: `Depolar_FID, Firma_FID, Kullanici_FID, Plasiyer_FID, Sube_FID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `SATISFTRKDV`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ORTMALIYET, StokKart_ID`
- [__FATURASTOKDETAYSABLONDT](../tablolar/__FATURASTOKDETAYSABLONDT.md) — kolonlar: `FaturaStokDetaySablonDTAdi, FaturaStokDetaySablonDT_ID`
- [__SEPETDETAY_DEL](../tablolar/__SEPETDETAY_DEL.md) — kolonlar: `SepetDetay_ID, Sepet_FID, StokDetayFiyat, StokDetay_FID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) — kolonlar: `FaturaStokDetaySablonDTFiyat, FaturaStokDetaySablonDT_FID, StokFaturaSablonu_ID, StokKart_FID`
- [__VARDIYA](../tablolar/__VARDIYA.md) — kolonlar: `Vardiya_Baslangic, Vardiya_Bitis, Vardiya_ID`

## Çağırdığı prosedür / fonksiyonlar

[FN$DepolarBarkodLokasyon](../fonksiyonlar/FN$DepolarBarkodLokasyon.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | B | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | B | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | C | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | B | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | C | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:49 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Ürt·Elitra, Ürt·Brango  (hash e945f78142)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaWebIslemleri]
    	@KullaniciId int,
    	@FirmaId int,
    	@Fatura AS __FaturaWebType READONLY,
    	@FaturaDetay AS __FaturaDetayWebType READONLY
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @xml NVARCHAR(MAX);
    
        SELECT @xml = CONVERT(NVARCHAR(MAX),
        (
            SELECT * FROM @Fatura FOR XML PATH('Fatura'), ROOT('Faturas'), TYPE
        ));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaWebType', @xml)
    
        DECLARE @xml2 NVARCHAR(MAX);
    
    	SELECT @xml2 = CONVERT(NVARCHAR(MAX),
    	(
    		SELECT * FROM @FaturaDetay FOR XML PATH('FaturaDT'), ROOT('FaturaDTs'), TYPE
    	));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaDetayWebType', @xml2);
    
    	declare @aciklama2_ varchar(50) = (SELECT TOP 1 Aciklama2 FROM @Fatura)
    	declare @UUID varchar(200) = NEWID()
    
    	SET LANGUAGE Turkish
    
    	BEGIN TRY
    	BEGIN TRANSACTION
    		------ Bilgiler Toparlaniyor
    		DECLARE
    				@faturaId INT = (SELECT TOP 1 FaturaId FROM @Fatura),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@subeId int = (Select v.Sube_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Fatura),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (Select v.Depolar_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = (SELECT TOP 1 IslemKodu FROM @Fatura)),
    				@islemKodu VARCHAR(25) =  (SELECT TOP 1 IslemKodu FROM @Fatura),
    				@kdvDurumKodu VARCHAR(20) = (select top 1 SATISFTRKDV from SECENEK),
    				@tarih DATETIME = (SELECT CONVERT(DATE, GETDATE())),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT top 1 Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL order by __VARDIYA.Vardiya_ID desc),
    				@masaId INT = (SELECT TOP 1 MasaId FROM @Fatura),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Fatura),
    				@aciklama2 VARCHAR(50) = null,
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Fatura),
    				@aciklama4 VARCHAR(50) = (SELECT TOP 1 Aciklama4 FROM @Fatura),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@sevkAdresi_FID int = (Select TOP 1 SevkAdresi_FID from @Fatura),
    				@sayfa smallint = (Select TOP 1 SAYFA from @Fatura),
    				@hareketTuru int = 1
    
    		declare @cariValor int = (Select TOP 1 ISNULL(c.VADEGUNU, 0) from CARIKART as c where c.CariKart_ID = @cariId)
    		declare @vadeTarihi datetime = Dateadd(DAY, @cariValor, @tarih)
    
    		if(@belgeSerisi is null or @belgeSerisi='')
    			BEGIN
    				set @belgeSerisi  = 'FİS0000000/'
    			END
    
    		declare @islemTipi VARCHAR(25) = 'Satış Faturası'
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Satis')
    			BEGIN
    				set @islemTipi = 'Satış Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis')
    			BEGIN
    				set @islemTipi = 'Alış Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Satis')
    			BEGIN
    				set @islemTipi = 'Satış'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis')
    			BEGIN
    				set @islemTipi = 'Alış'
    				set @gcTipi = 1
    				set @hareketTuru = 0
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    
    		if(ISNULL((select top 1 ISNULL(ISFTPUPLOAD, 0) from VerimSQL..FIRMA where VerimSQL..FIRMA.Firma_ID = @FirmaId), 0) = 1 )
    			BEGIN
    			set @kapatma = ''
    			END
    
    		SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'FATURA',
    					@alanAdi = 'FATURANO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    			ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'IRSALIYE',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    
    		------ Fatura Islemleri
    		IF(ISNULL(@faturaId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				SET @belgeNo = ISNULL((SELECT COUNT(Fatura_ID) + 1 FROM FATURA WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					INSERT INTO [dbo].[FATURA] (PerFatura_FID, Plasiyer_FID, CariKart_FID, FATURANO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, SevkAdres_FID, VADESI, KAPATMA, Sube_FID, Fatura_UUID, SAYFA)
    					VALUES (@masaId, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @sevkAdresi_FID, @vadeTarihi, @kapatma, @subeId, @UUID, @sayfa)
    					SET @faturaId = (SELECT SCOPE_IDENTITY())
    					SET @irsaliyeId = null
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('FATURA', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    				ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    				BEGIN
    					INSERT INTO [dbo].[IRSALIYE] (Plasiyer_FID, CariKart_FID, IRSALIYENO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, SevkAdres_FID, VADESI, Sube_FID, Irsaliye_UUID, HAREKETTURU, DRM)
    					VALUES (@plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @sevkAdresi_FID, @vadeTarihi, @subeId, @UUID, @HareketTuru, '')
    					SET @faturaId = null
    					SET @irsaliyeId = (SELECT SCOPE_IDENTITY())
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('IRSALIYE', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    			END
    			ELSE
    			BEGIN
    				UPDATE [dbo].[FATURA] SET
    					PerFatura_FID = @masaId,
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					ACIKLAMA4 = @aciklama4,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdresi_FID
    						WHERE Fatura_ID = @faturaId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @faturaId
    			END
    
    		------ Fatura Detay Islemleri
    		DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @FaturaDetay)
    		DECLARE @id INT = 1
    		------ Islemler
    		WHILE (@id <= @adet)
    		BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				DECLARE @StokKart TABLE
    				(
    					StokKart_ID int,
    					StokAdi varchar(200),
    					StokKodu varchar(50),
    					StokParaBirimi varchar(10),
    					StokKdv decimal(18,6),
    					TakimUrun bit,
    					BirimTanim_FID int,
    					VarsayilanBirim_FID int,
    					StokBirimi varchar(20),
    					StokRefBirim varchar(20),
    					StokBirimCarpan decimal(18,6),
    					StokBirimFiyati decimal(18,6),
    					KdvDurumKodu varchar(20),
    					ind decimal(18,6),
    					HizliUretimVar bit,
    					VarsayilanBirim varchar(20),
    					TartiliMi bit,
    					YazarKasaDepartmanId int,
    					PLUNo int,
    					REFCARP decimal(18,6),
    					Mevcut decimal(18,6),
    					SonSatisFiyati decimal(18,6),
    					UretimRecetesiVar bit,
    					AltStokSablonId int,
    					FaturaSablonuVarMi bit,
    					FaturaSablonuZorunluMu bit,
    					StokDetayVar bit
    				)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @FaturaDetay WHERE SiraNo = @id)
    				update @StokKart set REFCARP = (SELECT TOP 1 ISNULL(REFCARP, 1) FROM @FaturaDetay WHERE SiraNo = @id)
    				------ Maliyet Aliniyor
    				DECLARE
    				@faturaDtId INT = (SELECT TOP 1 FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @FaturaDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 StokKdv FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @FaturaDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @FaturaDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    				IF( @kdvDurumKodu = 'Kdv_Haric' )
    				BEGIN
    					IF(@kdv = 0)
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (0)
    					END
    					ELSE
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    					END
    				END
    				ELSE
    				BEGIN
    				IF(@kdv = 0)
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    						set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    						set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    				END
    				ELSE
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    				END
    			END
    			------ Fatura Detay Islemleri
    			IF (ISNULL((SELECT FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    			BEGIN
    				DECLARE @lokasyonOrj VARCHAR(50)
    				DECLARE @lokasyon VARCHAR(50)
    				DECLARE @ozelkod2 VARCHAR(50)
    				SET @lokasyonOrj = (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)
    				IF (@lokasyonOrj LIKE '%[_]%')
    				BEGIN
    					SET @lokasyon = LEFT(@lokasyonOrj, CHARINDEX('_', @lokasyonOrj) - 1)
    					SET @ozelkod2 = RIGHT(@lokasyonOrj, LEN(@lokasyonOrj) - CHARINDEX('_', @lokasyonOrj))
    				END
    				ELSE
    				BEGIN
    					SET @lokasyon = @lokasyonOrj
    					SET @ozelkod2 = NULL
    				END
    
    				declare @cikisDepo int
    				declare @lokasyonMiktar decimal(18,6)=0
    				SELECT @cikisDepo = Depolar_FID, @lokasyonMiktar = SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0)) FROM [dbo].[FN$DepolarBarkodLokasyon] (@SatirStokId) where LOKASYON = @lokasyon group by LOKASYON, Depolar_FID having SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0))>0
    
    				set @lokasyonMiktar = ISNULL(@lokasyonMiktar, 0) - @miktar
    
    				declare @faturaUUID varchar(100) = null
    				declare @irsaliyeUUID varchar(100) = null
    				declare @IS_IRSALIYEDEN bit = 0
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					set @faturaUUID = @UUID
    					set @IS_IRSALIYEDEN = 0
    				END
    				ELSE
    				BEGIN
    					set @irsaliyeUUID = @UUID
    					set @IS_IRSALIYEDEN = 1
    				END
    
    					------ INSERT islemi
    				INSERT INTO FATURADT (Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, KdvEderiTL, SatirEderiTL, TakimUrun, SEVKTARIHI, BARKOD, IND, INDTL, OZELKOD3, Fatura_UUID, Irsaliye_UUID, FaturaDT_UUID, LOKASYON, OZELKOD2, SiparisDT_FID, IS_IRSALIYEDEN)
    				SELECT TOP 1
    				@faturaId,
    				@irsaliyeId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND(@kdvTl, 2),
    				@faturaNo, @irsaliyeNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*BIRIMMALIYET*/@maliyet,
    				/*TOPLAMMALIYET*/(@maliyet * @miktar), @tarih,
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*DVZBIRIMMALIYETI*/@maliyet,
    				/*DVZTOPLAMMALIYET*/(@maliyet * @miktar),
    				/*SATIR*/(SELECT FORMAT(@id, '0-#####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi, @cariHesapAdi,
    				/*TOTALSTOK*/@miktar,
    				/*SATIRTUTARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*SATIRKARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat/(SELECT REFCARP FROM @StokKart),
    				@gcTipi, '1',
    				/*KdvEderiTL*/ROUND((@kdvTl), 2),
    				/*SatirEderiTL */ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*TakimUrun*/0,
    				GETDATE(),
    				(SELECT TOP 1 BARKOD FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind,
    				ROUND(@indTL, 2),
    				(Select PLASIYER.KISAADI from PLASIYER where PLASIYER.Plasiyer_ID = @plasiyerId),
    				@faturaUUID,
    				@irsaliyeUUID,
    				NEWID(),
    				@lokasyon,
    				@ozelkod2,
    				(SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id),
    				@IS_IRSALIYEDEN
    
    				DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    
    				EXECUTE  [dbo].[SP$FisStokToplamlari] @FDTID, 'F'
    				declare @siparis_FID int
    				select @siparis_FID = SIPARISDT.Siparis_FID from SIPARISDT where SIPARISDT.SiparisDT_ID = (SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id)
    
    				EXECUTE  [dbo].[SP$SiparisDTKalanToplamlari] @siparis_FID
    
    				if((SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)!='')
    				BEGIN
    				IF( @lokasyonMiktar>0 )
    				BEGIN
    					declare @sonSeriNoStokFisi varchar(50)
    					EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'STOKFISI',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = '',
    					@IslemKodu = 'ST_FireFisi',
    					@sonSeriNo = @sonSeriNoStokFisi OUTPUT
    
    					insert into STOKFISI
    					(IRSALIYENO, TARIH, DONEM, PARABIRIMI, ISLEMTIPI, ACIKLAMA, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi)
    					values
    					(@sonSeriNoStokFisi, @tarih, @donem, 'TL', 'Fire Fişi', @faturaNo + ' nolu için Fire Fişi', @depoId, 'ST_FireFisi', @donemNo, 'Kdv_Haric', 2)
    
    					declare @stokFisiId int= (SELECT SCOPE_IDENTITY())
    
    					insert into STOKFISIDT
    					(StokFisi_FID, StokKart_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, LOKASYON, Depolar_FID, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, KODU, OZELKOD2)
    					values
    					(@stokFisiId, @SatirStokId, @tarih, @donem, 'Stok',
    					(SELECT StokAdi FROM @StokKart), @lokasyon, @cikisDepo, @lokasyonMiktar, @lokasyonMiktar,
    					(SELECT StokRefBirim FROM @StokKart), (SELECT REFCARP FROM @StokKart), (SELECT VarsayilanBirim FROM @StokKart), (SELECT StokKodu FROM @StokKart), @ozelkod2)
    				END
    			END
    
    			------ Stok Detaylar Isleniyor
    			IF((SELECT COUNT(SepetDetay_ID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)) > 0)
    			BEGIN
    				declare @secilenSablon varchar(500)
    				IF( @aciklama2_ = 'mobil' )
    				BEGIN
    					INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    					SELECT @FDTID, StokDetay_FID, (select ISNULL(__STOKFATURASABLONU.FaturaStokDetaySablonDTFiyat,0) from __STOKFATURASABLONU where __STOKFATURASABLONU.StokKart_FID = @SatirStokId and __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT StokDetay_FID FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    			else
    			BEGIN
    				INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    				SELECT @FDTID, (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID), StokDetayFiyat FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    		END
    
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    		IF((SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id)!='')
    		BEGIN
    			INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetayAciklama) SELECT @FDTID, 0, OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id
    		END
    	END
    	ELSE -- Fatura Detay Guncelleme
    	BEGIN
    		UPDATE FATURADT SET
    			CariKart_FID = @cariId,
    			CARIKODU = @cariHesapKodu,
    			CARIADI = @cariHesapAdi,
    			CIKANMIKTAR = @miktar,
    			MIKTARI = @miktar,
    			BIRIMFIYAT = @birimFiyat,
    			TOPLAM = @toplam,
    			KDVTL = ROUND((@kdvTl), 2),
    			BIRIMMALIYET = @maliyet,
    			TOPLAMMALIYET = (@maliyet * @miktar),
    			KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			TOTALSTOK = @miktar,
    			SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			SATIRKARI = ROUND((@kdvsizBirimFiyat - ISNULL(@maliyet, 0)) * @miktar, 2),
    			ANABIRIMFIYAT = @birimFiyat,
    			KdvEderiTL = ROUND((@kdvTl), 2),
    			SatirEderiTL = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			STOKDOVIZEDERI = (@birimFiyat * @miktar)
    				WHERE FaturaDT_ID = @faturaDtId
    
    		UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = @faturaId
    	END
    
    	SET @toplamKdv = @toplamKdv + @kdvTl
    	SET @araToplam = @araToplam + @kdvsizToplam
    	SET @toplamTutar = @toplamTutar + @toplam
    	SET @toplamMiktar = @toplamMiktar + @miktar
    	set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    	SET @id = @id + 1
    	DELETE FROM @StokKart
    END
    
    		------ Fatura Toplamlari Guncelleniyor
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    		BEGIN
    		IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    		ELSE
    		BEGIN
    		IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    	END
    	ELSE
    	BEGIN
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) LIKE '%IR%' )
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    		ELSE
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    	END
    	COMMIT TRANSACTION
    
    	IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    	BEGIN
    		SELECT @faturaId
    	END
    	ELSE
    	BEGIN
    		select @irsaliyeId
    	END
    
    	END TRY
    	BEGIN CATCH
    		IF @@TRANCOUNT > 0
    			ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    	END CATCH
    END
    
    ````

??? note "Sürüm B — Rest·Altın, Mezb·V3, eTic·Adım  (hash 8d47db338a)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaWebIslemleri]
    	@KullaniciId int,
    	@FirmaId int,
    	@Fatura AS __FaturaWebType READONLY,
    	@FaturaDetay AS __FaturaDetayWebType READONLY
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @xml NVARCHAR(MAX);
    
        SELECT @xml = CONVERT(NVARCHAR(MAX),
        (
            SELECT * FROM @Fatura FOR XML PATH('Fatura'), ROOT('Faturas'), TYPE
        ));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaWebType', @xml)
    
        DECLARE @xml2 NVARCHAR(MAX);
    
    	SELECT @xml2 = CONVERT(NVARCHAR(MAX),
    	(
    		SELECT * FROM @FaturaDetay FOR XML PATH('FaturaDT'), ROOT('FaturaDTs'), TYPE
    	));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaDetayWebType', @xml2);
    
    	declare @aciklama2_ varchar(50) = (SELECT TOP 1 Aciklama2 FROM @Fatura)
    	declare @UUID varchar(200) = NEWID()
    
    	SET LANGUAGE Turkish
    
    	BEGIN TRY
    	BEGIN TRANSACTION
    		------ Bilgiler Toparlaniyor
    		DECLARE
    				@faturaId INT = (SELECT TOP 1 FaturaId FROM @Fatura),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@subeId int = (Select v.Sube_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Fatura),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (Select v.Depolar_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = (SELECT TOP 1 IslemKodu FROM @Fatura)),
    				@islemKodu VARCHAR(25) =  (SELECT TOP 1 IslemKodu FROM @Fatura),
    				@kdvDurumKodu VARCHAR(20) = (select top 1 SATISFTRKDV from SECENEK),
    				@tarih DATETIME = (SELECT CONVERT(DATE, GETDATE())),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT top 1 Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL order by __VARDIYA.Vardiya_ID desc),
    				@masaId INT = (SELECT TOP 1 MasaId FROM @Fatura),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Fatura),
    				@aciklama2 VARCHAR(50) = null,
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Fatura),
    				@aciklama4 VARCHAR(50) = (SELECT TOP 1 Aciklama4 FROM @Fatura),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@sevkAdresi_FID int = (Select TOP 1 SevkAdresi_FID from @Fatura),
    				@sayfa smallint = (Select TOP 1 SAYFA from @Fatura),
    				@hareketTuru int = 1
    
    		declare @cariValor int = (Select TOP 1 ISNULL(c.VADEGUNU, 0) from CARIKART as c where c.CariKart_ID = @cariId)
    		declare @vadeTarihi datetime = Dateadd(DAY, @cariValor, @tarih)
    
    		if(@belgeSerisi is null or @belgeSerisi='')
    			BEGIN
    				set @belgeSerisi  = 'FİS0000000/'
    			END
    
    		declare @islemTipi VARCHAR(25) = 'Satış Faturası'
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Satis')
    			BEGIN
    				set @islemTipi = 'Satış Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis')
    			BEGIN
    				set @islemTipi = 'Alış Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Satis')
    			BEGIN
    				set @islemTipi = 'Satış'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis')
    			BEGIN
    				set @islemTipi = 'Alış'
    				set @gcTipi = 1
    				set @hareketTuru = 0
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_KonsinyeGiris')
    			BEGIN
    				set @islemTipi = 'Konsinye Giriş'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_KonsinyeCikis')
    			BEGIN
    				set @islemTipi = 'Konsinye Çıkış'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    
    
    
    		if(ISNULL((select top 1 ISNULL(ISFTPUPLOAD, 0) from VerimSQL..FIRMA where VerimSQL..FIRMA.Firma_ID = @FirmaId), 0) = 1 )
    			BEGIN
    			set @kapatma = ''
    			END
    
    		SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'FATURA',
    					@alanAdi = 'FATURANO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    			ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'IRSALIYE',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    
    		------ Fatura Islemleri
    		IF(ISNULL(@faturaId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				SET @belgeNo = ISNULL((SELECT COUNT(Fatura_ID) + 1 FROM FATURA WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					INSERT INTO [dbo].[FATURA] (PerFatura_FID, Plasiyer_FID, CariKart_FID, FATURANO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, SevkAdres_FID, VADESI, KAPATMA, Sube_FID, Fatura_UUID, SAYFA)
    					VALUES (@masaId, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @sevkAdresi_FID, @vadeTarihi, @kapatma, @subeId, @UUID, @sayfa)
    					SET @faturaId = (SELECT SCOPE_IDENTITY())
    					SET @irsaliyeId = null
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('FATURA', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    				ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    				BEGIN
    					INSERT INTO [dbo].[IRSALIYE] (Plasiyer_FID, CariKart_FID, IRSALIYENO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, SevkAdres_FID, VADESI, Sube_FID, Irsaliye_UUID, HAREKETTURU, DRM)
    					VALUES (@plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @sevkAdresi_FID, @vadeTarihi, @subeId, @UUID, @HareketTuru, '')
    					SET @faturaId = null
    					SET @irsaliyeId = (SELECT SCOPE_IDENTITY())
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('IRSALIYE', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    			END
    			ELSE
    			BEGIN
    				UPDATE [dbo].[FATURA] SET
    					PerFatura_FID = @masaId,
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					ACIKLAMA4 = @aciklama4,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdresi_FID
    						WHERE Fatura_ID = @faturaId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @faturaId
    			END
    
    		------ Fatura Detay Islemleri
    		DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @FaturaDetay)
    		DECLARE @id INT = 1
    		------ Islemler
    		WHILE (@id <= @adet)
    		BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				DECLARE @StokKart TABLE
    				(
    					StokKart_ID int,
    					StokAdi varchar(200),
    					StokKodu varchar(50),
    					StokParaBirimi varchar(10),
    					StokKdv decimal(18,6),
    					TakimUrun bit,
    					BirimTanim_FID int,
    					VarsayilanBirim_FID int,
    					StokBirimi varchar(20),
    					StokRefBirim varchar(20),
    					StokBirimCarpan decimal(18,6),
    					StokBirimFiyati decimal(18,6),
    					KdvDurumKodu varchar(20),
    					ind decimal(18,6),
    					HizliUretimVar bit,
    					VarsayilanBirim varchar(20),
    					TartiliMi bit,
    					YazarKasaDepartmanId int,
    					PLUNo int,
    					REFCARP decimal(18,6),
    					Mevcut decimal(18,6),
    					SonSatisFiyati decimal(18,6),
    					UretimRecetesiVar bit,
    					AltStokSablonId int,
    					FaturaSablonuVarMi bit,
    					FaturaSablonuZorunluMu bit,
    					StokDetayVar bit
    				)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @FaturaDetay WHERE SiraNo = @id)
    				update @StokKart set REFCARP = (SELECT TOP 1 ISNULL(REFCARP, 1) FROM @FaturaDetay WHERE SiraNo = @id)
    				------ Maliyet Aliniyor
    				DECLARE
    				@faturaDtId INT = (SELECT TOP 1 FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @FaturaDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 StokKdv FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @FaturaDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @FaturaDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    				IF( @kdvDurumKodu = 'Kdv_Haric' )
    				BEGIN
    					IF(@kdv = 0)
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (0)
    					END
    					ELSE
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    					END
    				END
    				ELSE
    				BEGIN
    				IF(@kdv = 0)
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    						set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    						set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    				END
    				ELSE
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    				END
    			END
    			------ Fatura Detay Islemleri
    			IF (ISNULL((SELECT FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    			BEGIN
    				DECLARE @lokasyonOrj VARCHAR(50)
    				DECLARE @lokasyon VARCHAR(50)
    				DECLARE @ozelkod2 VARCHAR(50)
    				SET @lokasyonOrj = (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)
    				IF (@lokasyonOrj LIKE '%[_]%')
    				BEGIN
    					SET @lokasyon = LEFT(@lokasyonOrj, CHARINDEX('_', @lokasyonOrj) - 1)
    					SET @ozelkod2 = RIGHT(@lokasyonOrj, LEN(@lokasyonOrj) - CHARINDEX('_', @lokasyonOrj))
    				END
    				ELSE
    				BEGIN
    					SET @lokasyon = @lokasyonOrj
    					SET @ozelkod2 = NULL
    				END
    
    				declare @cikisDepo int
    				declare @lokasyonMiktar decimal(18,6)=0
    				SELECT @cikisDepo = Depolar_FID, @lokasyonMiktar = SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0)) FROM [dbo].[FN$DepolarBarkodLokasyon] (@SatirStokId) where LOKASYON = @lokasyon group by LOKASYON, Depolar_FID having SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0))>0
    
    				set @lokasyonMiktar = ISNULL(@lokasyonMiktar, 0) - @miktar
    
    				declare @faturaUUID varchar(100) = null
    				declare @irsaliyeUUID varchar(100) = null
    				declare @IS_IRSALIYEDEN bit = 0
    				declare @sevkTarihi datetime = null
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					set @faturaUUID = @UUID
    					set @IS_IRSALIYEDEN = 0
    					set @sevkTarihi = GETDATE()
    				END
    				ELSE
    				BEGIN
    					set @irsaliyeUUID = @UUID
    					set @IS_IRSALIYEDEN = 1
    					set @sevkTarihi = null
    					set @faturaNo = null
    				END
    
    					------ INSERT islemi
    				INSERT INTO FATURADT (Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, KdvEderiTL, SatirEderiTL, TakimUrun, SEVKTARIHI, BARKOD, IND, INDTL, OZELKOD3, Fatura_UUID, Irsaliye_UUID, FaturaDT_UUID, LOKASYON, OZELKOD2, SiparisDT_FID, IS_IRSALIYEDEN)
    				SELECT TOP 1
    				@faturaId,
    				@irsaliyeId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND(@kdvTl, 2),
    				@faturaNo, @irsaliyeNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*BIRIMMALIYET*/@maliyet,
    				/*TOPLAMMALIYET*/(@maliyet * @miktar), @tarih,
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*DVZBIRIMMALIYETI*/@maliyet,
    				/*DVZTOPLAMMALIYET*/(@maliyet * @miktar),
    				/*SATIR*/(SELECT FORMAT(@id, '0-#####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi, @cariHesapAdi,
    				/*TOTALSTOK*/@miktar,
    				/*SATIRTUTARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*SATIRKARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat/(SELECT REFCARP FROM @StokKart),
    				@gcTipi, '1',
    				/*KdvEderiTL*/ROUND((@kdvTl), 2),
    				/*SatirEderiTL */ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*TakimUrun*/0,
    				@sevkTarihi,
    				(SELECT TOP 1 BARKOD FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind,
    				ROUND(@indTL, 2),
    				(Select PLASIYER.KISAADI from PLASIYER where PLASIYER.Plasiyer_ID = @plasiyerId),
    				@faturaUUID,
    				@irsaliyeUUID,
    				NEWID(),
    				@lokasyon,
    				@ozelkod2,
    				(SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id),
    				@IS_IRSALIYEDEN
    
    				DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    
    				EXECUTE  [dbo].[SP$FisStokToplamlari] @FDTID, 'F'
    				declare @siparis_FID int
    				select @siparis_FID = SIPARISDT.Siparis_FID from SIPARISDT where SIPARISDT.SiparisDT_ID = (SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id)
    
    				EXECUTE  [dbo].[SP$SiparisDTKalanToplamlari] @siparis_FID
    
    				if((SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)!='')
    				BEGIN
    				IF( @lokasyonMiktar>0 )
    				BEGIN
    					declare @sonSeriNoStokFisi varchar(50)
    					EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'STOKFISI',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = '',
    					@IslemKodu = 'ST_FireFisi',
    					@sonSeriNo = @sonSeriNoStokFisi OUTPUT
    
    					insert into STOKFISI
    					(IRSALIYENO, TARIH, DONEM, PARABIRIMI, ISLEMTIPI, ACIKLAMA, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi)
    					values
    					(@sonSeriNoStokFisi, @tarih, @donem, 'TL', 'Fire Fişi', @faturaNo + ' nolu için Fire Fişi', @depoId, 'ST_FireFisi', @donemNo, 'Kdv_Haric', 2)
    
    					declare @stokFisiId int= (SELECT SCOPE_IDENTITY())
    
    					insert into STOKFISIDT
    					(StokFisi_FID, StokKart_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, LOKASYON, Depolar_FID, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, KODU, OZELKOD2)
    					values
    					(@stokFisiId, @SatirStokId, @tarih, @donem, 'Stok',
    					(SELECT StokAdi FROM @StokKart), @lokasyon, @cikisDepo, @lokasyonMiktar, @lokasyonMiktar,
    					(SELECT StokRefBirim FROM @StokKart), (SELECT REFCARP FROM @StokKart), (SELECT VarsayilanBirim FROM @StokKart), (SELECT StokKodu FROM @StokKart), @ozelkod2)
    				END
    			END
    
    			------ Stok Detaylar Isleniyor
    			IF((SELECT COUNT(SepetDetay_ID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)) > 0)
    			BEGIN
    				declare @secilenSablon varchar(500)
    				IF( @aciklama2_ = 'mobil' )
    				BEGIN
    					INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    					SELECT @FDTID, StokDetay_FID, (select ISNULL(__STOKFATURASABLONU.FaturaStokDetaySablonDTFiyat,0) from __STOKFATURASABLONU where __STOKFATURASABLONU.StokKart_FID = @SatirStokId and __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT StokDetay_FID FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    			else
    			BEGIN
    				INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    				SELECT @FDTID, (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID), StokDetayFiyat FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    		END
    
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    		IF((SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id)!='')
    		BEGIN
    			INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetayAciklama) SELECT @FDTID, 0, OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id
    		END
    	END
    	ELSE -- Fatura Detay Guncelleme
    	BEGIN
    		UPDATE FATURADT SET
    			CariKart_FID = @cariId,
    			CARIKODU = @cariHesapKodu,
    			CARIADI = @cariHesapAdi,
    			CIKANMIKTAR = @miktar,
    			MIKTARI = @miktar,
    			BIRIMFIYAT = @birimFiyat,
    			TOPLAM = @toplam,
    			KDVTL = ROUND((@kdvTl), 2),
    			BIRIMMALIYET = @maliyet,
    			TOPLAMMALIYET = (@maliyet * @miktar),
    			KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			TOTALSTOK = @miktar,
    			SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			SATIRKARI = ROUND((@kdvsizBirimFiyat - ISNULL(@maliyet, 0)) * @miktar, 2),
    			ANABIRIMFIYAT = @birimFiyat,
    			KdvEderiTL = ROUND((@kdvTl), 2),
    			SatirEderiTL = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			STOKDOVIZEDERI = (@birimFiyat * @miktar)
    				WHERE FaturaDT_ID = @faturaDtId
    
    		UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = @faturaId
    	END
    
    	SET @toplamKdv = @toplamKdv + @kdvTl
    	SET @araToplam = @araToplam + @kdvsizToplam
    	SET @toplamTutar = @toplamTutar + @toplam
    	SET @toplamMiktar = @toplamMiktar + @miktar
    	set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    	SET @id = @id + 1
    	DELETE FROM @StokKart
    END
    
    		------ Fatura Toplamlari Guncelleniyor
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    		BEGIN
    		IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    		ELSE
    		BEGIN
    		IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    	END
    	ELSE
    	BEGIN
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) LIKE '%IR%' )
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    		ELSE
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    	END
    	COMMIT TRANSACTION
    
    	IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    	BEGIN
    		SELECT @faturaId
    	END
    	ELSE
    	BEGIN
    		select @irsaliyeId
    	END
    
    	END TRY
    	BEGIN CATCH
    		IF @@TRANCOUNT > 0
    			ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    	END CATCH
    END
    
    ````

??? note "Sürüm C — Topt·V8, eTic·DBMob  (hash d36108b5c3)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaWebIslemleri]
    	@KullaniciId int,
    	@FirmaId int,
    	@Fatura AS __FaturaWebType READONLY,
    	@FaturaDetay AS __FaturaDetayWebType READONLY
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @xml NVARCHAR(MAX);
    
        SELECT @xml = CONVERT(NVARCHAR(MAX),
        (
            SELECT * FROM @Fatura FOR XML PATH('Fatura'), ROOT('Faturas'), TYPE
        ));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaWebType', @xml)
    
        DECLARE @xml2 NVARCHAR(MAX);
    
    	SELECT @xml2 = CONVERT(NVARCHAR(MAX),
    	(
    		SELECT * FROM @FaturaDetay FOR XML PATH('FaturaDT'), ROOT('FaturaDTs'), TYPE
    	));
    
    	INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaDetayWebType', @xml2);
    
    	declare @aciklama2_ varchar(50) = (SELECT TOP 1 Aciklama2 FROM @Fatura)
    	declare @UUID varchar(200) = NEWID()
    
    	SET LANGUAGE Turkish
    
    	BEGIN TRY
    	BEGIN TRANSACTION
    		------ Bilgiler Toparlaniyor
    		DECLARE
    				@faturaId INT = (SELECT TOP 1 FaturaId FROM @Fatura),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@subeId int = (Select v.Sube_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Fatura),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (Select v.Depolar_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = (SELECT TOP 1 IslemKodu FROM @Fatura)),
    				@islemKodu VARCHAR(25) =  (SELECT TOP 1 IslemKodu FROM @Fatura),
    				@kdvDurumKodu VARCHAR(20) = (select top 1 SATISFTRKDV from SECENEK),
    				@tarih DATETIME = (SELECT CONVERT(DATE, GETDATE())),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT top 1 Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL order by __VARDIYA.Vardiya_ID desc),
    				@masaId INT = (SELECT TOP 1 MasaId FROM @Fatura),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Fatura),
    				@aciklama2 VARCHAR(50) = null,
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Fatura),
    				@aciklama4 VARCHAR(50) = (SELECT TOP 1 Aciklama4 FROM @Fatura),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@sevkAdresi_FID int = (Select TOP 1 SevkAdresi_FID from @Fatura),
    				@sayfa smallint = (Select TOP 1 SAYFA from @Fatura),
    				@hareketTuru int = 1
    
    		declare @cariValor int = (Select TOP 1 ISNULL(c.VADEGUNU, 0) from CARIKART as c where c.CariKart_ID = @cariId)
    		declare @vadeTarihi datetime = Dateadd(DAY, @cariValor, @tarih)
    
    		if(@belgeSerisi is null or @belgeSerisi='')
    			BEGIN
    				set @belgeSerisi  = 'FİS0000000/'
    			END
    
    		declare @islemTipi VARCHAR(25) = 'Satış Faturası'
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Satis')
    			BEGIN
    				set @islemTipi = 'Satış Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis')
    			BEGIN
    				set @islemTipi = 'Alış Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade Faturası'
    				set @gcTipi = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade Faturası'
    				set @gcTipi = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Satis')
    			BEGIN
    				set @islemTipi = 'Satış'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			else if((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis')
    			BEGIN
    				set @islemTipi = 'Alış'
    				set @gcTipi = 1
    				set @hareketTuru = 0
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_AlisIade')
    			BEGIN
    				set @islemTipi = 'Alış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    			ELSE IF((SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    			BEGIN
    				set @islemTipi = 'Satış İade'
    				set @gcTipi = 1
    				set @hareketTuru = 1
    			END
    
    		if(ISNULL((select top 1 ISNULL(ISFTPUPLOAD, 0) from VerimSQL..FIRMA where VerimSQL..FIRMA.Firma_ID = @FirmaId), 0) = 1 )
    			BEGIN
    			set @kapatma = ''
    			END
    
    		SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'FATURA',
    					@alanAdi = 'FATURANO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    			ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    			BEGIN
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'IRSALIYE',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    			END
    
    		------ Fatura Islemleri
    		IF(ISNULL(@faturaId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				SET @belgeNo = ISNULL((SELECT COUNT(Fatura_ID) + 1 FROM FATURA WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					INSERT INTO [dbo].[FATURA] (PerFatura_FID, Plasiyer_FID, CariKart_FID, FATURANO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, SevkAdres_FID, VADESI, KAPATMA, Sube_FID, Fatura_UUID, SAYFA)
    					VALUES (@masaId, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @sevkAdresi_FID, @vadeTarihi, @kapatma, @subeId, @UUID, @sayfa)
    					SET @faturaId = (SELECT SCOPE_IDENTITY())
    					SET @irsaliyeId = null
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('FATURA', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    				ELSE IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%IR_%' )
    				BEGIN
    					INSERT INTO [dbo].[IRSALIYE] (Plasiyer_FID, CariKart_FID, IRSALIYENO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, SevkAdres_FID, VADESI, Sube_FID, Irsaliye_UUID, HAREKETTURU, DRM)
    					VALUES (@plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @aciklama4, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @sevkAdresi_FID, @vadeTarihi, @subeId, @UUID, @HareketTuru, '')
    					SET @faturaId = null
    					SET @irsaliyeId = (SELECT SCOPE_IDENTITY())
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    					VALUES ('IRSALIYE', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @faturaId)
    				END
    			END
    			ELSE
    			BEGIN
    				UPDATE [dbo].[FATURA] SET
    					PerFatura_FID = @masaId,
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					ACIKLAMA4 = @aciklama4,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdresi_FID
    						WHERE Fatura_ID = @faturaId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @faturaId
    			END
    
    		------ Fatura Detay Islemleri
    		DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @FaturaDetay)
    		DECLARE @id INT = 1
    		------ Islemler
    		WHILE (@id <= @adet)
    		BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				DECLARE @StokKart TABLE
    				(
    					StokKart_ID int,
    					StokAdi varchar(200),
    					StokKodu varchar(50),
    					StokParaBirimi varchar(10),
    					StokKdv decimal(18,6),
    					TakimUrun bit,
    					BirimTanim_FID int,
    					VarsayilanBirim_FID int,
    					StokBirimi varchar(20),
    					StokRefBirim varchar(20),
    					StokBirimCarpan decimal(18,6),
    					StokBirimFiyati decimal(18,6),
    					KdvDurumKodu varchar(20),
    					ind decimal(18,6),
    					HizliUretimVar bit,
    					VarsayilanBirim varchar(20),
    					TartiliMi bit,
    					YazarKasaDepartmanId int,
    					PLUNo int,
    					REFCARP decimal(18,6),
    					Mevcut decimal(18,6),
    					SonSatisFiyati decimal(18,6),
    					UretimRecetesiVar bit,
    					AltStokSablonId int,
    					FaturaSablonuVarMi bit,
    					FaturaSablonuZorunluMu bit
    				)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @FaturaDetay WHERE SiraNo = @id)
    				update @StokKart set REFCARP = (SELECT TOP 1 ISNULL(REFCARP, 1) FROM @FaturaDetay WHERE SiraNo = @id)
    				------ Maliyet Aliniyor
    				DECLARE
    				@faturaDtId INT = (SELECT TOP 1 FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @FaturaDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 StokKdv FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @FaturaDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @FaturaDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    				IF( @kdvDurumKodu = 'Kdv_Haric' )
    				BEGIN
    					IF(@kdv = 0)
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (0)
    					END
    					ELSE
    					BEGIN
    						SET @kdvsizBirimFiyat = @birimFiyat
    						SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    						SET @satirEderiTL = @kdvsizToplam
    						if(@ind>0)
    						BEGIN
    							set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    							set @indTL = @kdvsizToplam - @satirEderiTL
    						END
    						SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    					END
    				END
    				ELSE
    				BEGIN
    				IF(@kdv = 0)
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    						set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    						set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    				END
    				ELSE
    				BEGIN
    					SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    				END
    			END
    			------ Fatura Detay Islemleri
    			IF (ISNULL((SELECT FaturaDetayId FROM @FaturaDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    			BEGIN
    				DECLARE @lokasyonOrj VARCHAR(50)
    				DECLARE @lokasyon VARCHAR(50)
    				DECLARE @ozelkod2 VARCHAR(50)
    				SET @lokasyonOrj = (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)
    				IF (@lokasyonOrj LIKE '%[_]%')
    				BEGIN
    					SET @lokasyon = LEFT(@lokasyonOrj, CHARINDEX('_', @lokasyonOrj) - 1)
    					SET @ozelkod2 = RIGHT(@lokasyonOrj, LEN(@lokasyonOrj) - CHARINDEX('_', @lokasyonOrj))
    				END
    				ELSE
    				BEGIN
    					SET @lokasyon = @lokasyonOrj
    					SET @ozelkod2 = NULL
    				END
    
    				declare @cikisDepo int
    				declare @lokasyonMiktar decimal(18,6)=0
    				SELECT @cikisDepo = Depolar_FID, @lokasyonMiktar = SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0)) FROM [dbo].[FN$DepolarBarkodLokasyon] (@SatirStokId) where LOKASYON = @lokasyon group by LOKASYON, Depolar_FID having SUM(ISNULL(TOPLAMGIRENMIKTAR, 0)) - SUM(ISNULL(TOPLAMCIKANMIKTAR, 0))>0
    
    				set @lokasyonMiktar = ISNULL(@lokasyonMiktar, 0) - @miktar
    
    				declare @faturaUUID varchar(100) = null
    				declare @irsaliyeUUID varchar(100) = null
    				declare @IS_IRSALIYEDEN bit = 0
    				IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    				BEGIN
    					set @faturaUUID = @UUID
    					set @IS_IRSALIYEDEN = 0
    				END
    				ELSE
    				BEGIN
    					set @irsaliyeUUID = @UUID
    					set @IS_IRSALIYEDEN = 1
    				END
    
    					------ INSERT islemi
    				INSERT INTO FATURADT (Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, KdvEderiTL, SatirEderiTL, TakimUrun, SEVKTARIHI, BARKOD, IND, INDTL, OZELKOD3, Fatura_UUID, Irsaliye_UUID, FaturaDT_UUID, LOKASYON, OZELKOD2, SiparisDT_FID, IS_IRSALIYEDEN)
    				SELECT TOP 1
    				@faturaId,
    				@irsaliyeId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND(@kdvTl, 2),
    				@faturaNo, @irsaliyeNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*BIRIMMALIYET*/@maliyet,
    				/*TOPLAMMALIYET*/(@maliyet * @miktar), @tarih,
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*DVZBIRIMMALIYETI*/@maliyet,
    				/*DVZTOPLAMMALIYET*/(@maliyet * @miktar),
    				/*SATIR*/(SELECT FORMAT(@id, '0-#####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi, @cariHesapAdi,
    				/*TOTALSTOK*/@miktar,
    				/*SATIRTUTARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*SATIRKARI*/ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat/(SELECT REFCARP FROM @StokKart),
    				@gcTipi, '1',
    				/*KdvEderiTL*/ROUND((@kdvTl), 2),
    				/*SatirEderiTL */ROUND((@kdvsizBirimFiyat * @miktar) - @indTL, 2),
    				/*TakimUrun*/0,
    				GETDATE(),
    				(SELECT TOP 1 BARKOD FROM @FaturaDetay WHERE SiraNo = @id),
    				@ind,
    				ROUND(@indTL, 2),
    				(Select PLASIYER.KISAADI from PLASIYER where PLASIYER.Plasiyer_ID = @plasiyerId),
    				@faturaUUID,
    				@irsaliyeUUID,
    				NEWID(),
    				@lokasyon,
    				@ozelkod2,
    				(SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id),
    				@IS_IRSALIYEDEN
    
    				DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    
    				EXECUTE  [dbo].[SP$FisStokToplamlari] @FDTID, 'F'
    				declare @siparis_FID int
    				select @siparis_FID = SIPARISDT.Siparis_FID from SIPARISDT where SIPARISDT.SiparisDT_ID = (SELECT TOP 1 SiparisDT_FID FROM @FaturaDetay WHERE SiraNo = @id)
    
    				EXECUTE  [dbo].[SP$SiparisDTKalanToplamlari] @siparis_FID
    
    				if((SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT TOP 1 LOKASYON FROM @FaturaDetay WHERE SiraNo = @id)!='')
    				BEGIN
    				IF( @lokasyonMiktar>0 )
    				BEGIN
    					declare @sonSeriNoStokFisi varchar(50)
    					EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'STOKFISI',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = '',
    					@IslemKodu = 'ST_FireFisi',
    					@sonSeriNo = @sonSeriNoStokFisi OUTPUT
    
    					insert into STOKFISI
    					(IRSALIYENO, TARIH, DONEM, PARABIRIMI, ISLEMTIPI, ACIKLAMA, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi)
    					values
    					(@sonSeriNoStokFisi, @tarih, @donem, 'TL', 'Fire Fişi', @faturaNo + ' nolu için Fire Fişi', @depoId, 'ST_FireFisi', @donemNo, 'Kdv_Haric', 2)
    
    					declare @stokFisiId int= (SELECT SCOPE_IDENTITY())
    
    					insert into STOKFISIDT
    					(StokFisi_FID, StokKart_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, LOKASYON, Depolar_FID, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, KODU, OZELKOD2)
    					values
    					(@stokFisiId, @SatirStokId, @tarih, @donem, 'Stok',
    					(SELECT StokAdi FROM @StokKart), @lokasyon, @cikisDepo, @lokasyonMiktar, @lokasyonMiktar,
    					(SELECT StokRefBirim FROM @StokKart), (SELECT REFCARP FROM @StokKart), (SELECT VarsayilanBirim FROM @StokKart), (SELECT StokKodu FROM @StokKart), @ozelkod2)
    				END
    			END
    
    			------ Stok Detaylar Isleniyor
    			IF((SELECT COUNT(SepetDetay_ID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)) > 0)
    			BEGIN
    				declare @secilenSablon varchar(500)
    				IF( @aciklama2_ = 'mobil' )
    				BEGIN
    					INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    					SELECT @FDTID, StokDetay_FID, (select ISNULL(__STOKFATURASABLONU.FaturaStokDetaySablonDTFiyat,0) from __STOKFATURASABLONU where __STOKFATURASABLONU.StokKart_FID = @SatirStokId and __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT StokDetay_FID FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    			else
    			BEGIN
    				INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati)
    				SELECT @FDTID, (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID), StokDetayFiyat FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id)
    
    				set @secilenSablon=''
    				select @secilenSablon = Coalesce(@secilenSablon + '- ', '') + FaturaStokDetaySablonDTAdi from __FATURASTOKDETAYSABLONDT where FaturaStokDetaySablonDT_ID in (SELECT (Select __STOKFATURASABLONU.FaturaStokDetaySablonDT_FID from __STOKFATURASABLONU where StokFaturaSablonu_ID = StokDetay_FID) FROM __SEPETDETAY_DEL WHERE Sepet_FID = (SELECT SepetId FROM @FaturaDetay WHERE SiraNo = @id))
    
    				set @secilenSablon = (SELECT StokAdi FROM @StokKart) + ' - ' + @secilenSablon
    
    				if(LEN(@secilenSablon)>100)
    				BEGIN
    					set @secilenSablon = SUBSTRING(@secilenSablon, 0, 100)
    				END
    
    				update FATURADT set ACIKLAMA = @secilenSablon where FaturaDT_ID = @FDTID
    			END
    		END
    
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    		IF((SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id) is not null and (SELECT OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id)!='')
    		BEGIN
    			INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetayAciklama) SELECT @FDTID, 0, OZELKOD3 FROM @FaturaDetay WHERE SiraNo = @id
    		END
    	END
    	ELSE -- Fatura Detay Guncelleme
    	BEGIN
    		UPDATE FATURADT SET
    			CariKart_FID = @cariId,
    			CARIKODU = @cariHesapKodu,
    			CARIADI = @cariHesapAdi,
    			CIKANMIKTAR = @miktar,
    			MIKTARI = @miktar,
    			BIRIMFIYAT = @birimFiyat,
    			TOPLAM = @toplam,
    			KDVTL = ROUND((@kdvTl), 2),
    			BIRIMMALIYET = @maliyet,
    			TOPLAMMALIYET = (@maliyet * @miktar),
    			KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			TOTALSTOK = @miktar,
    			SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			SATIRKARI = ROUND((@kdvsizBirimFiyat - ISNULL(@maliyet, 0)) * @miktar, 2),
    			ANABIRIMFIYAT = @birimFiyat,
    			KdvEderiTL = ROUND((@kdvTl), 2),
    			SatirEderiTL = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    			STOKDOVIZEDERI = (@birimFiyat * @miktar)
    				WHERE FaturaDT_ID = @faturaDtId
    
    		UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = @faturaId
    	END
    
    	SET @toplamKdv = @toplamKdv + @kdvTl
    	SET @araToplam = @araToplam + @kdvsizToplam
    	SET @toplamTutar = @toplamTutar + @toplam
    	SET @toplamMiktar = @toplamMiktar + @miktar
    	set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    	SET @id = @id + 1
    	DELETE FROM @StokKart
    END
    
    		------ Fatura Toplamlari Guncelleniyor
    		if((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='IR_SatisIade')
    		BEGIN
    		IF((SELECT TOP 1 IslemKodu FROM @Fatura)='FT_Alis' or (SELECT TOP 1 IslemKodu FROM @Fatura)='FT_SatisIade')
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    		ELSE
    		BEGIN
    		IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETALACAK = ISNULL(NETALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLALACAK = ISNULL(TLALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZALACAK = ISNULL(DOVIZALACAK,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Alacak = ISNULL(Alacak,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    	END
    	ELSE
    	BEGIN
    		IF( (SELECT TOP 1 IslemKodu FROM @Fatura) LIKE '%IR%' )
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    			ELSE
    			BEGIN
    				UPDATE IRSALIYE SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Irsaliye_ID = @irsaliyeId
    			END
    		END
    		ELSE
    		BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURA SET
    					KDV = ISNULL(KDV,0) + ROUND(@toplamKdv, 2),
    					TOPLAM = ISNULL(TOPLAM,0) + ROUND(@araToplam, 2),
    					NETBORC = ISNULL(NETBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					TLBORC = ISNULL(TLBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ToplamMiktar = ISNULL(ToplamMiktar,0) + ROUND(@toplamMiktar, 2),
    					DOVIZBORC = ISNULL(DOVIZBORC,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					ARATOPLAM = ISNULL(ARATOPLAM,0) + ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    					ToplamReferansMiktar = ISNULL(ToplamReferansMiktar,0) + ROUND(@toplamMiktar, 2),
    					Borc = ISNULL(Borc,0) + ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    					INDIRIM = ISNULL(INDIRIM,0) + ROUND(@toplamInd, 2)
    						WHERE Fatura_ID = @faturaId
    			END
    		END
    	END
    	COMMIT TRANSACTION
    
    	IF( (SELECT TOP 1 IslemKodu FROM @Fatura) like '%FT_%' )
    	BEGIN
    		SELECT @faturaId
    	END
    	ELSE
    	BEGIN
    		select @irsaliyeId
    	END
    
    	END TRY
    	BEGIN CATCH
    		IF @@TRANCOUNT > 0
    			ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    	END CATCH
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaWebIslemleri.md`</small>
