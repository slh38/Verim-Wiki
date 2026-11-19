# __PaketServisKrediKapat

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Adisyonu kredi kartı ile kapatır — BANKAISLEM 'Pos Kart Tahsil' kaydı açar, FATURA.KAPATMA='Pos Kart', ACIKLAMA4='' yapar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaID` | int |  |
| 2 | `@BankaID` | int |  |
| 3 | `@IslemTutari` | decimal(18,6) |  |
| 4 | `@KullaniciID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, Fatura_FID, ISLEMKURU, ISLEMTIPI, IslemKodu, OZELKOD, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA4, KAPATMA`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BankaKart_ID, HESAPADI, HESAPNO`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash cb342cc3f6)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__PaketServisKrediKapat]
    	@FaturaID INT,
    	@BankaID INT,
    	@IslemTutari DECIMAL(18, 6),
    	@KullaniciID INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @_faturaId INT = @FaturaId
    	DECLARE @_bankaId INT = @BankaID
    	DECLARE @_islemTutari DECIMAL(18,6) = @IslemTutari
    	DECLARE @_kullaniciId INT = @KullaniciID
    
    	DECLARE @Fatura TABLE
    	(
    		HESAPKODU varchar (20),
    		HESAPADI varchar (75),
    		TARIH datetime,
    		ISLEMTIPI varchar (25),
    		NETBORC decimal (18,6),
    		NETALACAK decimal (18,6),
    		Plasiyer_FID int,
    		CariKart_FID int,
    		SAAT time,
    		BELGENO varchar (20),
    		OZELKOD varchar (20),
    		ACIKLAMA varchar (100),
    		PARABIRIMI varchar (5),
    		ISLEMKURU decimal (18,6),
    		CARIKURU decimal (18,6),
    		CARIDOVIZI varchar (5),
    		FATURANO varchar (20),
    		DONEMNO varchar (10),
    		Rota varchar (30),
    		Sube_FID int
    	)
    
    	INSERT INTO @Fatura SELECT HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, NETBORC, NETALACAK, Plasiyer_FID, CariKart_FID, SAAT, BELGENO, OZELKOD, ACIKLAMA, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, DONEMNO, Rota, Sube_FID FROM FATURA WITH(NOLOCK) WHERE Fatura_ID = @_faturaId
    
    	DECLARE @Borc DECIMAL(18, 6) = (CASE WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış Faturası' THEN ISNULL(@_islemTutari, (SELECT NETBORC FROM @Fatura)) WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Çıkış' THEN ISNULL(@_islemTutari, (SELECT NETBORC FROM @Fatura)) END)
    	DECLARE @Alacak DECIMAL(18, 6) = (CASE WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış İade Faturası' THEN ISNULL(@_islemTutari, (SELECT NETALACAK FROM @Fatura)) WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Giriş' THEN ISNULL(@_islemTutari, (SELECT NETALACAK FROM @Fatura)) END)
    
    	----------- Banka Islem Ekleniyor
    		INSERT INTO [dbo].[BANKAISLEM]
    		(BankaKart_FID, Fatura_FID, CariKart_FID, Plasiyer_FID, BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, CARIHESAPADI, IslemKodu, DONEMNO, BakiyeBorc, BakiyeAlacak, Sube_FID, Rota)
    			VALUES (
    			@_bankaId,
    			@_faturaId,
    			(SELECT CariKart_FID FROM @Fatura),
    			(SELECT Plasiyer_FID FROM @Fatura),
    			(SELECT HESAPNO FROM BANKAKART WHERE BankaKart_ID = @_BankaID),
    			(SELECT HESAPADI FROM BANKAKART WHERE BankaKart_ID = @_BankaID),
    			(SELECT HESAPKODU FROM @Fatura),
    			(CASE WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış Faturası' THEN 'Pos Kart Tahsil' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış İade Faturası' THEN 'Pos Kart Odeme' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Çıkış' THEN 'Pos Kart Tahsil' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Giriş' THEN 'Pos Kart Odeme' END) ,
    			(SELECT TARIH FROM @Fatura),
    			(SELECT SAAT FROM @Fatura),
    			(SELECT OZELKOD FROM @Fatura),
    			(SELECT BELGENO FROM @Fatura),
    			(CASE WHEN (SELECT FATURANO FROM @Fatura) IS NOT NULL THEN (((SELECT FATURANO FROM @Fatura) + ' nolu fatura kapatma işlemi')) ELSE (CONVERT(NVARCHAR(10), @_faturaId) + ' ID''li fatura kapatma işlemi') END),
    			@Borc,
    			@Alacak,
    			@Borc,
    			@Alacak,
    			@Borc,
    			@Alacak,
    			(SELECT PARABIRIMI FROM @Fatura),
    			(SELECT ISLEMKURU FROM @Fatura),
    			(SELECT CARIKURU FROM @Fatura),
    			(SELECT CARIDOVIZI FROM @Fatura),
    			(SELECT FATURANO FROM @Fatura),
    			(SELECT HESAPADI FROM @Fatura),
    			(CASE WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN (SELECT ISLEMTIPI FROM @Fatura) = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END),
    			(SELECT DONEMNO FROM @Fatura),
    			@Borc,
    			@Alacak,
    			(SELECT Sube_FID FROM @Fatura),
    			(SELECT Rota FROM @Fatura))
    
    			DECLARE @BankaIslemID INT = SCOPE_IDENTITY()
    
    		------- TabloDegKisi Verisi Yaziliyor
    			INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('BANKAISLEM', (SELECT TARIH FROM @Fatura), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @_kullaniciId, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @_kullaniciId), @BankaIslemID)
    
    	----------- Fatura Guncelleniyor
    		UPDATE FATURA SET KAPATMA = 'Pos Kart', ACIKLAMA4 = '' WHERE Fatura_ID = @_faturaId
    		------- TabloDegKisi Verisi Yaziliyor
    			UPDATE TABLODEGKISI SET DE_KULLANICI_ID = @_kullaniciId, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @_kullaniciId), DEGISMETARIHI = (SELECT TARIH FROM @Fatura), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @_faturaId
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PaketServisKrediKapat.md`</small>
