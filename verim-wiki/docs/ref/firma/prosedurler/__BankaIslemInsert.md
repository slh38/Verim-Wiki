# __BankaIslemInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 BANKAISLEM'e tüm kolonları parametre alarak tek satır ekler (GeraPOS'un genel banka işlemi kaydı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@BankaKart_FID` | int |  |
| 2 | `@Fatura_FID` | int |  |
| 3 | `@KasaKart_FID` | int |  |
| 4 | `@KarsiBankaKart_FID` | int |  |
| 5 | `@KarsiBankaIslem_FID` | int |  |
| 6 | `@CariKart_FID` | int |  |
| 7 | `@Plasiyer_FID` | int |  |
| 8 | `@KasaIslem_FID` | int |  |
| 9 | `@CekKart_FID` | int |  |
| 10 | `@BANKAHESAPNO` | varchar(20) |  |
| 11 | `@BANKAHESAPADI` | varchar(50) |  |
| 12 | `@CARIHESAPNO` | varchar(20) |  |
| 13 | `@ISLEMTIPI` | varchar(25) |  |
| 14 | `@TARIH` | datetime |  |
| 15 | `@SAAT` | time |  |
| 16 | `@OZELKOD` | varchar(20) |  |
| 17 | `@BELGENO` | varchar(20) |  |
| 18 | `@ACIKLAMA` | varchar(100) |  |
| 19 | `@BORC` | decimal(18,6) |  |
| 20 | `@ALACAK` | decimal(18,6) |  |
| 21 | `@TLBORC` | decimal(18,6) |  |
| 22 | `@TLALACAK` | decimal(18,6) |  |
| 23 | `@DOVIZBORC` | decimal(18,6) |  |
| 24 | `@DOVIZALACAK` | decimal(18,6) |  |
| 25 | `@PARABIRIMI` | varchar(5) |  |
| 26 | `@ISLEMKURU` | decimal(18,6) |  |
| 27 | `@CARIKURU` | decimal(18,6) |  |
| 28 | `@CARIDOVIZI` | varchar(5) |  |
| 29 | `@SERINO` | varchar(20) |  |
| 30 | `@MASRAF` | decimal(18,6) |  |
| 31 | `@POSORANI` | decimal(18,6) |  |
| 32 | `@CARIHESAPADI` | varchar(75) |  |
| 33 | `@IslemKodu` | varchar(25) |  |
| 34 | `@DONEMNO` | varchar(10) |  |
| 35 | `@SATICIADI` | varchar(30) |  |
| 36 | `@ONAY` | varchar(1) |  |
| 37 | `@TMP_Virman` | int |  |
| 38 | `@CekBordroDT_FID` | int |  |
| 39 | `@OzelKod_FID` | int |  |
| 40 | `@TURU` | varchar(25) |  |
| 41 | `@BakiyeBorc` | decimal(18,6) |  |
| 42 | `@BakiyeAlacak` | decimal(18,6) |  |
| 43 | `@Muhasebe` | varchar(2) |  |
| 44 | `@Sube_FID` | int |  |
| 45 | `@CekBordro_FID` | int |  |
| 46 | `@FaizTarihi` | datetime |  |
| 47 | `@VadeUygula` | bit |  |
| 48 | `@VFDekontisl_FID` | int |  |
| 49 | `@VadeFarki` | decimal(18,6) |  |
| 50 | `@Upt_Flg` | smallint |  |
| 51 | `@WebOdeme_FID` | int |  |
| 52 | `@IslemHesapPlani_FID` | int |  |
| 53 | `@Rota` | varchar(30) |  |
| 54 | `@KrediCariKart_FID` | int |  |
| 55 | `@TaksitOdemesi` | bit |  |
| 56 | `@TaksitPlaniDT_FID` | int |  |
| 57 | `@TaksitPlani_FID` | int |  |
| 58 | `@firstChar` | nvarchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_UUID, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, CekBordroDT_FID, CekBordro_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, ISLEMKURU, ISLEMTIPI, IslemHesapPlani_FID, IslemKodu, KarsiBankaIslem_FID, KarsiBankaKart_FID, KasaIslem_FID, KasaKart_FID, KrediCariKart_FID, MASRAF, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, POSORANI` …

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, Fatura_UUID`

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4b3fd9f20a)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__BankaIslemInsert]
    	@BankaKart_FID int,
    	@Fatura_FID int,
    	@KasaKart_FID int,
    	@KarsiBankaKart_FID int,
    	@KarsiBankaIslem_FID int,
    	@CariKart_FID int,
    	@Plasiyer_FID int,
    	@KasaIslem_FID int,
    	@CekKart_FID int,
    	@BANKAHESAPNO varchar(20),
    	@BANKAHESAPADI varchar(50),
    	@CARIHESAPNO varchar(20),
    	@ISLEMTIPI varchar(25),
    	@TARIH datetime,
    	@SAAT time,
    	@OZELKOD varchar(20),
    	@BELGENO varchar(20),
    	@ACIKLAMA varchar(100),
    	@BORC decimal(18,6),
    	@ALACAK decimal(18,6),
    	@TLBORC decimal(18,6),
    	@TLALACAK decimal(18,6),
    	@DOVIZBORC decimal(18,6),
    	@DOVIZALACAK decimal(18,6),
    	@PARABIRIMI varchar(5),
    	@ISLEMKURU decimal(18,6),
    	@CARIKURU decimal(18,6),
    	@CARIDOVIZI varchar(5),
    	@SERINO varchar(20),
    	@MASRAF decimal(18,6),
    	@POSORANI decimal(18,6),
    	@CARIHESAPADI varchar(75),
    	@IslemKodu varchar(25),
    	@DONEMNO varchar(10),
    	@SATICIADI varchar(30),
    	@ONAY varchar(1),
    	@TMP_Virman int,
    	@CekBordroDT_FID int,
    	@OzelKod_FID int,
    	@TURU varchar(25),
    	@BakiyeBorc decimal(18,6),
    	@BakiyeAlacak decimal(18,6),
    	@Muhasebe varchar(2),
    	@Sube_FID int,
    	@CekBordro_FID int,
    	@FaizTarihi datetime,
    	@VadeUygula bit,
    	@VFDekontisl_FID int,
    	@VadeFarki decimal(18,6),
    	@Upt_Flg smallint,
    	@WebOdeme_FID int,
    	@IslemHesapPlani_FID int,
    	@Rota varchar(30),
    	@KrediCariKart_FID int,
    	@TaksitOdemesi bit,
    	@TaksitPlaniDT_FID int,
    	@TaksitPlani_FID int,
    	@firstChar nvarchar(30)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@_BankaKart_FID int,
    		@_Fatura_FID int,
    		@_KasaKart_FID int,
    		@_KarsiBankaKart_FID int,
    		@_KarsiBankaIslem_FID int,
    		@_CariKart_FID int,
    		@_Plasiyer_FID int,
    		@_KasaIslem_FID int,
    		@_CekKart_FID int,
    		@_BANKAHESAPNO varchar(20),
    		@_BANKAHESAPADI varchar(50),
    		@_CARIHESAPNO varchar(20),
    		@_ISLEMTIPI varchar(25),
    		@_TARIH datetime,
    		@_SAAT time,
    		@_OZELKOD varchar(20),
    		@_BELGENO varchar(20),
    		@_ACIKLAMA varchar(100),
    		@_BORC decimal(18,6),
    		@_ALACAK decimal(18,6),
    		@_TLBORC decimal(18,6),
    		@_TLALACAK decimal(18,6),
    		@_DOVIZBORC decimal(18,6),
    		@_DOVIZALACAK decimal(18,6),
    		@_PARABIRIMI varchar(5),
    		@_ISLEMKURU decimal(18,6),
    		@_CARIKURU decimal(18,6),
    		@_CARIDOVIZI varchar(5),
    		@_SERINO varchar(20),
    		@_MASRAF decimal(18,6),
    		@_POSORANI decimal(18,6),
    		@_CARIHESAPADI varchar(75),
    		@_IslemKodu varchar(25),
    		@_DONEMNO varchar(10),
    		@_SATICIADI varchar(30),
    		@_ONAY varchar(1),
    		@_TMP_Virman int,
    		@_CekBordroDT_FID int,
    		@_OzelKod_FID int,
    		@_TURU varchar(25),
    		@_BakiyeBorc decimal(18,6),
    		@_BakiyeAlacak decimal(18,6),
    		@_Muhasebe varchar(2),
    		@_Sube_FID int,
    		@_CekBordro_FID int,
    		@_FaizTarihi datetime,
    		@_VadeUygula bit,
    		@_VFDekontisl_FID int,
    		@_VadeFarki decimal(18,6),
    		@_Upt_Flg smallint,
    		@_WebOdeme_FID int,
    		@_IslemHesapPlani_FID int,
    		@_Rota varchar(30),
    		@_KrediCariKart_FID int,
    		@_TaksitOdemesi bit,
    		@_TaksitPlaniDT_FID int,
    		@_TaksitPlani_FID int,
    		@_firstChar nvarchar(30),
    		@faturaUUID varchar(50)
    
    		SET @_firstChar = @firstChar
    		SET @_BankaKart_FID = @BankaKart_FID
    		SET @_Fatura_FID = @Fatura_FID
    		SET @_KasaKart_FID = @KasaKart_FID
    		SET @_KarsiBankaKart_FID = @KarsiBankaKart_FID
    		SET @_KarsiBankaIslem_FID = @KarsiBankaIslem_FID
    		SET @_CariKart_FID = @CariKart_FID
    		SET @_Plasiyer_FID = @Plasiyer_FID
    		SET @_KasaIslem_FID = @KasaIslem_FID
    		SET @_CekKart_FID = @CekKart_FID
    		SET @_BANKAHESAPNO = @BANKAHESAPNO
    		SET @_BANKAHESAPADI = @BANKAHESAPADI
    		SET @_CARIHESAPNO = @CARIHESAPNO
    		SET @_ISLEMTIPI = @ISLEMTIPI
    		SET @_TARIH = @TARIH
    		SET @_SAAT = @SAAT
    		SET @_OZELKOD = @OZELKOD
    		SET @_BELGENO = @BELGENO
    		SET @_ACIKLAMA = @ACIKLAMA
    		SET @_BORC = @BORC
    		SET @_ALACAK = @ALACAK
    		SET @_TLBORC = @TLBORC
    		SET @_TLALACAK = @TLALACAK
    		SET @_DOVIZBORC = @DOVIZBORC
    		SET @_DOVIZALACAK = @DOVIZALACAK
    		SET @_PARABIRIMI = @PARABIRIMI
    		SET @_ISLEMKURU = @ISLEMKURU
    		SET @_CARIKURU = @CARIKURU
    		SET @_CARIDOVIZI = @CARIDOVIZI
    		SET @_SERINO = @SERINO
    		SET @_MASRAF = @MASRAF
    		SET @_POSORANI = @POSORANI
    		SET @_CARIHESAPADI = @CARIHESAPADI
    		SET @_IslemKodu = @IslemKodu
    		SET @_DONEMNO = @DONEMNO
    		SET @_SATICIADI = @SATICIADI
    		SET @_ONAY = @ONAY
    		SET @_TMP_Virman = @TMP_Virman
    		SET @_CekBordroDT_FID = @CekBordroDT_FID
    		SET @_OzelKod_FID = @OzelKod_FID
    		SET @_TURU = @TURU
    		SET @_BakiyeBorc = @BakiyeBorc
    		SET @_BakiyeAlacak = @BakiyeAlacak
    		SET @_Muhasebe = @Muhasebe
    		SET @_Sube_FID = @Sube_FID
    		SET @_CekBordro_FID = @CekBordro_FID
    		SET @_FaizTarihi = @FaizTarihi
    		SET @_VadeUygula = @VadeUygula
    		SET @_VFDekontisl_FID = @VFDekontisl_FID
    		SET @_VadeFarki = @VadeFarki
    		SET @_Upt_Flg = @Upt_Flg
    		SET @_WebOdeme_FID = @WebOdeme_FID
    		SET @_IslemHesapPlani_FID = @IslemHesapPlani_FID
    		SET @_Rota = @Rota
    		SET @_KrediCariKart_FID = @KrediCariKart_FID
    		SET @_TaksitOdemesi = @TaksitOdemesi
    		SET @_TaksitPlaniDT_FID = @TaksitPlaniDT_FID
    		SET @_TaksitPlani_FID = @TaksitPlani_FID
    
    		IF(@_ACIKLAMA IS NULL)
    		BEGIN
    			IF((SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_Fatura_FID) IS NOT NULL)
    			BEGIN
    				SET @_ACIKLAMA = ((SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_Fatura_FID) + ' nolu fatura kapatma işlemi')
    			END
    			ELSE
    			BEGIN
    				SET @_ACIKLAMA = (CONVERT(varchar(100), @_Fatura_FID) + ' ID''li fatura kapatma işlemi')
    			END
    		END
    
    		set @faturaUUID = (select FATURA.Fatura_UUID from FATURA WHERE Fatura_ID = @_Fatura_FID)
    
    	DECLARE
    		@BankaIslemSeriNo NVARCHAR(30),
    		@BankaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN 	@_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END)
    	EXEC SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @_firstChar, @BankaIslemKodu, @BankaIslemSeriNo OUTPUT
    
    	INSERT INTO [dbo].[BANKAISLEM]
    (BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID, BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, MASRAF, POSORANI, CARIHESAPADI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, TURU, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, CekBordro_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, WebOdeme_FID, IslemHesapPlani_FID, Rota, KrediCariKart_FID, TaksitOdemesi, TaksitPlaniDT_FID, TaksitPlani_FID, TaksitliToplam, BankaIslem_UUID, Fatura_UUID)
    	VALUES (@_BankaKart_FID, @_Fatura_FID, @_KasaKart_FID, @_KarsiBankaKart_FID, @_KarsiBankaIslem_FID, @_CariKart_FID, @_Plasiyer_FID, @_KasaIslem_FID, @_CekKart_FID, @_BANKAHESAPNO, @_BANKAHESAPADI, @_CARIHESAPNO, @_ISLEMTIPI, @_TARIH, @_SAAT, @_OZELKOD, @_BELGENO, @_ACIKLAMA, @_BORC, @_ALACAK, @_TLBORC, @_TLALACAK, @_DOVIZBORC, @_DOVIZALACAK, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @_SERINO, @_MASRAF, @_POSORANI, @_CARIHESAPADI, @_IslemKodu, @_DONEMNO, @_SATICIADI, @_ONAY, @_TMP_Virman, @_CekBordroDT_FID, @_OzelKod_FID, @_TURU, @_BakiyeBorc, @_BakiyeAlacak, @_Muhasebe, @_Sube_FID, @_CekBordro_FID, @_FaizTarihi, @_VadeUygula, @_VFDekontisl_FID, @_VadeFarki, @_Upt_Flg, @_WebOdeme_FID, @_IslemHesapPlani_FID, @_Rota, @_KrediCariKart_FID, @_TaksitOdemesi, @_TaksitPlaniDT_FID, @_TaksitPlani_FID, ISNULL(@_BORC, 0) +  ISNULL(@_ALACAK, 0), NEWID(), @faturaUUID)
    	SELECT SCOPE_IDENTITY()
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BankaIslemInsert.md`</small>
