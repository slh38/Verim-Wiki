# __BankaIslemAl

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GeraPOS: faturanın kartlı ödemesini BANKAISLEM'e yazar (fatura bilgilerini kopyalar, ISLEMTIPI faturadan türetilir), TABLODEGKISI'ne kullanıcı kaydı atar. Restoranda her kartlı adisyon ödemesi buradan.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciID` | int |  |
| 2 | `@BankaId` | int |  |
| 3 | `@FaturaId` | int |  |
| 4 | `@TutarBorc` | decimal(18,6) |  |
| 5 | `@TutarAlacak` | decimal(18,6) |  |
| 6 | `@firstChar` | nvarchar(30) |  |
| 7 | `@MASRAFCARIADI` | varchar(75) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, ISLEMKURU, ISLEMTIPI, IslemKodu, MASRAF, MASRAFCARIADI, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, TaksitliToplam, Upt_Flg` …
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BankaKart_ID, HESAPADI, HESAPNO`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, BELGESERI, BakiyeAlacak, BakiyeBorc, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, DigerGider, DipIsktOrani, EFaturaAltDurumu, EFaturaDurumKodu, EFaturaDurumu, EFaturaGIBCode, EFaturaNO, EFaturaSenaryo, EFaturaTipi, EFaturaTuru, EarsivEmailiGonderildi, EkVergiler, FATURAMALIYETI, FATURANO, FaizTarihi, FaturaAdres_FID, FaturaLog_FID, Fatura_ID, Fatura_UUID, GC_Tipi, HESAPADI` …

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 86ac730586)"

    ````sql
    CREATE PROCEDURE [dbo].[__BankaIslemAl]
    	@KullaniciID INT,
    	@BankaId INT,
    	@FaturaId INT,
    	@TutarBorc DECIMAL(18,6),
    	@TutarAlacak DECIMAL(18,6),
    	@firstChar nvarchar(30),
    	@MASRAFCARIADI varchar(75)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @_fatura AS __GeraFatura
    	INSERT INTO @_fatura SELECT Fatura_ID, SevkAdres_FID, PerFatura_FID, Plasiyer_FID, CariKart_FID, FATURANO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGESERI, BELGENO, OZELKOD, KDV, ACIKLAMA, MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI, KAPATMA, VADESI, KAPATMANO, SAAT, YAZDIRMA, SEVKTARIHI, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, FATURAMALIYETI, ARATOPLAM, OTV, TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI, Depolar_FID, SATICIPRIMI, SECIM, ISLEMKODU, DONEMNO, STOPAJORANI, STOPAJ, SAYFA, ONAY, KAPANMATRH, KdvDurumKodu, OzelKod_FID, OzelKod2_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi, FaturaAdres_FID, Upt_Flg, Iptal, BakiyeBorc, BakiyeAlacak, Rota, Muhasebe, Sube_FID, DigerGider, FaizTarihi, VadeUygula, KDVeksiTEVKIFAT, Tevk_Payi, Tevk_Paydasi, VFDekontisl_FID, UUID, EFaturaNO, EFaturaDurumu, EFaturaAltDurumu, EFaturaGIBCode, VadeFarki, DipIsktOrani, KargoGideri, KomisyonOrani, KomisyonGideri, TevkifatKodu, EkVergiler, Borc, Alacak, EFaturaTipi, EFaturaTuru, EFaturaSenaryo, EFaturaDurumKodu, YeniIrsaliyeNO, EarsivEmailiGonderildi, FaturaLog_FID, IrsaliyeNoGonder FROM FATURA WITH(NOLOCK) WHERE Fatura_ID = @FaturaId
    
    	DECLARE
    		@BankaIslemId INT,
    		@_HESAPKODU varchar (20),
    		@_HESAPADI varchar (75),
    		@_TARIH datetime,
    		@_ISLEMTIPI varchar (25),
    		@_Plasiyer_FID int,
    		@_CariKart_FID int,
    		@_SAAT time,
    		@_BELGENO varchar (20),
    		@_OZELKOD varchar (20),
    		@_PARABIRIMI varchar (5),
    		@_ISLEMKURU decimal (18,6),
    		@_CARIKURU decimal (18,6),
    		@_CARIDOVIZI varchar (5),
    		@_FATURANO varchar (20),
    		@_DONEMNO varchar (10),
    		@_ONAY varchar (1),
    		@_OzelKod_FID int,
    		@_BakiyeBorc decimal (18,6),
    		@_BakiyeAlacak decimal (18,6),
    		@_Rota varchar (30),
    		@_Muhasebe varchar (2),
    		@_Sube_FID int,
    		@_FaizTarihi datetime,
    		@_VadeUygula bit,
    		@_VFDekontisl_FID int,
    		@_VadeFarki decimal (18,6),
    		@_firstChar nvarchar(30),
    		@faturaUUID varchar(50)
    
    	SET @_Plasiyer_FID = (SELECT Plasiyer_FID FROM @_fatura)
    	SET @_CariKart_FID = (SELECT CariKart_FID FROM @_fatura)
    	SET @_FATURANO = (SELECT FATURANO FROM @_fatura)
    	SET @_ISLEMTIPI = (SELECT ISLEMTIPI FROM @_fatura)
    	SET @_TARIH = (SELECT ISNULL((SELECT TARIH FROM @_fatura), Convert(date, getdate())))
    	SET @_HESAPKODU = (SELECT HESAPKODU FROM @_fatura)
    	SET @_BELGENO = (SELECT BELGENO FROM @_fatura)
    	SET @_OZELKOD = (SELECT OZELKOD FROM @_fatura)
    	SET @_PARABIRIMI = (SELECT PARABIRIMI FROM @_fatura)
    	SET @_ISLEMKURU = (SELECT ISLEMKURU FROM @_fatura)
    	SET @_CARIKURU = (SELECT CARIKURU FROM @_fatura)
    	SET @_CARIDOVIZI = (SELECT CARIDOVIZI FROM @_fatura)
    	SET @_SAAT = (SELECT SAAT FROM @_fatura)
    	SET @_HESAPADI = (SELECT HESAPADI FROM @_fatura)
    	SET @_DONEMNO = (SELECT DONEMNO FROM @_fatura)
    	SET @_ONAY = (SELECT ONAY FROM @_fatura)
    	SET @_OzelKod_FID = (SELECT OzelKod_FID FROM @_fatura)
    	SET @_BakiyeBorc = (SELECT BakiyeBorc FROM @_fatura)
    	SET @_BakiyeAlacak = (SELECT BakiyeAlacak FROM @_fatura)
    	SET @_Rota = (SELECT Rota FROM @_fatura)
    	SET @_Muhasebe = (SELECT Muhasebe FROM @_fatura)
    	SET @_Sube_FID = (SELECT Sube_FID FROM @_fatura)
    	SET @_FaizTarihi = (SELECT FaizTarihi FROM @_fatura)
    	SET @_VadeUygula = 0
    	SET @_VFDekontisl_FID = (SELECT VFDekontisl_FID FROM @_fatura)
    	SET @_VadeFarki = (SELECT VadeFarki FROM @_fatura)
    	SET @_firstChar = @firstChar
    
    	DECLARE @_IslemACIKLAMA varchar(100)
    	IF(@_FATURANO IS NOT NULL)
    	BEGIN
    		SET @_IslemACIKLAMA = (@_FATURANO + ' nolu fatura kapatma işlemi')
    	END
    	ELSE
    	BEGIN
    		SET @_IslemACIKLAMA = (@_FATURANO + ' ID''li fatura kapatma işlemi')
    	END
    
    	set @faturaUUID = (select FATURA.Fatura_UUID from FATURA WHERE Fatura_ID = @FaturaId)
    
    	DECLARE
    		@BankaIslemSeriNo NVARCHAR(30),
    		@BankaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN 	@_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END)
    	EXEC SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @_firstChar, @BankaIslemKodu, @BankaIslemSeriNo OUTPUT
    
    	INSERT INTO [dbo].[BANKAISLEM] (BankaKart_FID, Fatura_FID, CariKart_FID, Plasiyer_FID, BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, MASRAF, CARIHESAPADI, IslemKodu, DONEMNO, ONAY, OzelKod_FID, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Rota, TaksitliToplam, MASRAFCARIADI, Fatura_UUID)
    						VALUES (@BankaId, @FaturaId, @_CariKart_FID, @_Plasiyer_FID, (SELECT HESAPNO FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @BankaId), (SELECT HESAPADI FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @BankaId), @_HESAPKODU, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'Pos Kart Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'Pos Kart Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'Pos Kart Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'Pos Kart Odeme' END), @_TARIH, @_SAAT, @_OZELKOD, @_BELGENO, @_IslemACIKLAMA, @TutarBorc, @TutarAlacak, @TutarBorc, @TutarAlacak, @TutarBorc, @TutarAlacak, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @BankaIslemSeriNo, NULL, @_HESAPADI, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END), @_DONEMNO, @_ONAY, @_OzelKod_FID, @_BakiyeBorc, @_BakiyeAlacak, @_Muhasebe, @_Sube_FID, @_FaizTarihi, @_VadeUygula, @_VFDekontisl_FID, @_VadeFarki,1, @_Rota, ISNULL(@TutarBorc, 0) +  ISNULL(@TutarAlacak, 0), @MASRAFCARIADI, @faturaUUID)
    
    	SET @BankaIslemId = (SELECT SCOPE_IDENTITY())
    	INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('BANKAISLEM', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @BankaIslemId)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BankaIslemAl.md`</small>
