# __SiparisInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> SIPARIS başlığını parametrelerle ekleyen ince sarmalayıcı (masaüstü/GeraPOS).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SevkAdres_FID` | int |  |
| 2 | `@FaturaAdres_FID` | int |  |
| 3 | `@ACIKLAMA` | varchar(200) |  |
| 4 | `@ACIKLAMA2` | varchar(200) |  |
| 5 | `@ACIKLAMA3` | varchar(200) |  |
| 6 | `@Plasiyer_FID` | int |  |
| 7 | `@CariKart_FID` | int |  |
| 8 | `@SIPARISNO` | varchar(30) |  |
| 9 | `@ISLEMTIPI` | varchar(30) |  |
| 10 | `@TARIH` | datetime |  |
| 11 | `@DONEM` | varchar(30) |  |
| 12 | `@HESAPKODU` | varchar(200) |  |
| 13 | `@BELGENO` | varchar(30) |  |
| 14 | `@KDV` | decimal(18,6) |  |
| 15 | `@MASRAF` | decimal(18,6) |  |
| 16 | `@INDIRIM` | decimal(18,6) |  |
| 17 | `@ARATOPLAM` | decimal(18,6) |  |
| 18 | `@TOPLAM` | decimal(18,6) |  |
| 19 | `@NETBORC` | decimal(18,6) |  |
| 20 | `@Borc` | decimal(18,6) |  |
| 21 | `@DOVIZBORC` | decimal(18,6) |  |
| 22 | `@TLBORC` | decimal(18,6) |  |
| 23 | `@NETALACAK` | decimal(18,6) |  |
| 24 | `@Alacak` | decimal(18,6) |  |
| 25 | `@DOVIZALACAK` | decimal(18,6) |  |
| 26 | `@TLALACAK` | decimal(18,6) |  |
| 27 | `@PARABIRIMI` | varchar(10) |  |
| 28 | `@ISLEMKURU` | decimal(18,6) |  |
| 29 | `@CARIKURU` | decimal(18,6) |  |
| 30 | `@CARIDOVIZI` | varchar(10) |  |
| 31 | `@VADESI` | datetime |  |
| 32 | `@SAAT` | time |  |
| 33 | `@HESAPADI` | varchar(75) |  |
| 34 | `@ISLEMKODU` | varchar(30) |  |
| 35 | `@DONEMNO` | varchar(30) |  |
| 36 | `@KdvDurumKodu` | varchar(30) |  |
| 37 | `@OzelKod_FID` | int |  |
| 38 | `@TeslimGun` | int |  |
| 39 | `@TESLIMTARIHI` | datetime |  |
| 40 | `@ToplamMiktar` | decimal(18,6) |  |
| 41 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 42 | `@Sube_FID` | int |  |
| 43 | `@GC_Tipi` | int |  |
| 44 | `@Upt_Flg` | smallint |  |
| 45 | `@Durumu` | varchar(30) |  |
| 46 | `@DurumKodu` | varchar(30) |  |
| 47 | `@DipIsktOrani` | decimal(18,6) |  |
| 48 | `@URTGRUBU` | varchar(20) |  |
| 49 | `@UUID` | varchar(100) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, DipIsktOrani, FaturaAdres_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SIPARISNO, SevkAdres_FID, Siparis_UUID, Sube_FID, TARIH, TESLIMTARIHI` …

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ebb3570544)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisInsert]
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
    		@URTGRUBU varchar(20),
    		@UUID varchar(100)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	insert into SIPARIS (
    		SevkAdres_FID,
    		FaturaAdres_FID,
    		ACIKLAMA,
    		ACIKLAMA2,
    		ACIKLAMA3,
    		Plasiyer_FID,
    		CariKart_FID,
    		SIPARISNO,
    		ISLEMTIPI,
    		TARIH,
    		DONEM,
    		HESAPKODU,
    		BELGENO,
    		KDV,
    		MASRAF,
    		INDIRIM,
    		ARATOPLAM,
    		TOPLAM,
    		NETBORC,
    		Borc,
    		DOVIZBORC,
    		TLBORC,
    		GC_Tipi,
    		NETALACAK,
    		Alacak,
    		DOVIZALACAK,
    		TLALACAK,
    		PARABIRIMI,
    		ISLEMKURU,
    		CARIKURU,
    		CARIDOVIZI,
    		VADESI,
    		SAAT,
    		HESAPADI,
    		ISLEMKODU,
    		DONEMNO,
    		KdvDurumKodu,
    		OzelKod_FID,
    		TeslimGun,
    		TESLIMTARIHI,
    		ToplamMiktar,
    		ToplamReferansMiktar,
    		Sube_FID,
    		Upt_Flg,
    		Durumu,
    		DurumKodu,
    		DipIsktOrani,
    		URTGRUBU,
    		Siparis_UUID)
    	values(
    		@SevkAdres_FID,
    		@FaturaAdres_FID,
    		@ACIKLAMA,
    		@ACIKLAMA2,
    		@ACIKLAMA3,
    		@Plasiyer_FID,
    		@CariKart_FID,
    		@SIPARISNO,
    		@ISLEMTIPI,
    		@TARIH,
    		@DONEM,
    		@HESAPKODU,
    		@BELGENO,
    		@KDV,
    		@MASRAF,
    		@INDIRIM,
    		@ARATOPLAM,
    		@TOPLAM,
    		@NETBORC,
    		@Borc,
    		@DOVIZBORC,
    		@TLBORC,
    		@GC_Tipi,
    		@NETALACAK,
    		@Alacak,
    		@DOVIZALACAK,
    		@TLALACAK,
    		@PARABIRIMI,
    		@ISLEMKURU,
    		@CARIKURU,
    		@CARIDOVIZI,
    		@VADESI,
    		@SAAT,
    		@HESAPADI,
    		@ISLEMKODU,
    		@DONEMNO,
    		@KdvDurumKodu,
    		@OzelKod_FID,
    		@TeslimGun,
    		@TESLIMTARIHI,
    		@ToplamMiktar,
    		@ToplamReferansMiktar,
    		@Sube_FID,
    		@Upt_Flg,
    		@Durumu,
    		@DurumKodu,
    		@DipIsktOrani,
    		@URTGRUBU,
    		@UUID)
    		select SCOPE_IDENTITY() as Siparis_ID;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisInsert.md`</small>
