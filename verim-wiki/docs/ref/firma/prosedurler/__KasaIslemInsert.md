# __KasaIslemInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 KASAISLEM'e tüm kolonları parametre alarak tek satır ekler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KasaKart_FID` | int |  |
| 2 | `@KarsiKasaIslem_FID` | int |  |
| 3 | `@KarsiKasaKart_FID` | int |  |
| 4 | `@HESAPKODU` | varchar(20) |  |
| 5 | `@HESAPADI` | varchar(75) |  |
| 6 | `@TARIH` | datetime |  |
| 7 | `@ISLEMTIPI` | varchar(25) |  |
| 8 | `@BORC` | decimal(18,6) |  |
| 9 | `@ALACAK` | decimal(18,6) |  |
| 10 | `@BankaKart_FID` | int |  |
| 11 | `@Fatura_FID` | int |  |
| 12 | `@TaksitPlaniDT_FID` | int |  |
| 13 | `@TaksitPlani_FID` | int |  |
| 14 | `@MasrafCariKart_FID` | int |  |
| 15 | `@MasrafDekontIsl_FID` | int |  |
| 16 | `@Plasiyer_FID` | int |  |
| 17 | `@BankaIslem_FID` | int |  |
| 18 | `@CariKart_FID` | int |  |
| 19 | `@KrediCariKart_FID` | int |  |
| 20 | `@CekKart_FID` | int |  |
| 21 | `@SAAT` | time |  |
| 22 | `@BELGENO` | varchar(10) |  |
| 23 | `@OZELKOD` | varchar(20) |  |
| 24 | `@ACIKLAMA` | varchar(100) |  |
| 25 | `@TLBORC` | decimal(18,6) |  |
| 26 | `@TLALACAK` | decimal(18,6) |  |
| 27 | `@DOVIZBORC` | decimal(18,6) |  |
| 28 | `@DOVIZALACAK` | decimal(18,6) |  |
| 29 | `@PARABIRIMI` | varchar(5) |  |
| 30 | `@ISLEMKURU` | decimal(18,6) |  |
| 31 | `@CARIKURU` | decimal(18,6) |  |
| 32 | `@CARIDOVIZI` | varchar(5) |  |
| 33 | `@SERINO` | varchar(20) |  |
| 34 | `@KasaFisi_FID` | int |  |
| 35 | `@MASRAFCARIKODU` | varchar(30) |  |
| 36 | `@MASRAFCARIADI` | varchar(75) |  |
| 37 | `@TAHSILTUTARI` | decimal(18,6) |  |
| 38 | `@IslemKodu` | varchar(25) |  |
| 39 | `@DONEMNO` | varchar(10) |  |
| 40 | `@SATICIADI` | varchar(30) |  |
| 41 | `@ONAY` | varchar(1) |  |
| 42 | `@TMP_Virman` | int |  |
| 43 | `@CekBordroDT_FID` | int |  |
| 44 | `@OzelKod_FID` | int |  |
| 45 | `@KurDurumu` | varchar(10) |  |
| 46 | `@BakiyeBorc` | decimal(18,6) |  |
| 47 | `@BakiyeAlacak` | decimal(18,6) |  |
| 48 | `@Siparis_FID` | int |  |
| 49 | `@Fatura_FID2` | int |  |
| 50 | `@Rota` | varchar(30) |  |
| 51 | `@Muhasebe` | varchar(2) |  |
| 52 | `@Sube_FID` | int |  |
| 53 | `@CekBordro_FID` | int |  |
| 54 | `@FaizTarihi` | datetime |  |
| 55 | `@VadeUygula` | bit |  |
| 56 | `@Tahsil` | decimal(18,6) |  |
| 57 | `@VFDekontisl_FID` | int |  |
| 58 | `@VadeFarki` | decimal(18,6) |  |
| 59 | `@Upt_Flg` | smallint |  |
| 60 | `@AdiSoyadi` | varchar(50) |  |
| 61 | `@Adresi` | varchar(100) |  |
| 62 | `@IslemHesapPlani_FID` | int |  |
| 63 | `@StopajHesapPlani_FID` | int |  |
| 64 | `@FonHesapPlani_FID` | int |  |
| 65 | `@Turu` | varchar(10) |  |
| 66 | `@StopajOrani` | decimal(18,6) |  |
| 67 | `@FonPayiOrani` | decimal(18,6) |  |
| 68 | `@FonPayi` | decimal(18,6) |  |
| 69 | `@Stopaj` | decimal(18,6) |  |
| 70 | `@GiderTutari` | decimal(18,6) |  |
| 71 | `@firstChar` | nvarchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, AdiSoyadi, Adresi, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_FID, BankaKart_FID, CARIDOVIZI, CARIKURU, CariKart_FID, CekBordroDT_FID, CekBordro_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_FID2, Fatura_UUID, FonHesapPlani_FID, FonPayi, FonPayiOrani, GiderTutari, HESAPADI, HESAPKODU, ISLEMKURU, ISLEMTIPI, IslemHesapPlani_FID, IslemKodu, KarsiKasaIslem_FID, KarsiKasaKart_FID, KasaFisi_FID, KasaIslem_UUID, KasaKart_FID, KrediCariKart_FID, KurDurumu` …

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, Fatura_UUID`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2c5049e8b7)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__KasaIslemInsert]
    	@KasaKart_FID int,
    	@KarsiKasaIslem_FID int,
    	@KarsiKasaKart_FID int,
    	@HESAPKODU varchar(20),
    	@HESAPADI varchar(75),
    	@TARIH datetime,
    	@ISLEMTIPI varchar(25),
    	@BORC decimal(18,6),
    	@ALACAK decimal(18,6),
    	@BankaKart_FID int,
    	@Fatura_FID int,
    	@TaksitPlaniDT_FID int,
    	@TaksitPlani_FID int,
    	@MasrafCariKart_FID int,
    	@MasrafDekontIsl_FID int,
    	@Plasiyer_FID int,
    	@BankaIslem_FID int,
    	@CariKart_FID int,
    	@KrediCariKart_FID int,
    	@CekKart_FID int,
    	@SAAT time,
    	@BELGENO varchar(10),
    	@OZELKOD varchar(20),
    	@ACIKLAMA varchar(100),
    	@TLBORC decimal(18,6),
    	@TLALACAK decimal(18,6),
    	@DOVIZBORC decimal(18,6),
    	@DOVIZALACAK decimal(18,6),
    	@PARABIRIMI varchar(5),
    	@ISLEMKURU decimal(18,6),
    	@CARIKURU decimal(18,6),
    	@CARIDOVIZI varchar(5),
    	@SERINO varchar(20),
    	@KasaFisi_FID int,
    	@MASRAFCARIKODU varchar(30),
    	@MASRAFCARIADI varchar(75),
    	@TAHSILTUTARI decimal(18,6),
    	@IslemKodu varchar(25),
    	@DONEMNO varchar(10),
    	@SATICIADI varchar(30),
    	@ONAY varchar(1),
    	@TMP_Virman int,
    	@CekBordroDT_FID int,
    	@OzelKod_FID int,
    	@KurDurumu varchar(10),
    	@BakiyeBorc decimal(18,6),
    	@BakiyeAlacak decimal(18,6),
    	@Siparis_FID int,
    	@Fatura_FID2 int,
    	@Rota varchar(30),
    	@Muhasebe varchar(2),
    	@Sube_FID int,
    	@CekBordro_FID int,
    	@FaizTarihi datetime,
    	@VadeUygula bit,
    	@Tahsil decimal(18,6),
    	@VFDekontisl_FID int,
    	@VadeFarki decimal(18,6),
    	@Upt_Flg smallint,
    	@AdiSoyadi varchar(50),
    	@Adresi varchar(100),
    	@IslemHesapPlani_FID int,
    	@StopajHesapPlani_FID int,
    	@FonHesapPlani_FID int,
    	@Turu varchar(10),
    	@StopajOrani decimal(18,6),
    	@FonPayiOrani decimal(18,6),
    	@FonPayi decimal(18,6),
    	@Stopaj decimal(18,6),
    	@GiderTutari decimal(18,6),
    	@firstChar nvarchar(30)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@_KasaKart_FID int,
    		@_KarsiKasaIslem_FID int,
    		@_KarsiKasaKart_FID int,
    		@_HESAPKODU varchar(20),
    		@_HESAPADI varchar(75),
    		@_TARIH datetime,
    		@_ISLEMTIPI varchar(25),
    		@_BORC decimal(18,6),
    		@_ALACAK decimal(18,6),
    		@_BankaKart_FID int,
    		@_Fatura_FID int,
    		@_TaksitPlaniDT_FID int,
    		@_TaksitPlani_FID int,
    		@_MasrafCariKart_FID int,
    		@_MasrafDekontIsl_FID int,
    		@_Plasiyer_FID int,
    		@_BankaIslem_FID int,
    		@_CariKart_FID int,
    		@_KrediCariKart_FID int,
    		@_CekKart_FID int,
    		@_SAAT time,
    		@_BELGENO varchar(10),
    		@_OZELKOD varchar(20),
    		@_ACIKLAMA varchar(100),
    		@_TLBORC decimal(18,6),
    		@_TLALACAK decimal(18,6),
    		@_DOVIZBORC decimal(18,6),
    		@_DOVIZALACAK decimal(18,6),
    		@_PARABIRIMI varchar(5),
    		@_ISLEMKURU decimal(18,6),
    		@_CARIKURU decimal(18,6),
    		@_CARIDOVIZI varchar(5),
    		@_SERINO varchar(20),
    		@_KasaFisi_FID int,
    		@_MASRAFCARIKODU varchar(30),
    		@_MASRAFCARIADI varchar(75),
    		@_TAHSILTUTARI decimal(18,6),
    		@_IslemKodu varchar(25),
    		@_DONEMNO varchar(10),
    		@_SATICIADI varchar(30),
    		@_ONAY varchar(1),
    		@_TMP_Virman int,
    		@_CekBordroDT_FID int,
    		@_OzelKod_FID int,
    		@_KurDurumu varchar(10),
    		@_BakiyeBorc decimal(18,6),
    		@_BakiyeAlacak decimal(18,6),
    		@_Siparis_FID int,
    		@_Fatura_FID2 int,
    		@_Rota varchar(30),
    		@_Muhasebe varchar(2),
    		@_Sube_FID int,
    		@_CekBordro_FID int,
    		@_FaizTarihi datetime,
    		@_VadeUygula bit,
    		@_Tahsil decimal(18,6),
    		@_VFDekontisl_FID int,
    		@_VadeFarki decimal(18,6),
    		@_Upt_Flg smallint,
    		@_AdiSoyadi varchar(50),
    		@_Adresi varchar(100),
    		@_IslemHesapPlani_FID int,
    		@_StopajHesapPlani_FID int,
    		@_FonHesapPlani_FID int,
    		@_Turu varchar(10),
    		@_StopajOrani decimal(18,6),
    		@_FonPayiOrani decimal(18,6),
    		@_FonPayi decimal(18,6),
    		@_Stopaj decimal(18,6),
    		@_GiderTutari decimal(18,6),
    		@_firstChar nvarchar(30),
    		@faturaUUID varchar(50)
    
    	SET @_firstChar = @firstChar
    	SET @_KasaKart_FID = @KasaKart_FID
    	SET @_KarsiKasaIslem_FID = @KarsiKasaIslem_FID
    	SET @_KarsiKasaKart_FID = @KarsiKasaKart_FID
    	SET @_HESAPKODU = @HESAPKODU
    	SET @_HESAPADI = @HESAPADI
    	SET @_TARIH = @TARIH
    	SET @_ISLEMTIPI = @ISLEMTIPI
    	SET @_BORC = @BORC
    	SET @_ALACAK = @ALACAK
    	SET @_BankaKart_FID = @BankaKart_FID
    	SET @_Fatura_FID = @Fatura_FID
    	SET @_TaksitPlaniDT_FID = @TaksitPlaniDT_FID
    	SET @_TaksitPlani_FID = @TaksitPlani_FID
    	SET @_MasrafCariKart_FID = @MasrafCariKart_FID
    	SET @_MasrafDekontIsl_FID = @MasrafDekontIsl_FID
    	SET @_Plasiyer_FID = @Plasiyer_FID
    	SET @_BankaIslem_FID = @BankaIslem_FID
    	SET @_CariKart_FID = @CariKart_FID
    	SET @_KrediCariKart_FID = @KrediCariKart_FID
    	SET @_CekKart_FID = @CekKart_FID
    	SET @_SAAT = @SAAT
    	SET @_BELGENO = @BELGENO
    	SET @_OZELKOD = @OZELKOD
    	SET @_ACIKLAMA = @ACIKLAMA
    	SET @_TLBORC = @TLBORC
    	SET @_TLALACAK = @TLALACAK
    	SET @_DOVIZBORC = @DOVIZBORC
    	SET @_DOVIZALACAK = @DOVIZALACAK
    	SET @_PARABIRIMI = @PARABIRIMI
    	SET @_ISLEMKURU = @ISLEMKURU
    	SET @_CARIKURU = @CARIKURU
    	SET @_CARIDOVIZI = @CARIDOVIZI
    	SET @_SERINO = @SERINO
    	SET @_KasaFisi_FID = @KasaFisi_FID
    	SET @_MASRAFCARIKODU = @MASRAFCARIKODU
    	SET @_MASRAFCARIADI = @MASRAFCARIADI
    	SET @_TAHSILTUTARI = @TAHSILTUTARI
    	SET @_IslemKodu = @IslemKodu
    	SET @_DONEMNO = @DONEMNO
    	SET @_SATICIADI = @SATICIADI
    	SET @_ONAY = @ONAY
    	SET @_TMP_Virman = @TMP_Virman
    	SET @_CekBordroDT_FID = @CekBordroDT_FID
    	SET @_OzelKod_FID = @OzelKod_FID
    	SET @_KurDurumu = @KurDurumu
    	SET @_BakiyeBorc = @BakiyeBorc
    	SET @_BakiyeAlacak = @BakiyeAlacak
    	SET @_Siparis_FID = @Siparis_FID
    	SET @_Fatura_FID2 = @Fatura_FID2
    	SET @_Rota = @Rota
    	SET @_Muhasebe = @Muhasebe
    	SET @_Sube_FID = @Sube_FID
    	SET @_CekBordro_FID = @CekBordro_FID
    	SET @_FaizTarihi = @FaizTarihi
    	SET @_VadeUygula = @VadeUygula
    	SET @_Tahsil = @Tahsil
    	SET @_VFDekontisl_FID = @VFDekontisl_FID
    	SET @_VadeFarki = @VadeFarki
    	SET @_Upt_Flg = @Upt_Flg
    	SET @_AdiSoyadi = @AdiSoyadi
    	SET @_Adresi = @Adresi
    	SET @_IslemHesapPlani_FID = @IslemHesapPlani_FID
    	SET @_StopajHesapPlani_FID = @StopajHesapPlani_FID
    	SET @_FonHesapPlani_FID = @FonHesapPlani_FID
    	SET @_Turu = @Turu
    	SET @_StopajOrani = @StopajOrani
    	SET @_FonPayiOrani = @FonPayiOrani
    	SET @_FonPayi = @FonPayi
    	SET @_Stopaj = @Stopaj
    	SET @_GiderTutari = @GiderTutari
    
    	IF(@_ACIKLAMA IS NULL)
    	BEGIN
    		IF((SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_Fatura_FID) IS NOT NULL)
    		BEGIN
    			SET @_ACIKLAMA = ((SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_Fatura_FID) + ' nolu fatura kapatma işlemi')
    			set @faturaUUID = (select FATURA.Fatura_UUID from FATURA WHERE Fatura_ID = @_Fatura_FID)
    		END
    		ELSE
    		BEGIN
    			SET @_ACIKLAMA = (CONVERT(varchar(100), @_Fatura_FID) + ' ID''li fatura kapatma işlemi')
    		END
    	END
    
    	DECLARE
    		@KasaIslemSeriNo NVARCHAR(30),
    		@KasaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'KS_Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'KS_Odeme' END)
    	EXEC SP$GetLastSeriNo 'KASAISLEM', 'SERINO', @_firstChar, @KasaIslemKodu, @KasaIslemSeriNo OUTPUT
    
    	INSERT INTO [dbo].[KASAISLEM]
    (KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, BankaKart_FID, Fatura_FID, TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, CariKart_FID, KrediCariKart_FID, CekKart_FID, SAAT, BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID, MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, KurDurumu, BakiyeBorc, BakiyeAlacak, Siparis_FID, Fatura_FID2, Rota, Muhasebe, Sube_FID, CekBordro_FID, FaizTarihi, VadeUygula, Tahsil, VFDekontisl_FID, VadeFarki, Upt_Flg, AdiSoyadi, Adresi, IslemHesapPlani_FID, StopajHesapPlani_FID, FonHesapPlani_FID, Turu, StopajOrani, FonPayiOrani, FonPayi, Stopaj, GiderTutari, KasaIslem_UUID, Fatura_UUID)
    	VALUES (@_KasaKart_FID, @_KarsiKasaIslem_FID, @_KarsiKasaKart_FID, @_HESAPKODU, @_HESAPADI, @_TARIH, @_ISLEMTIPI, @_BORC, @_ALACAK, @_BankaKart_FID, @_Fatura_FID, @_TaksitPlaniDT_FID, @_TaksitPlani_FID, @_MasrafCariKart_FID, @_MasrafDekontIsl_FID, @_Plasiyer_FID, @_BankaIslem_FID, @_CariKart_FID, @_KrediCariKart_FID, @_CekKart_FID, @_SAAT, @_BELGENO, @_OZELKOD, @_ACIKLAMA, @_TLBORC, @_TLALACAK, @_DOVIZBORC, @_DOVIZALACAK, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @KasaIslemSeriNo, @_KasaFisi_FID, @_MASRAFCARIKODU, @_MASRAFCARIADI, @_TAHSILTUTARI, @_IslemKodu, @_DONEMNO, @_SATICIADI, @_ONAY, @_TMP_Virman, @_CekBordroDT_FID, @_OzelKod_FID, @_KurDurumu, @_BakiyeBorc, @_BakiyeAlacak, @_Siparis_FID, @_Fatura_FID2, @_Rota, @_Muhasebe, @_Sube_FID, @_CekBordro_FID, @_FaizTarihi, @_VadeUygula, @_Tahsil, @_VFDekontisl_FID, @_VadeFarki, @_Upt_Flg, @_AdiSoyadi, @_Adresi, @_IslemHesapPlani_FID, @_StopajHesapPlani_FID, @_FonHesapPlani_FID, @_Turu, @_StopajOrani, @_FonPayiOrani, @_FonPayi, @_Stopaj, @_GiderTutari, NEWID(), @faturaUUID)
    	SELECT SCOPE_IDENTITY()
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KasaIslemInsert.md`</small>
