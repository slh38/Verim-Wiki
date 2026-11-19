# __KasadanBankaya

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kasadan bankaya yatırma / bankadan kasaya çekme: yalnız KASAISLEM yazar (KS_BankayaYatan / KS_BankadanCekilen); banka tarafını KASAISLEM trigger'ı açar. TABLODEGKISI'ne kullanıcı kaydı.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KasaId` | int |  |
| 2 | `@BankaId` | int |  |
| 3 | `@Tutar` | decimal(18,6) |  |
| 4 | `@KasadanBankaya` | bit |  |
| 5 | `@PlasiyerId` | int |  |
| 6 | `@OzelKodId` | int |  |
| 7 | `@Aciklama` | varchar(100) |  |
| 8 | `@SeriNo` | varchar(20) |  |
| 9 | `@DonemNo` | varchar(10) |  |
| 10 | `@Rota` | varchar(30) |  |
| 11 | `@Tarih` | datetime |  |
| 12 | `@Saat` | time |  |
| 13 | `@KullaniciID` | int |  |
| 14 | `@Sube_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, BankaKart_FID, CARIDOVIZI, DONEMNO, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMTIPI, IslemKodu, KasaFisi_FID, KasaKart_FID, OzelKod_FID, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ACIKLAMA, ADRESI, ALACAK, BAKIYE, BANKA, BORC, BankaKart_ID, CALISMASEKLI, DurumKodu, FAX, HESAPADI, HESAPNO, HESAPTURU, HesapSablonu_FID, IBANNO, ILGILI, IslemKodu, KrediLimiti, KullanilabilirBakiye, MailOrderHesap_FID, OZELKOD, OzelKod_FID, PARABIRIMI, POSAKTARIM, POSORANI, POSTAHSIL, POSVAR, SUBESI, SanalPosHesap_FID, TELEFON, VadeTarihi, miPAYUBankasi`
- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `ACIKLAMA, BAKIYE, CIKAN, DurumKodu, GIREN, HesapPlani_FID, IslemKodu, KASAADI, KASAKODU, KasaKart_ID, MUHASEBEKODU, OzelKod_FID, PARABIRIMI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6d7e82e6a3)"

    ````sql
    CREATE PROCEDURE [dbo].[__KasadanBankaya]
    	@KasaId INT,
    	@BankaId INT,
    	@Tutar DECIMAL(18,6),
    	@KasadanBankaya bit,
    	@PlasiyerId INT,
    	@OzelKodId INT,
    	@Aciklama VARCHAR(100),
    	@SeriNo VARCHAR(20),
    	@DonemNo VARCHAR(10),
    	@Rota VARCHAR(30),
    	@Tarih DATETIME,
    	@Saat TIME,
    	@KullaniciID INT,
    	@Sube_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @KasaIslemId INT, @BankaIslemId INT
    
    	DECLARE @KasaKart AS __GeraKasaKart
    	DECLARE @BankaKart AS __GeraBankaKart
    
    	INSERT INTO @KasaKart (KasaKart_ID, KASAKODU, KASAADI, PARABIRIMI, ACIKLAMA, GIREN, CIKAN, IslemKodu, OzelKod_FID, BAKIYE, MUHASEBEKODU, HesapPlani_FID, DurumKodu) SELECT KasaKart_ID, KASAKODU, KASAADI, PARABIRIMI, ACIKLAMA, GIREN, CIKAN, IslemKodu, OzelKod_FID, BAKIYE, MUHASEBEKODU, HesapPlani_FID, DurumKodu FROM KASAKART WITH(NOLOCK) WHERE KasaKart_ID = @KasaId
    	INSERT INTO @BankaKart (BankaKart_ID, HESAPNO, BANKA, HESAPADI, PARABIRIMI, ACIKLAMA, SUBESI, ILGILI, TELEFON, ADRESI, POSORANI, POSVAR, POSAKTARIM, IBANNO, POSTAHSIL, CALISMASEKLI, HESAPTURU, FAX, OZELKOD, IslemKodu, OzelKod_FID, ALACAK, BORC, HesapSablonu_FID, DurumKodu, BAKIYE, MailOrderHesap_FID, SanalPosHesap_FID, miPAYUBankasi, KrediLimiti, VadeTarihi, KullanilabilirBakiye) SELECT BankaKart_ID, HESAPNO, BANKA, HESAPADI, PARABIRIMI, ACIKLAMA, SUBESI, ILGILI, TELEFON, ADRESI, POSORANI, POSVAR, POSAKTARIM, IBANNO, POSTAHSIL, CALISMASEKLI, HESAPTURU, FAX, OZELKOD, IslemKodu, OzelKod_FID, ALACAK, BORC, HesapSablonu_FID, DurumKodu, BAKIYE, MailOrderHesap_FID, SanalPosHesap_FID, miPAYUBankasi, KrediLimiti, VadeTarihi, KullanilabilirBakiye FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @BankaId
    
    	IF(@KasadanBankaya = 1)
    	BEGIN
    		------ KASADAN DUS
    		INSERT INTO [dbo].[KASAISLEM] (KasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, ALACAK, BankaKart_FID, Plasiyer_FID, SAAT, ACIKLAMA, TLALACAK, DOVIZALACAK, PARABIRIMI, CARIDOVIZI, SERINO, IslemKodu, DONEMNO, OzelKod_FID, Rota, Upt_Flg, KasaFisi_FID, Sube_FID)
    		VALUES (@KasaId, (SELECT HESAPNO FROM @BankaKart), (SELECT HESAPADI FROM @BankaKart), @Tarih, 'Bankaya Yatan', @Tutar, @BankaId, @PlasiyerId, @Saat, @Aciklama, @Tutar, @Tutar,  (SELECT PARABIRIMI FROM @KasaKart), (SELECT PARABIRIMI FROM @BankaKart), @SeriNo, 'KS_BankayaYatan', @DonemNo, @OzelKodId, @Rota, 1, 0, @Sube_FID)
    
    		SET @KasaIslemId = (SELECT SCOPE_IDENTITY())
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('KASAISLEM', Convert(date, getdate()), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @KasaIslemId)
    	END
    	ELSE
    	BEGIN
    		------ KASAYA EKLE
    		INSERT INTO [dbo].[KASAISLEM] (KasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, Plasiyer_FID, SAAT, OzelKod_FID, ACIKLAMA, BankaKart_FID, TLBORC, DOVIZBORC, PARABIRIMI, SERINO, IslemKodu, DONEMNO, Rota, Upt_Flg, CARIDOVIZI, KasaFisi_FID, Sube_FID)
    		VALUES (@KasaId,
    		(SELECT HESAPNO FROM @BankaKart),
    		(SELECT HESAPADI FROM @BankaKart), @Tarih, 'Bankadan Çekilen', @Tutar, @PlasiyerId, @Saat, @OzelKodId, @Aciklama, @BankaId, @Tutar, @Tutar,
    		(SELECT PARABIRIMI FROM @KasaKart), @SeriNo, 'KS_BankadanCekilen', @DonemNo, @Rota, 1, (SELECT PARABIRIMI FROM @BankaKart), 0, @Sube_FID)
    
    		SET @KasaIslemId = (SELECT SCOPE_IDENTITY())
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('KASAISLEM', Convert(date, getdate()), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @KasaIslemId)
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KasadanBankaya.md`</small>
