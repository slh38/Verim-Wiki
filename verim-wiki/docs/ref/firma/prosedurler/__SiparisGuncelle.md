# __SiparisGuncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> SIPARIS başlığını parametrelerle güncelleyen ince sarmalayıcı.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_ID` | int |  |
| 2 | `@SevkAdres_FID` | int |  |
| 3 | `@FaturaAdres_FID` | int |  |
| 4 | `@ACIKLAMA` | varchar(200) |  |
| 5 | `@ACIKLAMA2` | varchar(200) |  |
| 6 | `@ACIKLAMA3` | varchar(200) |  |
| 7 | `@Plasiyer_FID` | int |  |
| 8 | `@CariKart_FID` | int |  |
| 9 | `@SIPARISNO` | varchar(30) |  |
| 10 | `@ISLEMTIPI` | varchar(30) |  |
| 11 | `@TARIH` | datetime |  |
| 12 | `@DONEM` | varchar(30) |  |
| 13 | `@HESAPKODU` | varchar(200) |  |
| 14 | `@BELGENO` | varchar(30) |  |
| 15 | `@KDV` | decimal(18,6) |  |
| 16 | `@MASRAF` | decimal(18,6) |  |
| 17 | `@INDIRIM` | decimal(18,6) |  |
| 18 | `@ARATOPLAM` | decimal(18,6) |  |
| 19 | `@TOPLAM` | decimal(18,6) |  |
| 20 | `@NETBORC` | decimal(18,6) |  |
| 21 | `@Borc` | decimal(18,6) |  |
| 22 | `@DOVIZBORC` | decimal(18,6) |  |
| 23 | `@TLBORC` | decimal(18,6) |  |
| 24 | `@NETALACAK` | decimal(18,6) |  |
| 25 | `@Alacak` | decimal(18,6) |  |
| 26 | `@DOVIZALACAK` | decimal(18,6) |  |
| 27 | `@TLALACAK` | decimal(18,6) |  |
| 28 | `@PARABIRIMI` | varchar(10) |  |
| 29 | `@ISLEMKURU` | decimal(18,6) |  |
| 30 | `@CARIKURU` | decimal(18,6) |  |
| 31 | `@CARIDOVIZI` | varchar(10) |  |
| 32 | `@VADESI` | datetime |  |
| 33 | `@SAAT` | time |  |
| 34 | `@HESAPADI` | varchar(75) |  |
| 35 | `@ISLEMKODU` | varchar(30) |  |
| 36 | `@DONEMNO` | varchar(30) |  |
| 37 | `@KdvDurumKodu` | varchar(30) |  |
| 38 | `@OzelKod_FID` | int |  |
| 39 | `@TeslimGun` | int |  |
| 40 | `@TESLIMTARIHI` | datetime |  |
| 41 | `@ToplamMiktar` | decimal(18,6) |  |
| 42 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 43 | `@Sube_FID` | int |  |
| 44 | `@GC_Tipi` | int |  |
| 45 | `@Upt_Flg` | smallint |  |
| 46 | `@Durumu` | varchar(30) |  |
| 47 | `@DurumKodu` | varchar(30) |  |
| 48 | `@DipIsktOrani` | decimal(18,6) |  |
| 49 | `@URTGRUBU` | varchar(20) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, DipIsktOrani, FaturaAdres_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SIPARISNO, SevkAdres_FID, Sube_FID, TARIH, TESLIMTARIHI, TLALACAK` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash cf0f88b781)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisGuncelle]
    		@Siparis_ID int,
    		@SevkAdres_FID int,
    		@FaturaAdres_FID int,
    		@ACIKLAMA varchar(200),
    		@ACIKLAMA2 varchar(200),
    		@ACIKLAMA3 varchar(200),
    		@Plasiyer_FID int,
    		@CariKart_FID int,
    		@SIPARISNO varchar(30),
    		@ISLEMTIPI varchar(30),
    		@TARIH datetime,
    		@DONEM varchar(30),
    		@HESAPKODU varchar(200),
    		@BELGENO varchar(30),
    		@KDV decimal(18,6),
    		@MASRAF decimal(18,6),
    		@INDIRIM decimal(18,6),
    		@ARATOPLAM decimal(18,6),
    		@TOPLAM decimal(18,6),
    		@NETBORC decimal(18,6),
    		@Borc decimal(18,6),
    		@DOVIZBORC decimal(18,6),
    		@TLBORC decimal(18,6),
    		@NETALACAK decimal(18,6),
    		@Alacak decimal(18,6),
    		@DOVIZALACAK decimal(18,6),
    		@TLALACAK decimal(18,6),
    		@PARABIRIMI varchar(10),
    		@ISLEMKURU decimal(18,6),
    		@CARIKURU decimal(18,6),
    		@CARIDOVIZI varchar(10),
    		@VADESI datetime,
    		@SAAT time,
    		@HESAPADI varchar(75),
    		@ISLEMKODU varchar(30),
    		@DONEMNO varchar(30),
    		@KdvDurumKodu varchar(30),
    		@OzelKod_FID int,
    		@TeslimGun int,
    		@TESLIMTARIHI datetime,
    		@ToplamMiktar decimal(18,6),
    		@ToplamReferansMiktar decimal(18,6),
    		@Sube_FID int,
    		@GC_Tipi int,
    		@Upt_Flg smallint,
    		@Durumu varchar(30),
    		@DurumKodu varchar(30),
    		@DipIsktOrani decimal(18,6),
    		@URTGRUBU varchar(20)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	update SIPARIS with (readpast) set
    		SevkAdres_FID = @SevkAdres_FID ,
    		FaturaAdres_FID = @FaturaAdres_FID,
    		ACIKLAMA = @ACIKLAMA ,
    		ACIKLAMA2 = @ACIKLAMA2 ,
    		ACIKLAMA3 = @ACIKLAMA3 ,
    		Plasiyer_FID = @Plasiyer_FID ,
    		CariKart_FID = @CariKart_FID ,
    		SIPARISNO = @SIPARISNO ,
    		ISLEMTIPI = @ISLEMTIPI ,
    		TARIH = @TARIH ,
    		DONEM = @DONEM ,
    		HESAPKODU = @HESAPKODU ,
    		BELGENO = @BELGENO ,
    		KDV = @KDV ,
    		MASRAF = @MASRAF ,
    		INDIRIM = @INDIRIM ,
    		ARATOPLAM = @ARATOPLAM ,
    		TOPLAM = @TOPLAM ,
    		NETBORC = @NETBORC ,
    		Borc = @Borc ,
    		DOVIZBORC = @DOVIZBORC ,
    		TLBORC = @TLBORC ,
    		GC_Tipi = @GC_Tipi ,
    		NETALACAK = @NETALACAK ,
    		Alacak = @Alacak ,
    		DOVIZALACAK = @DOVIZALACAK ,
    		TLALACAK = @TLALACAK ,
    		PARABIRIMI = @PARABIRIMI ,
    		ISLEMKURU = @ISLEMKURU ,
    		CARIKURU = @CARIKURU ,
    		CARIDOVIZI = @CARIDOVIZI ,
    		VADESI = @VADESI ,
    		SAAT = @SAAT ,
    		HESAPADI = @HESAPADI ,
    		ISLEMKODU = @ISLEMKODU ,
    		DONEMNO = @DONEMNO ,
    		KdvDurumKodu = @KdvDurumKodu ,
    		OzelKod_FID = @OzelKod_FID ,
    		TeslimGun = @TeslimGun ,
    		TESLIMTARIHI = @TESLIMTARIHI ,
    		ToplamMiktar = @ToplamMiktar ,
    		ToplamReferansMiktar = @ToplamReferansMiktar ,
    		Sube_FID = @Sube_FID ,
    		Upt_Flg = @Upt_Flg,
    		Durumu = @Durumu,
    		DurumKodu = @DurumKodu,
    		DipIsktOrani = @DipIsktOrani,
    		URTGRUBU = @URTGRUBU
    		where Siparis_ID = @Siparis_ID
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisGuncelle.md`</small>
