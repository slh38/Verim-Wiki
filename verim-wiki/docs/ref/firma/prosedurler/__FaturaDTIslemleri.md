# __FaturaDTIslemleri

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Fatura/irsaliye satırlarını TVP (__GeraFaturaDT) ile toplu ekler veya günceller; stok kartı giren/çıkan toplamlarını ve alt stok toplamlarını yeniden hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FDT` | __GeraFaturaDT |  |
| 2 | `@KullaniciID` | int |  |
| 3 | `@FaturaID` | int |  |
| 4 | `@IrsaliyeID` | int |  |

## Açıklama

## Parametreler

`@FDT` (`__GeraFaturaDT`), `@KullaniciID`, `@FaturaID`, `@IrsaliyeID`.

## Akış

Satırları `@Satirlar` tablo değişkenine alır ve her satır için:

- `FaturaDT_ID ≤ 0` → FATURADT INSERT + TABLODEGKISI (ekleyen); aksi halde UPDATE + TABLODEGKISI (değiştiren).
- Konsinye satırları için ayrı bir dal var (aynı işlemler).
- **STOKKART.GIREN / CIKAN'ı doğrudan hesaplanmış değerlerle yazar** (trigger da çalıştığı için toplamlar sonradan bakım SP'leriyle doğrulanmalı).
- Alt stoklu üründe `SP$AltStokToplamlariniHesapla`.

## Sürümler

A: V21, V1, V2, V8 · B: Altın, V3. Fark: `tools/show_def.py __FaturaDTIslemleri --diff`.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, Depozito, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKALAN1, EKALAN2, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, Fatura_UUID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `CIKAN, GIREN`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `DONEM, FATURANO, Fatura_ID, Fatura_UUID`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `DONEM, Fatura_FID, IRSALIYENO, Irsaliye_ID, Irsaliye_UUID`

## Çağırdığı prosedür / fonksiyonlar

[SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | B | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | B | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | B | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Topt·V8, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 38277f01eb)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaDTIslemleri]
    (
    	@FDT AS __GeraFaturaDT READONLY,
    	@KullaniciID int,
    	@FaturaID int,
    	@IrsaliyeID int
    )
    AS
    BEGIN
    	SET NOCOUNT ON;
    	------ Tablolar
    	DECLARE @Satirlar TABLE
    	(
    		KullaniciID int,
    		SiraID int,
    		FaturaDT_ID   int,
    		FaturaDT_FID   int,
    		Fatura_FID   int,
    		Irsaliye_FID   int,
    		StokKart_FID   int,
    		CariKart_FID   int,
    		SiparisDT_FID   int,
    		FFFaturaDT_FID   int,
    		IndMasHiz_FID   int,
    		FasonDT_FID   int,
    		Depolar_FID   int,
    		Depolar_FID2   int,
    		Seriler_FID   int,
    		TMP_Serino   int,
    		ISLEMTARIHI   datetime,
    		DONEM   varchar (10) ,
    		TURU   varchar (10) ,
    		CARIKODU   varchar (20) ,
    		ACIKLAMA   varchar (100) ,
    		GIRENMIKTAR   decimal (18, 6) ,
    		CIKANMIKTAR   decimal (18, 6) ,
    		MIKTARI   decimal (18, 6) ,
    		REFBIRIMI   varchar (10) ,
    		REFCARP   decimal (18, 6) ,
    		BIRIMI   varchar (10) ,
    		BIRIMFIYAT   decimal (18, 6) ,
    		PARABIRIMI   varchar (5) ,
    		TOPLAM   decimal (18, 6) ,
    		OZELKOD   varchar (20) ,
    		MASRAF   decimal (18, 6) ,
    		IND   decimal (18, 6) ,
    		INDTL   decimal (18, 6) ,
    		KDV   decimal (18, 6) ,
    		KDVTL   decimal (18, 6) ,
    		FATURANO   varchar (20) ,
    		IRSALIYENO   varchar (20) ,
    		DVZBIRIMFIYAT   decimal (18, 6) ,
    		STOKDOVIZEDERI   decimal (18, 6) ,
    		IND2   decimal (18, 6) ,
    		IND3   decimal (18, 6) ,
    		IND4   decimal (18, 6) ,
    		SEVKTARIHI   datetime,
    		BIRIMMALIYET   decimal (18, 6) ,
    		TOPLAMMALIYET   decimal (18, 6) ,
    		IRSALIYETARIHI   datetime,
    		SATICIPRIMORANI   decimal (18, 6) ,
    		SATICIPRIMI   decimal (18, 6) ,
    		KODU   varchar (30) ,
    		KALAN   decimal (18, 6) ,
    		ALTIND   decimal (18, 6) ,
    		DVZBIRIMMALIYETI   decimal (18, 6) ,
    		DVZTOPLAMMALIYET   decimal (18, 6) ,
    		OZELKOD2   varchar (20) ,
    		SATIR   varchar (8) ,
    		OTV   decimal (18, 6) ,
    		OTVTUTARI   decimal (18, 6) ,
    		BARKOD   varchar (30) ,
    		KDVSIZTOPLAM   decimal (18, 6) ,
    		IR_SATIR   varchar (8) ,
    		TEVKIFAT_KDVSI   decimal (18, 6) ,
    		SEVIYE   smallint,
    		KALANTUTAR   decimal (18, 6) ,
    		FFTUTARI   decimal (18, 6) ,
    		BAGLIMASRAF   decimal (18, 6) ,
    		ISLEMTIPI   varchar (25) ,
    		LOKASYON   varchar (20) ,
    		KARSILOKASYON   varchar (20) ,
    		CARIADI   varchar (75) ,
    		EKFIYAT1   decimal (18, 6) ,
    		EKFIYAT2   decimal (18, 6) ,
    		EKACIKLAMA   varchar (60) ,
    		OZELKOD3   varchar (20) ,
    		EKALAN   varchar (25) ,
    		TOTALSTOK   decimal (18, 6) ,
    		SATIRTUTARI   decimal (18, 6) ,
    		SATIRKARI   decimal (18, 6) ,
    		STOKDOVIZI   varchar (10) ,
    		IS_IRSALIYEDEN   bit,
    		ISLEMKODU   varchar (25) ,
    		OzelKod_FID   int,
    		OzelKod2_FID   int,
    		OzelKod3_FID   int,
    		ANABIRIMFIYAT   decimal (18, 6) ,
    		GC_Tipi   smallint,
    		SATIRKARORANI   decimal (18, 6) ,
    		Upt_Flg   smallint,
    		KarDurum   smallint,
    		HazirMiktar   decimal (18, 6) ,
    		DeleteDateTime   datetime,
    		URETICIKODU   varchar (20) ,
    		TakimiBozma   bit,
    		Miktar2   decimal (18, 6) ,
    		Miktar3   decimal (18, 6) ,
    		EKALAN1   varchar (20) ,
    		EKALAN2   varchar (20) ,
    		SiparisDT_FID2   int,
    		KRS_KONSINYE   decimal (18, 6) ,
    		KonsinyeFaturaDT_FID   int,
    		SECIM   bit,
    		OncekiAlis   decimal (18, 6) ,
    		Kalite   decimal (18, 6) ,
    		TevkifatYuzde   decimal (38, 16) ,
    		Miktar4   decimal (18, 6) ,
    		KdvEderiTL   decimal (18, 6) ,
    		SatirEderiTL   decimal (18, 6) ,
    		TakimUrun   bit,
    		EkVergiler   decimal (18, 6) ,
    		MatrahEkVergi   decimal (18, 6) ,
    		Depozito   smallint,
    		DigerDoviz   varchar (5) ,
    		DigerDovizFiyat   decimal (18, 6)
    	);
    
    	------ Trigger Kapatılıyor
    	ALTER TABLE FATURADT DISABLE TRIGGER TGR_FaturaDT_After_Insert
    
    	------ Fatura Kayıt
    	IF(@FaturaID IS NOT NULL AND @IrsaliyeID IS NULL)
    	BEGIN
    		INSERT INTO @Satirlar SELECT @KullaniciID, SiraID,FaturaDT_ID, FaturaDT_FID, ISNULL(Fatura_FID, @FaturaID), ISNULL(Irsaliye_FID,(SELECT Irsaliye_ID FROM IRSALIYE WHERE Fatura_FID = @FaturaID)), StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, ISNULL(DONEM,(SELECT DONEM FROM FATURA WHERE Fatura_ID = @FaturaID)), TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, ISNULL(FATURANO,(SELECT FATURANO FROM FATURA WHERE Fatura_ID = @FaturaID)), ISNULL(IRSALIYENO,(SELECT IRSALIYENO FROM IRSALIYE WHERE Fatura_FID = @FaturaID)), DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, ISNULL(TakimUrun,0), ISNULL(EkVergiler,NULL), MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @FDT
    
    		------ Degiskenler
    		DECLARE @Adet INT = (SELECT COUNT(SiraID) FROM @FDT)
    		DECLARE @Id INT = 0
    		DECLARE @_FATURANO VARCHAR(20)
    		SET @_FATURANO = (SELECT FATURANO FROM FATURA WHERE Fatura_ID = @FaturaID)
    
    		------ Islemler
    		WHILE (@Id < @Adet)
    		BEGIN
    			IF (ISNULL((SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @Id),-1) < 0)
    			BEGIN
    				------ INSERT islemi
    				INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], [InsertTriggerProcCalisti])
    				SELECT FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, @_FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @Satirlar WHERE SiraID = @Id
    
    				DECLARE @StokGirenInsert DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanInsert DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenInsert DECIMAL(18,6) = ISNULL(@StokGirenInsert + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanInsert DECIMAL(18,6) = ISNULL(@StokCikanInsert + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenInsert, CIKAN = @SonStokCikanInsert WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @Id), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id), (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id)), SCOPE_IDENTITY())
    				------
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURADT SET [FaturaDT_FID] = tr.FaturaDT_FID, [Fatura_FID] = tr.Fatura_FID, [Irsaliye_FID] = tr.Irsaliye_FID, [StokKart_FID] = tr.StokKart_FID, [CariKart_FID] = tr.CariKart_FID, [SiparisDT_FID] = tr.SiparisDT_FID, [FFFaturaDT_FID] = tr.FFFaturaDT_FID, [IndMasHiz_FID] = tr.IndMasHiz_FID, [FasonDT_FID] = tr.FasonDT_FID, [Depolar_FID] = tr.Depolar_FID, [Depolar_FID2] = tr.Depolar_FID2, [Seriler_FID] = tr.Seriler_FID, [TMP_Serino] = tr.TMP_Serino, [ISLEMTARIHI] = tr.ISLEMTARIHI, [DONEM] = tr.DONEM, [TURU] = tr.TURU, [CARIKODU] = tr.CARIKODU, [ACIKLAMA] = tr.ACIKLAMA, [GIRENMIKTAR] = tr.GIRENMIKTAR, [CIKANMIKTAR] = tr.CIKANMIKTAR, [MIKTARI] = tr.MIKTARI, [REFBIRIMI] = tr.REFBIRIMI, [REFCARP] = tr.REFCARP, [BIRIMI] = tr.BIRIMI, [BIRIMFIYAT] = tr.BIRIMFIYAT, [PARABIRIMI] = tr.PARABIRIMI, [TOPLAM] = tr.TOPLAM, [OZELKOD] = tr.OZELKOD, [MASRAF] = tr.MASRAF, [IND] = tr.IND, [INDTL] = tr.INDTL, [KDV] = tr.KDV, [KDVTL] = tr.KDVTL, [FATURANO] = @_FATURANO, [IRSALIYENO] = tr.IRSALIYENO, [DVZBIRIMFIYAT] = tr.DVZBIRIMFIYAT, [STOKDOVIZEDERI] = tr.STOKDOVIZEDERI, [IND2] = tr.IND2, [IND3] = tr.IND3, [IND4] = tr.IND4, [SEVKTARIHI] = tr.SEVKTARIHI, [BIRIMMALIYET] = tr.BIRIMMALIYET, [TOPLAMMALIYET] = tr.TOPLAMMALIYET, [IRSALIYETARIHI] = tr.IRSALIYETARIHI, [SATICIPRIMORANI] = tr.SATICIPRIMORANI, [SATICIPRIMI] = tr.SATICIPRIMI, [KODU] = tr.KODU, [KALAN] = tr.KALAN, [ALTIND] = tr.ALTIND, [DVZBIRIMMALIYETI] = tr.DVZBIRIMMALIYETI, [DVZTOPLAMMALIYET] = tr.DVZTOPLAMMALIYET, [OZELKOD2] = tr.OZELKOD2, [SATIR] = tr.SATIR, [OTV] = tr.OTV, [OTVTUTARI] = tr.OTVTUTARI, [BARKOD] = tr.BARKOD, [KDVSIZTOPLAM] = tr.KDVSIZTOPLAM, [IR_SATIR] = tr.IR_SATIR, [TEVKIFAT_KDVSI] = tr.TEVKIFAT_KDVSI, [SEVIYE] = tr.SEVIYE, [KALANTUTAR] = tr.KALANTUTAR, [FFTUTARI] = tr.FFTUTARI, [BAGLIMASRAF] = tr.BAGLIMASRAF, [ISLEMTIPI] = tr.ISLEMTIPI, [LOKASYON] = tr.LOKASYON, [KARSILOKASYON] = tr.KARSILOKASYON, [CARIADI] = tr.CARIADI, [EKFIYAT1] = tr.EKFIYAT1, [EKFIYAT2] = tr.EKFIYAT2, [EKACIKLAMA] = tr.EKACIKLAMA, [OZELKOD3] = tr.OZELKOD3, [EKALAN] = tr.EKALAN, [TOTALSTOK] = tr.TOTALSTOK, [SATIRTUTARI] = tr.SATIRTUTARI, [SATIRKARI] = tr.SATIRKARI, [STOKDOVIZI] = tr.STOKDOVIZI, [IS_IRSALIYEDEN] = tr.IS_IRSALIYEDEN, [ISLEMKODU] = tr.ISLEMKODU, [OzelKod_FID] = tr.OzelKod_FID, [OzelKod2_FID] = tr.OzelKod2_FID, [OzelKod3_FID] = tr.OzelKod3_FID, [ANABIRIMFIYAT] = tr.ANABIRIMFIYAT, [GC_Tipi] = tr.GC_Tipi, [SATIRKARORANI] = tr.SATIRKARORANI, [Upt_Flg] = tr.Upt_Flg, [KarDurum] = tr.KarDurum, [HazirMiktar] = tr.HazirMiktar, [DeleteDateTime] = tr.DeleteDateTime, [URETICIKODU] = tr.URETICIKODU, [TakimiBozma] = tr.TakimiBozma, [Miktar2] = tr.Miktar2, [Miktar3] = tr.Miktar3, [EKALAN1] = tr.EKALAN1, [EKALAN2] = tr.EKALAN2, [SiparisDT_FID2] = tr.SiparisDT_FID2, [KRS_KONSINYE] = tr.KRS_KONSINYE, [KonsinyeFaturaDT_FID] = tr.KonsinyeFaturaDT_FID, [SECIM] = tr.SECIM, [OncekiAlis] = tr.OncekiAlis, [Kalite] = tr.Kalite, [Miktar4] = tr.TevkifatYuzde, [KdvEderiTL] = tr.Miktar4, [SatirEderiTL] = tr.KdvEderiTL, [TakimUrun] = tr.SatirEderiTL, [EkVergiler] = tr.TakimUrun, [MatrahEkVergi] = tr.EkVergiler, [Depozito] = tr.MatrahEkVergi, [DigerDoviz] = tr.Depozito, [DigerDovizFiyat] = tr.DigerDoviz, [InsertTriggerProcCalisti] = tr.DigerDovizFiyat FROM @Satirlar AS tr INNER JOIN FATURADT ON tr.FaturaDT_ID = FATURADT.FaturaDT_ID WHERE tr.SiraID = @Id
    
    				DECLARE @StokGirenUpdate DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanUpdate DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenUpdate DECIMAL(18,6) = ISNULL(@StokGirenUpdate + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanUpdate DECIMAL(18,6) = ISNULL(@StokCikanUpdate + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenUpdate, CIKAN = @SonStokCikanUpdate WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				UPDATE TABLODEGKISI SET DE_KULLANICI_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id), DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id)), DEGISMETARIHI = (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @Id), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = (SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @Id)
    			END
    
    			IF((SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)) IS NOT NULL)
    			BEGIN
    				DECLARE @StokID INT = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    				EXEC [dbo].[SP$AltStokToplamlariniHesapla] @gelenStokKart_ID = @StokID
    			END
    
    			SET @Id = @Id +1
    		END
    	END
    
    	------- Konsinye Kayıt
    	ELSE IF(@FaturaID IS NULL AND @IrsaliyeID IS NOT NULL)
    	BEGIN
    		INSERT INTO @Satirlar SELECT @KullaniciID, SiraID,FaturaDT_ID, FaturaDT_FID, null, @IrsaliyeID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, ISNULL(DONEM,(SELECT DONEM FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)), TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, ISNULL(IRSALIYENO,(SELECT IRSALIYENO FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)), DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, ISNULL(TakimUrun,0), ISNULL(EkVergiler,NULL), MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @FDT
    
    		------ Degiskenler
    		DECLARE @_Adet INT = (SELECT COUNT(SiraID) FROM @FDT)
    		DECLARE @_Id INT = 0
    		DECLARE @_IRSALIYENO VARCHAR(20)
    		SET @_IRSALIYENO = (SELECT IRSALIYENO FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)
    
    		------ Islemler
    		WHILE (@_Id < @_Adet)
    		BEGIN
    			IF (ISNULL((SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @_Id),-1) < 0)
    			BEGIN
    				------ INSERT islemi
    				INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], [InsertTriggerProcCalisti])
    				SELECT FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, NULL, @_IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @Satirlar WHERE SiraID = @_Id
    
    				DECLARE @StokGirenKonsinyeInsert DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanKonsinyeInsert DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenKonsinyeInsert DECIMAL(18,6) = ISNULL(@StokGirenKonsinyeInsert + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanKonsinyeInsert DECIMAL(18,6) = ISNULL(@StokCikanKonsinyeInsert + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenKonsinyeInsert, CIKAN = @SonStokCikanKonsinyeInsert WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @_Id), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id), (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id)), SCOPE_IDENTITY())
    				------
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURADT SET [FaturaDT_FID] = tr.FaturaDT_FID, [Fatura_FID] = tr.Fatura_FID, [Irsaliye_FID] = tr.Irsaliye_FID, [StokKart_FID] = tr.StokKart_FID, [CariKart_FID] = tr.CariKart_FID, [SiparisDT_FID] = tr.SiparisDT_FID, [FFFaturaDT_FID] = tr.FFFaturaDT_FID, [IndMasHiz_FID] = tr.IndMasHiz_FID, [FasonDT_FID] = tr.FasonDT_FID, [Depolar_FID] = tr.Depolar_FID, [Depolar_FID2] = tr.Depolar_FID2, [Seriler_FID] = tr.Seriler_FID, [TMP_Serino] = tr.TMP_Serino, [ISLEMTARIHI] = tr.ISLEMTARIHI, [DONEM] = tr.DONEM, [TURU] = tr.TURU, [CARIKODU] = tr.CARIKODU, [ACIKLAMA] = tr.ACIKLAMA, [GIRENMIKTAR] = tr.GIRENMIKTAR, [CIKANMIKTAR] = tr.CIKANMIKTAR, [MIKTARI] = tr.MIKTARI, [REFBIRIMI] = tr.REFBIRIMI, [REFCARP] = tr.REFCARP, [BIRIMI] = tr.BIRIMI, [BIRIMFIYAT] = tr.BIRIMFIYAT, [PARABIRIMI] = tr.PARABIRIMI, [TOPLAM] = tr.TOPLAM, [OZELKOD] = tr.OZELKOD, [MASRAF] = tr.MASRAF, [IND] = tr.IND, [INDTL] = tr.INDTL, [KDV] = tr.KDV, [KDVTL] = tr.KDVTL, [FATURANO] = @_FATURANO, [IRSALIYENO] = tr.IRSALIYENO, [DVZBIRIMFIYAT] = tr.DVZBIRIMFIYAT, [STOKDOVIZEDERI] = tr.STOKDOVIZEDERI, [IND2] = tr.IND2, [IND3] = tr.IND3, [IND4] = tr.IND4, [SEVKTARIHI] = tr.SEVKTARIHI, [BIRIMMALIYET] = tr.BIRIMMALIYET, [TOPLAMMALIYET] = tr.TOPLAMMALIYET, [IRSALIYETARIHI] = tr.IRSALIYETARIHI, [SATICIPRIMORANI] = tr.SATICIPRIMORANI, [SATICIPRIMI] = tr.SATICIPRIMI, [KODU] = tr.KODU, [KALAN] = tr.KALAN, [ALTIND] = tr.ALTIND, [DVZBIRIMMALIYETI] = tr.DVZBIRIMMALIYETI, [DVZTOPLAMMALIYET] = tr.DVZTOPLAMMALIYET, [OZELKOD2] = tr.OZELKOD2, [SATIR] = tr.SATIR, [OTV] = tr.OTV, [OTVTUTARI] = tr.OTVTUTARI, [BARKOD] = tr.BARKOD, [KDVSIZTOPLAM] = tr.KDVSIZTOPLAM, [IR_SATIR] = tr.IR_SATIR, [TEVKIFAT_KDVSI] = tr.TEVKIFAT_KDVSI, [SEVIYE] = tr.SEVIYE, [KALANTUTAR] = tr.KALANTUTAR, [FFTUTARI] = tr.FFTUTARI, [BAGLIMASRAF] = tr.BAGLIMASRAF, [ISLEMTIPI] = tr.ISLEMTIPI, [LOKASYON] = tr.LOKASYON, [KARSILOKASYON] = tr.KARSILOKASYON, [CARIADI] = tr.CARIADI, [EKFIYAT1] = tr.EKFIYAT1, [EKFIYAT2] = tr.EKFIYAT2, [EKACIKLAMA] = tr.EKACIKLAMA, [OZELKOD3] = tr.OZELKOD3, [EKALAN] = tr.EKALAN, [TOTALSTOK] = tr.TOTALSTOK, [SATIRTUTARI] = tr.SATIRTUTARI, [SATIRKARI] = tr.SATIRKARI, [STOKDOVIZI] = tr.STOKDOVIZI, [IS_IRSALIYEDEN] = tr.IS_IRSALIYEDEN, [ISLEMKODU] = tr.ISLEMKODU, [OzelKod_FID] = tr.OzelKod_FID, [OzelKod2_FID] = tr.OzelKod2_FID, [OzelKod3_FID] = tr.OzelKod3_FID, [ANABIRIMFIYAT] = tr.ANABIRIMFIYAT, [GC_Tipi] = tr.GC_Tipi, [SATIRKARORANI] = tr.SATIRKARORANI, [Upt_Flg] = tr.Upt_Flg, [KarDurum] = tr.KarDurum, [HazirMiktar] = tr.HazirMiktar, [DeleteDateTime] = tr.DeleteDateTime, [URETICIKODU] = tr.URETICIKODU, [TakimiBozma] = tr.TakimiBozma, [Miktar2] = tr.Miktar2, [Miktar3] = tr.Miktar3, [EKALAN1] = tr.EKALAN1, [EKALAN2] = tr.EKALAN2, [SiparisDT_FID2] = tr.SiparisDT_FID2, [KRS_KONSINYE] = tr.KRS_KONSINYE, [KonsinyeFaturaDT_FID] = tr.KonsinyeFaturaDT_FID, [SECIM] = tr.SECIM, [OncekiAlis] = tr.OncekiAlis, [Kalite] = tr.Kalite, [Miktar4] = tr.TevkifatYuzde, [KdvEderiTL] = tr.Miktar4, [SatirEderiTL] = tr.KdvEderiTL, [TakimUrun] = tr.SatirEderiTL, [EkVergiler] = tr.TakimUrun, [MatrahEkVergi] = tr.EkVergiler, [Depozito] = tr.MatrahEkVergi, [DigerDoviz] = tr.Depozito, [DigerDovizFiyat] = tr.DigerDoviz, [InsertTriggerProcCalisti] = tr.DigerDovizFiyat FROM @Satirlar AS tr INNER JOIN FATURADT ON tr.FaturaDT_ID = FATURADT.FaturaDT_ID WHERE tr.SiraID = @_Id
    
    				DECLARE @StokGirenKonsinyeUpdate DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanKonsinyeUpdate DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenKonsinyeUpdate DECIMAL(18,6) = ISNULL(@StokGirenKonsinyeUpdate + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanKonsinyeUpdate DECIMAL(18,6) = ISNULL(@StokCikanKonsinyeUpdate + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenKonsinyeUpdate, CIKAN = @SonStokCikanKonsinyeUpdate WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				UPDATE TABLODEGKISI SET DE_KULLANICI_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id), DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id)), DEGISMETARIHI = (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @_Id), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = (SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @_Id)
    			END
    
    			IF((SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @_Id)) IS NOT NULL)
    			BEGIN
    				DECLARE @_StokID INT = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @_Id)
    				EXEC [dbo].[SP$AltStokToplamlariniHesapla] @gelenStokKart_ID = @_StokID
    			END
    
    			SET @_Id = @_Id +1
    		END
    	END
    
    	------ Trigger Açılıyor
    	ALTER TABLE FATURADT ENABLE TRIGGER TGR_FaturaDT_After_Insert
    END
    
    
    ````

??? note "Sürüm B — Rest·Altın, Mezb·V3, eTic·Adım  (hash 2d6b6934bc)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaDTIslemleri]
    (
    	@FDT AS __GeraFaturaDT READONLY,
    	@KullaniciID int,
    	@FaturaID int,
    	@IrsaliyeID int
    )
    AS
    BEGIN
    	SET NOCOUNT ON;
    	------ Tablolar
    	DECLARE @Satirlar TABLE
    	(
    		KullaniciID int,
    		SiraID int,
    		FaturaDT_ID   int,
    		FaturaDT_FID   int,
    		Fatura_FID   int,
    		Irsaliye_FID   int,
    		StokKart_FID   int,
    		CariKart_FID   int,
    		SiparisDT_FID   int,
    		FFFaturaDT_FID   int,
    		IndMasHiz_FID   int,
    		FasonDT_FID   int,
    		Depolar_FID   int,
    		Depolar_FID2   int,
    		Seriler_FID   int,
    		TMP_Serino   int,
    		ISLEMTARIHI   datetime,
    		DONEM   varchar (10) ,
    		TURU   varchar (10) ,
    		CARIKODU   varchar (20) ,
    		ACIKLAMA   varchar (100) ,
    		GIRENMIKTAR   decimal (18, 6) ,
    		CIKANMIKTAR   decimal (18, 6) ,
    		MIKTARI   decimal (18, 6) ,
    		REFBIRIMI   varchar (10) ,
    		REFCARP   decimal (18, 6) ,
    		BIRIMI   varchar (10) ,
    		BIRIMFIYAT   decimal (18, 6) ,
    		PARABIRIMI   varchar (5) ,
    		TOPLAM   decimal (18, 6) ,
    		OZELKOD   varchar (20) ,
    		MASRAF   decimal (18, 6) ,
    		IND   decimal (18, 6) ,
    		INDTL   decimal (18, 6) ,
    		KDV   decimal (18, 6) ,
    		KDVTL   decimal (18, 6) ,
    		FATURANO   varchar (20) ,
    		IRSALIYENO   varchar (20) ,
    		DVZBIRIMFIYAT   decimal (18, 6) ,
    		STOKDOVIZEDERI   decimal (18, 6) ,
    		IND2   decimal (18, 6) ,
    		IND3   decimal (18, 6) ,
    		IND4   decimal (18, 6) ,
    		SEVKTARIHI   datetime,
    		BIRIMMALIYET   decimal (18, 6) ,
    		TOPLAMMALIYET   decimal (18, 6) ,
    		IRSALIYETARIHI   datetime,
    		SATICIPRIMORANI   decimal (18, 6) ,
    		SATICIPRIMI   decimal (18, 6) ,
    		KODU   varchar (30) ,
    		KALAN   decimal (18, 6) ,
    		ALTIND   decimal (18, 6) ,
    		DVZBIRIMMALIYETI   decimal (18, 6) ,
    		DVZTOPLAMMALIYET   decimal (18, 6) ,
    		OZELKOD2   varchar (20) ,
    		SATIR   varchar (8) ,
    		OTV   decimal (18, 6) ,
    		OTVTUTARI   decimal (18, 6) ,
    		BARKOD   varchar (30) ,
    		KDVSIZTOPLAM   decimal (18, 6) ,
    		IR_SATIR   varchar (8) ,
    		TEVKIFAT_KDVSI   decimal (18, 6) ,
    		SEVIYE   smallint,
    		KALANTUTAR   decimal (18, 6) ,
    		FFTUTARI   decimal (18, 6) ,
    		BAGLIMASRAF   decimal (18, 6) ,
    		ISLEMTIPI   varchar (25) ,
    		LOKASYON   varchar (20) ,
    		KARSILOKASYON   varchar (20) ,
    		CARIADI   varchar (75) ,
    		EKFIYAT1   decimal (18, 6) ,
    		EKFIYAT2   decimal (18, 6) ,
    		EKACIKLAMA   varchar (60) ,
    		OZELKOD3   varchar (20) ,
    		EKALAN   varchar (25) ,
    		TOTALSTOK   decimal (18, 6) ,
    		SATIRTUTARI   decimal (18, 6) ,
    		SATIRKARI   decimal (18, 6) ,
    		STOKDOVIZI   varchar (10) ,
    		IS_IRSALIYEDEN   bit,
    		ISLEMKODU   varchar (25) ,
    		OzelKod_FID   int,
    		OzelKod2_FID   int,
    		OzelKod3_FID   int,
    		ANABIRIMFIYAT   decimal (18, 6) ,
    		GC_Tipi   smallint,
    		SATIRKARORANI   decimal (18, 6) ,
    		Upt_Flg   smallint,
    		KarDurum   smallint,
    		HazirMiktar   decimal (18, 6) ,
    		DeleteDateTime   datetime,
    		URETICIKODU   varchar (20) ,
    		TakimiBozma   bit,
    		Miktar2   decimal (18, 6) ,
    		Miktar3   decimal (18, 6) ,
    		EKALAN1   varchar (20) ,
    		EKALAN2   varchar (20) ,
    		SiparisDT_FID2   int,
    		KRS_KONSINYE   decimal (18, 6) ,
    		KonsinyeFaturaDT_FID   int,
    		SECIM   bit,
    		OncekiAlis   decimal (18, 6) ,
    		Kalite   decimal (18, 6) ,
    		TevkifatYuzde   decimal (38, 16) ,
    		Miktar4   decimal (18, 6) ,
    		KdvEderiTL   decimal (18, 6) ,
    		SatirEderiTL   decimal (18, 6) ,
    		TakimUrun   bit,
    		EkVergiler   decimal (18, 6) ,
    		MatrahEkVergi   decimal (18, 6) ,
    		Depozito   smallint,
    		DigerDoviz   varchar (5) ,
    		DigerDovizFiyat   decimal (18, 6)
    	);
    
    	------ Trigger Kapatılıyor
    	ALTER TABLE FATURADT DISABLE TRIGGER TGR_FaturaDT_After_Insert
    
    	declare @Irsaliye_UUID varchar(200) = (select IRSALIYE.Irsaliye_UUID from IRSALIYE where IRSALIYE.Irsaliye_ID = @IrsaliyeID)
    	declare @Fatura_UUID varchar(200) = (select FATURA.Fatura_UUID from FATURA where FATURA.Fatura_ID = @FaturaID)
    
    	------ Fatura Kayıt
    	IF(@FaturaID IS NOT NULL AND @IrsaliyeID IS NULL)
    	BEGIN
    		INSERT INTO @Satirlar SELECT @KullaniciID, SiraID,FaturaDT_ID, FaturaDT_FID, ISNULL(Fatura_FID, @FaturaID), ISNULL(Irsaliye_FID,(SELECT Irsaliye_ID FROM IRSALIYE WHERE Fatura_FID = @FaturaID)), StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, ISNULL(DONEM,(SELECT DONEM FROM FATURA WHERE Fatura_ID = @FaturaID)), TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, ISNULL(FATURANO,(SELECT FATURANO FROM FATURA WHERE Fatura_ID = @FaturaID)), ISNULL(IRSALIYENO,(SELECT IRSALIYENO FROM IRSALIYE WHERE Fatura_FID = @FaturaID)), DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, ISNULL(TakimUrun,0), ISNULL(EkVergiler,NULL), MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @FDT
    
    		------ Degiskenler
    		DECLARE @Adet INT = (SELECT COUNT(SiraID) FROM @FDT)
    		DECLARE @Id INT = 0
    		DECLARE @_FATURANO VARCHAR(20)
    		SET @_FATURANO = (SELECT FATURANO FROM FATURA WHERE Fatura_ID = @FaturaID)
    
    		------ Islemler
    		WHILE (@Id < @Adet)
    		BEGIN
    			IF (ISNULL((SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @Id),-1) < 0)
    			BEGIN
    				------ INSERT islemi
    				INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], [InsertTriggerProcCalisti], Fatura_UUID)
    				SELECT FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, @_FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat, @Fatura_UUID FROM @Satirlar WHERE SiraID = @Id
    
    				DECLARE @StokGirenInsert DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanInsert DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenInsert DECIMAL(18,6) = ISNULL(@StokGirenInsert + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanInsert DECIMAL(18,6) = ISNULL(@StokCikanInsert + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenInsert, CIKAN = @SonStokCikanInsert WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @Id), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id), (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id)), SCOPE_IDENTITY())
    				------
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURADT SET [FaturaDT_FID] = tr.FaturaDT_FID, [Fatura_FID] = tr.Fatura_FID, [Irsaliye_FID] = tr.Irsaliye_FID, [StokKart_FID] = tr.StokKart_FID, [CariKart_FID] = tr.CariKart_FID, [SiparisDT_FID] = tr.SiparisDT_FID, [FFFaturaDT_FID] = tr.FFFaturaDT_FID, [IndMasHiz_FID] = tr.IndMasHiz_FID, [FasonDT_FID] = tr.FasonDT_FID, [Depolar_FID] = tr.Depolar_FID, [Depolar_FID2] = tr.Depolar_FID2, [Seriler_FID] = tr.Seriler_FID, [TMP_Serino] = tr.TMP_Serino, [ISLEMTARIHI] = tr.ISLEMTARIHI, [DONEM] = tr.DONEM, [TURU] = tr.TURU, [CARIKODU] = tr.CARIKODU, [ACIKLAMA] = tr.ACIKLAMA, [GIRENMIKTAR] = tr.GIRENMIKTAR, [CIKANMIKTAR] = tr.CIKANMIKTAR, [MIKTARI] = tr.MIKTARI, [REFBIRIMI] = tr.REFBIRIMI, [REFCARP] = tr.REFCARP, [BIRIMI] = tr.BIRIMI, [BIRIMFIYAT] = tr.BIRIMFIYAT, [PARABIRIMI] = tr.PARABIRIMI, [TOPLAM] = tr.TOPLAM, [OZELKOD] = tr.OZELKOD, [MASRAF] = tr.MASRAF, [IND] = tr.IND, [INDTL] = tr.INDTL, [KDV] = tr.KDV, [KDVTL] = tr.KDVTL, [FATURANO] = @_FATURANO, [IRSALIYENO] = tr.IRSALIYENO, [DVZBIRIMFIYAT] = tr.DVZBIRIMFIYAT, [STOKDOVIZEDERI] = tr.STOKDOVIZEDERI, [IND2] = tr.IND2, [IND3] = tr.IND3, [IND4] = tr.IND4, [SEVKTARIHI] = tr.SEVKTARIHI, [BIRIMMALIYET] = tr.BIRIMMALIYET, [TOPLAMMALIYET] = tr.TOPLAMMALIYET, [IRSALIYETARIHI] = tr.IRSALIYETARIHI, [SATICIPRIMORANI] = tr.SATICIPRIMORANI, [SATICIPRIMI] = tr.SATICIPRIMI, [KODU] = tr.KODU, [KALAN] = tr.KALAN, [ALTIND] = tr.ALTIND, [DVZBIRIMMALIYETI] = tr.DVZBIRIMMALIYETI, [DVZTOPLAMMALIYET] = tr.DVZTOPLAMMALIYET, [OZELKOD2] = tr.OZELKOD2, [SATIR] = tr.SATIR, [OTV] = tr.OTV, [OTVTUTARI] = tr.OTVTUTARI, [BARKOD] = tr.BARKOD, [KDVSIZTOPLAM] = tr.KDVSIZTOPLAM, [IR_SATIR] = tr.IR_SATIR, [TEVKIFAT_KDVSI] = tr.TEVKIFAT_KDVSI, [SEVIYE] = tr.SEVIYE, [KALANTUTAR] = tr.KALANTUTAR, [FFTUTARI] = tr.FFTUTARI, [BAGLIMASRAF] = tr.BAGLIMASRAF, [ISLEMTIPI] = tr.ISLEMTIPI, [LOKASYON] = tr.LOKASYON, [KARSILOKASYON] = tr.KARSILOKASYON, [CARIADI] = tr.CARIADI, [EKFIYAT1] = tr.EKFIYAT1, [EKFIYAT2] = tr.EKFIYAT2, [EKACIKLAMA] = tr.EKACIKLAMA, [OZELKOD3] = tr.OZELKOD3, [EKALAN] = tr.EKALAN, [TOTALSTOK] = tr.TOTALSTOK, [SATIRTUTARI] = tr.SATIRTUTARI, [SATIRKARI] = tr.SATIRKARI, [STOKDOVIZI] = tr.STOKDOVIZI, [IS_IRSALIYEDEN] = tr.IS_IRSALIYEDEN, [ISLEMKODU] = tr.ISLEMKODU, [OzelKod_FID] = tr.OzelKod_FID, [OzelKod2_FID] = tr.OzelKod2_FID, [OzelKod3_FID] = tr.OzelKod3_FID, [ANABIRIMFIYAT] = tr.ANABIRIMFIYAT, [GC_Tipi] = tr.GC_Tipi, [SATIRKARORANI] = tr.SATIRKARORANI, [Upt_Flg] = tr.Upt_Flg, [KarDurum] = tr.KarDurum, [HazirMiktar] = tr.HazirMiktar, [DeleteDateTime] = tr.DeleteDateTime, [URETICIKODU] = tr.URETICIKODU, [TakimiBozma] = tr.TakimiBozma, [Miktar2] = tr.Miktar2, [Miktar3] = tr.Miktar3, [EKALAN1] = tr.EKALAN1, [EKALAN2] = tr.EKALAN2, [SiparisDT_FID2] = tr.SiparisDT_FID2, [KRS_KONSINYE] = tr.KRS_KONSINYE, [KonsinyeFaturaDT_FID] = tr.KonsinyeFaturaDT_FID, [SECIM] = tr.SECIM, [OncekiAlis] = tr.OncekiAlis, [Kalite] = tr.Kalite, [Miktar4] = tr.TevkifatYuzde, [KdvEderiTL] = tr.Miktar4, [SatirEderiTL] = tr.KdvEderiTL, [TakimUrun] = tr.SatirEderiTL, [EkVergiler] = tr.TakimUrun, [MatrahEkVergi] = tr.EkVergiler, [Depozito] = tr.MatrahEkVergi, [DigerDoviz] = tr.Depozito, [DigerDovizFiyat] = tr.DigerDoviz, [InsertTriggerProcCalisti] = tr.DigerDovizFiyat FROM @Satirlar AS tr INNER JOIN FATURADT ON tr.FaturaDT_ID = FATURADT.FaturaDT_ID WHERE tr.SiraID = @Id
    
    				DECLARE @StokGirenUpdate DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanUpdate DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenUpdate DECIMAL(18,6) = ISNULL(@StokGirenUpdate + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanUpdate DECIMAL(18,6) = ISNULL(@StokCikanUpdate + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenUpdate, CIKAN = @SonStokCikanUpdate WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				UPDATE TABLODEGKISI SET DE_KULLANICI_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id), DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @Id)), DEGISMETARIHI = (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @Id), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = (SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @Id)
    			END
    
    			IF((SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)) IS NOT NULL)
    			BEGIN
    				DECLARE @StokID INT = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    				EXEC [dbo].[SP$AltStokToplamlariniHesapla] @gelenStokKart_ID = @StokID
    			END
    
    			SET @Id = @Id +1
    		END
    	END
    
    	------- Konsinye Kayıt
    	ELSE IF(@FaturaID IS NULL AND @IrsaliyeID IS NOT NULL)
    	BEGIN
    		INSERT INTO @Satirlar SELECT @KullaniciID, SiraID,FaturaDT_ID, FaturaDT_FID, null, @IrsaliyeID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, ISNULL(DONEM,(SELECT DONEM FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)), TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, ISNULL(IRSALIYENO,(SELECT IRSALIYENO FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)), DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, ISNULL(TakimUrun,0), ISNULL(EkVergiler,NULL), MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat FROM @FDT
    
    		------ Degiskenler
    		DECLARE @_Adet INT = (SELECT COUNT(SiraID) FROM @FDT)
    		DECLARE @_Id INT = 0
    		DECLARE @_IRSALIYENO VARCHAR(20)
    		SET @_IRSALIYENO = (SELECT IRSALIYENO FROM IRSALIYE WHERE Irsaliye_ID = @IrsaliyeID)
    
    		------ Islemler
    		WHILE (@_Id < @_Adet)
    		BEGIN
    			IF (ISNULL((SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @_Id),-1) < 0)
    			BEGIN
    				------ INSERT islemi
    				INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], [InsertTriggerProcCalisti], Irsaliye_UUID)
    				SELECT FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, NULL, @_IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat, @Irsaliye_UUID FROM @Satirlar WHERE SiraID = @_Id
    
    				DECLARE @StokGirenKonsinyeInsert DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanKonsinyeInsert DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenKonsinyeInsert DECIMAL(18,6) = ISNULL(@StokGirenKonsinyeInsert + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanKonsinyeInsert DECIMAL(18,6) = ISNULL(@StokCikanKonsinyeInsert + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenKonsinyeInsert, CIKAN = @SonStokCikanKonsinyeInsert WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @_Id), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id), (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id)), SCOPE_IDENTITY())
    				------
    			END
    			ELSE
    			BEGIN
    				UPDATE FATURADT SET [FaturaDT_FID] = tr.FaturaDT_FID, [Fatura_FID] = tr.Fatura_FID, [Irsaliye_FID] = tr.Irsaliye_FID, [StokKart_FID] = tr.StokKart_FID, [CariKart_FID] = tr.CariKart_FID, [SiparisDT_FID] = tr.SiparisDT_FID, [FFFaturaDT_FID] = tr.FFFaturaDT_FID, [IndMasHiz_FID] = tr.IndMasHiz_FID, [FasonDT_FID] = tr.FasonDT_FID, [Depolar_FID] = tr.Depolar_FID, [Depolar_FID2] = tr.Depolar_FID2, [Seriler_FID] = tr.Seriler_FID, [TMP_Serino] = tr.TMP_Serino, [ISLEMTARIHI] = tr.ISLEMTARIHI, [DONEM] = tr.DONEM, [TURU] = tr.TURU, [CARIKODU] = tr.CARIKODU, [ACIKLAMA] = tr.ACIKLAMA, [GIRENMIKTAR] = tr.GIRENMIKTAR, [CIKANMIKTAR] = tr.CIKANMIKTAR, [MIKTARI] = tr.MIKTARI, [REFBIRIMI] = tr.REFBIRIMI, [REFCARP] = tr.REFCARP, [BIRIMI] = tr.BIRIMI, [BIRIMFIYAT] = tr.BIRIMFIYAT, [PARABIRIMI] = tr.PARABIRIMI, [TOPLAM] = tr.TOPLAM, [OZELKOD] = tr.OZELKOD, [MASRAF] = tr.MASRAF, [IND] = tr.IND, [INDTL] = tr.INDTL, [KDV] = tr.KDV, [KDVTL] = tr.KDVTL, [FATURANO] = @_FATURANO, [IRSALIYENO] = tr.IRSALIYENO, [DVZBIRIMFIYAT] = tr.DVZBIRIMFIYAT, [STOKDOVIZEDERI] = tr.STOKDOVIZEDERI, [IND2] = tr.IND2, [IND3] = tr.IND3, [IND4] = tr.IND4, [SEVKTARIHI] = tr.SEVKTARIHI, [BIRIMMALIYET] = tr.BIRIMMALIYET, [TOPLAMMALIYET] = tr.TOPLAMMALIYET, [IRSALIYETARIHI] = tr.IRSALIYETARIHI, [SATICIPRIMORANI] = tr.SATICIPRIMORANI, [SATICIPRIMI] = tr.SATICIPRIMI, [KODU] = tr.KODU, [KALAN] = tr.KALAN, [ALTIND] = tr.ALTIND, [DVZBIRIMMALIYETI] = tr.DVZBIRIMMALIYETI, [DVZTOPLAMMALIYET] = tr.DVZTOPLAMMALIYET, [OZELKOD2] = tr.OZELKOD2, [SATIR] = tr.SATIR, [OTV] = tr.OTV, [OTVTUTARI] = tr.OTVTUTARI, [BARKOD] = tr.BARKOD, [KDVSIZTOPLAM] = tr.KDVSIZTOPLAM, [IR_SATIR] = tr.IR_SATIR, [TEVKIFAT_KDVSI] = tr.TEVKIFAT_KDVSI, [SEVIYE] = tr.SEVIYE, [KALANTUTAR] = tr.KALANTUTAR, [FFTUTARI] = tr.FFTUTARI, [BAGLIMASRAF] = tr.BAGLIMASRAF, [ISLEMTIPI] = tr.ISLEMTIPI, [LOKASYON] = tr.LOKASYON, [KARSILOKASYON] = tr.KARSILOKASYON, [CARIADI] = tr.CARIADI, [EKFIYAT1] = tr.EKFIYAT1, [EKFIYAT2] = tr.EKFIYAT2, [EKACIKLAMA] = tr.EKACIKLAMA, [OZELKOD3] = tr.OZELKOD3, [EKALAN] = tr.EKALAN, [TOTALSTOK] = tr.TOTALSTOK, [SATIRTUTARI] = tr.SATIRTUTARI, [SATIRKARI] = tr.SATIRKARI, [STOKDOVIZI] = tr.STOKDOVIZI, [IS_IRSALIYEDEN] = tr.IS_IRSALIYEDEN, [ISLEMKODU] = tr.ISLEMKODU, [OzelKod_FID] = tr.OzelKod_FID, [OzelKod2_FID] = tr.OzelKod2_FID, [OzelKod3_FID] = tr.OzelKod3_FID, [ANABIRIMFIYAT] = tr.ANABIRIMFIYAT, [GC_Tipi] = tr.GC_Tipi, [SATIRKARORANI] = tr.SATIRKARORANI, [Upt_Flg] = tr.Upt_Flg, [KarDurum] = tr.KarDurum, [HazirMiktar] = tr.HazirMiktar, [DeleteDateTime] = tr.DeleteDateTime, [URETICIKODU] = tr.URETICIKODU, [TakimiBozma] = tr.TakimiBozma, [Miktar2] = tr.Miktar2, [Miktar3] = tr.Miktar3, [EKALAN1] = tr.EKALAN1, [EKALAN2] = tr.EKALAN2, [SiparisDT_FID2] = tr.SiparisDT_FID2, [KRS_KONSINYE] = tr.KRS_KONSINYE, [KonsinyeFaturaDT_FID] = tr.KonsinyeFaturaDT_FID, [SECIM] = tr.SECIM, [OncekiAlis] = tr.OncekiAlis, [Kalite] = tr.Kalite, [Miktar4] = tr.TevkifatYuzde, [KdvEderiTL] = tr.Miktar4, [SatirEderiTL] = tr.KdvEderiTL, [TakimUrun] = tr.SatirEderiTL, [EkVergiler] = tr.TakimUrun, [MatrahEkVergi] = tr.EkVergiler, [Depozito] = tr.MatrahEkVergi, [DigerDoviz] = tr.Depozito, [DigerDovizFiyat] = tr.DigerDoviz, [InsertTriggerProcCalisti] = tr.DigerDovizFiyat FROM @Satirlar AS tr INNER JOIN FATURADT ON tr.FaturaDT_ID = FATURADT.FaturaDT_ID WHERE tr.SiraID = @_Id
    
    				DECLARE @StokGirenKonsinyeUpdate DECIMAL(18,6) = (SELECT GIREN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @StokCikanKonsinyeUpdate DECIMAL(18,6) = (SELECT CIKAN FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id))
    				DECLARE @SonStokGirenKonsinyeUpdate DECIMAL(18,6) = ISNULL(@StokGirenKonsinyeUpdate + (SELECT ISNULL(GIRENMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    				DECLARE @SonStokCikanKonsinyeUpdate DECIMAL(18,6) = ISNULL(@StokCikanKonsinyeUpdate + (SELECT ISNULL(CIKANMIKTAR,0) FROM @Satirlar WHERE SiraID = @Id),0)
    
    				UPDATE STOKKART SET GIREN = @SonStokGirenKonsinyeUpdate, CIKAN = @SonStokCikanKonsinyeUpdate WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @Id)
    
    				UPDATE TABLODEGKISI SET DE_KULLANICI_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id), DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = (SELECT KullaniciID FROM @Satirlar WHERE SiraID = @_Id)), DEGISMETARIHI = (SELECT ISLEMTARIHI FROM @Satirlar WHERE SiraID = @_Id), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = (SELECT FaturaDT_ID FROM @Satirlar WHERE SiraID = @_Id)
    			END
    
    			IF((SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @_Id)) IS NOT NULL)
    			BEGIN
    				DECLARE @_StokID INT = (SELECT StokKart_FID FROM @Satirlar WHERE SiraID = @_Id)
    				EXEC [dbo].[SP$AltStokToplamlariniHesapla] @gelenStokKart_ID = @_StokID
    			END
    
    			SET @_Id = @_Id +1
    		END
    	END
    
    	------ Trigger Açılıyor
    	ALTER TABLE FATURADT ENABLE TRIGGER TGR_FaturaDT_After_Insert
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaDTIslemleri.md`</small>
