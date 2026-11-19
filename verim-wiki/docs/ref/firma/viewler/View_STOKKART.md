# View_STOKKART

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok kartı listesi ekranı — STOKKART + kategori, grup, özel kod, marka adları, ana barkod ve fiyat.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKKODU` | varchar(30) | ✓ |  |
| 3 | `STOKADI` | varchar(100) | ✓ |  |
| 4 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 5 | `StokGrubu_FID` | int | ✓ |  |
| 6 | `BirimTanim_FID` | int |  |  |
| 7 | `ALISFIYATI` | decimal(18,6) | ✓ |  |
| 8 | `ALISBIRIMI` | varchar(5) | ✓ |  |
| 9 | `SATISFIYATI` | decimal(18,6) | ✓ |  |
| 10 | `SATISBIRIMI` | varchar(5) | ✓ |  |
| 11 | `GIREN` | decimal(18,6) | ✓ |  |
| 12 | `CIKAN` | decimal(18,6) | ✓ |  |
| 13 | `MEVCUT` | decimal(19,6) | ✓ |  |
| 14 | `MINSTOK` | decimal(18,6) | ✓ |  |
| 15 | `MAXSTOK` | decimal(18,6) | ✓ |  |
| 16 | `ORTMALIYET` | decimal(38,22) | ✓ |  |
| 17 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 18 | `SECIM` | bit | ✓ |  |
| 19 | `WebVarsayilanBirim` | varchar(10) | ✓ |  |
| 20 | `AnaSayfaUrunu` | bit | ✓ |  |
| 21 | `URETICIKODU` | varchar(20) | ✓ |  |
| 22 | `OTV` | decimal(18,6) | ✓ |  |
| 23 | `KDV` | decimal(18,6) | ✓ |  |
| 24 | `BIRIMA` | varchar(10) | ✓ |  |
| 25 | `FIFOMALIYETI` | decimal(18,6) | ✓ |  |
| 26 | `MuhBaglantıKodu` | varchar(50) | ✓ |  |
| 27 | `SERINOTAKIP` | bit | ✓ |  |
| 28 | `RETAILSIRA` | smallint | ✓ |  |
| 29 | `TEVKIFAT` | bit | ✓ |  |
| 30 | `SATISINDIRIM` | decimal(18,6) | ✓ |  |
| 31 | `RETAILGRUP` | smallint | ✓ |  |
| 32 | `TeminSuresiGun` | int | ✓ |  |
| 33 | `REZERVMIKAR` | decimal(18,6) | ✓ |  |
| 34 | `Takip` | bit | ✓ |  |
| 35 | `NetMiktar` | decimal(21,6) / decimal(38,12) | ✓ |  |
| 36 | `BEKLENENSIPARIS` | decimal(18,6) | ✓ |  |
| 37 | `NetArtiBeklenen` | decimal(22,6) / decimal(38,12) | ✓ |  |
| 38 | `_Adet` | decimal(18,6) | ✓ |  |
| 39 | `BIRIMTANIMKODU` | varchar(50) | ✓ |  |
| 40 | `BIRIMTANIMADI` | varchar(50) | ✓ |  |
| 41 | `STOKRESIM` | nchar(10) | ✓ |  |
| 42 | `VarsayilanBirim` | varchar(20) | ✓ |  |
| 43 | `DurumKodu` | varchar(25) | ✓ |  |
| 44 | `OemKodu` | varchar(150) | ✓ |  |
| 45 | `SonHareketTarihi` | datetime | ✓ |  |
| 46 | `WebListelemeBirimi` | varchar(10) | ✓ |  |
| 47 | `BarkodBilgisi` | varchar(30) | ✓ |  |
| 48 | `Miktar2Mevcut` | decimal(18,6) | ✓ |  |
| 49 | `Miktar3Mevcut` | decimal(18,6) | ✓ |  |
| 50 | `AlinanKonsinye` | decimal(18,6) | ✓ |  |
| 51 | `VerilenKonsinye` | decimal(18,6) | ✓ |  |
| 52 | `Kalite` | decimal(18,6) | ✓ |  |
| 53 | `DEPOMEVCUDU` | decimal(18,6) | ✓ |  |
| 54 | `STOKTURU` | varchar(30) | ✓ |  |
| 55 | `MobilStok` | bit | ✓ |  |
| 56 | `MARKASI` | varchar(50) | ✓ |  |
| 57 | `Grubu` | varchar(50) | ✓ |  |
| 58 | `OZELKOD1` | varchar(50) | ✓ |  |
| 59 | `OZELKOD2` | varchar(50) | ✓ |  |
| 60 | `OZELKOD3` | varchar(50) | ✓ |  |
| 61 | `OZELKOD4` | varchar(50) | ✓ |  |
| 62 | `OZELKOD5` | varchar(50) | ✓ |  |
| 63 | `KATEGORI` | varchar(35) | ✓ |  |
| 64 | `StokKategori_FID` | int | ✓ |  |
| 65 | `FIYATA` | decimal(18,6) | ✓ |  |
| 66 | `BARKODU` | varchar(50) | ✓ |  |
| 67 | `FIYATB` | decimal(18,6) | ✓ |  |
| 68 | `FIYATC` | decimal(18,6) | ✓ |  |
| 69 | `SonHareketGun` | int | ✓ |  |
| 70 | `miAlternatifiVar` | varchar(1) |  |  |
| 71 | `GununUrunu` | varchar(1) |  |  |
| 72 | `WebteYayinla` | varchar(9) |  |  |
| 73 | `ResimSayisi` | int | ✓ |  |
| 74 | `KampanyaliUrun` | varchar(5) |  |  |
| 75 | `KdvDahilAlisFiyati` | decimal(38,12) | ✓ |  |
| 76 | `UstKategori` | varchar(35) | ✓ |  |
| 77 | `MinSatisFiyati` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariGrubu_FID, CariKart_FID, FiyatGrubu_FID, StokKart_FID`
- [HESAPSABLONU](../tablolar/HESAPSABLONU.md) — kolonlar: `HesapSablonu_ID, Kodu, Turu`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, ALISBIRIMI, ALISFIYATI, AlinanKonsinye, AnaSayfaUrunu, BEKLENENSIPARIS, BIRIMA, BIRIMTANIMADI, BIRIMTANIMKODU, BarkodBilgisi, BirimTanim_FID, CIKAN, DOVIZTURU, DurumKodu, FIFOMALIYETI, GIREN, GununUrunu, HesapSablonu_FID, IslemKodu, KDV, Kalite, KampanyaliUrun, MAXSTOK, MEVCUT, MINSTOK, Markasi_FID, Miktar2Mevcut, Miktar3Mevcut, MinSatisFiyati, MobilStok, NetMiktar, ORTMALIYET, OTV, OemKodu, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, RETAILGRUP` …
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_FID, StokKategori_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7e5f1f479e)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_STOKKART]
    AS
    Select 	StokKart_ID, STOKKODU, STOKADI, STOKKART.ACIKLAMA, STOKKART.StokGrubu_FID,STOKKART.BirimTanim_FID,ALISFIYATI, ALISBIRIMI, SATISFIYATI, SATISBIRIMI, GIREN, CIKAN, MEVCUT, MINSTOK, MAXSTOK,
            ORTMALIYET, DOVIZTURU, STOKKART.SECIM, WebVarsayilanBirim, AnaSayfaUrunu, URETICIKODU, OTV, KDV, BIRIMA, FIFOMALIYETI, MHS.Kodu as 'MuhBaglantıKodu',
            SERINOTAKIP, RETAILSIRA, TEVKIFAT, SATISINDIRIM, RETAILGRUP, TeminSuresiGun, REZERVMIKAR, Takip, NetMiktar,BEKLENENSIPARIS, Coalesce(NetMiktar,0) + Coalesce(BEKLENENSIPARIS,0)NetArtiBeklenen,
            _Adet, BIRIMTANIMKODU, BIRIMTANIMADI, STOKRESIM, VarsayilanBirim, DurumKodu, OemKodu, SonHareketTarihi,  WebListelemeBirimi,
            BarkodBilgisi, Miktar2Mevcut, Miktar3Mevcut, AlinanKonsinye, VerilenKonsinye, Kalite, SECDEPOMEVCUT as DEPOMEVCUDU,
    		ISLEMADI.Aciklama as STOKTURU,STOKKART.MobilStok, Marka.OZELKOD As MARKASI,Grup.OZELKOD As Grubu, Ozel1.OZELKOD As OZELKOD1, Ozel2.OZELKOD As OZELKOD2,
    		Ozel3.OZELKOD As OZELKOD3, Ozel4.OZELKOD As OZELKOD4, Ozel5.OZELKOD As OZELKOD5, Kategori.KategoriAdi As KATEGORI,
    		STOKKART.StokKategori_FID, Fiyatlar.BirimFiyati As FIYATA,(Select Top(1) BARKODU From BARKOD Where StokKart_FID = StokKart_ID)as BARKODU,
    		Fiyatlar2.BirimFiyati As FIYATB,Fiyatlar3.BirimFiyati As FIYATC,DATEDIFF(day,SonHareketTarihi,GETDATE())SonHareketGun,
    		CASE WHEN STOKKART.miAlternatifiVar = 1 THEN '+' ELSE '-' END AS miAlternatifiVar,
            CASE WHEN STOKKART.GununUrunu = 1 THEN '+' ELSE '-' END AS GununUrunu,
            CASE WHEN STOKKART.WebteYayinla = 1 THEN 'Web Aktif' ELSE 'Web Pasif' END AS WebteYayinla,
            CASE WHEN STOKKART.ResimSayisi = 0 THEN NULL ELSE STOKKART.ResimSayisi END AS ResimSayisi,
    		CASE WHEN STOKKART.KampanyaliUrun = 1 THEN 'Aktif' ELSE 'Pasif' END AS KampanyaliUrun,
    		CASE WHEN STOKKART.KDV>0 THEN STOKKART.ALISFIYATI*(1+(STOKKART.KDV/100)) ELSE STOKKART.ALISFIYATI END AS KdvDahilAlisFiyati,
    		(SELECT KategoriAdi
             FROM dbo.STOKKATEGORI
             WHERE (StokKategori_ID IN (SELECT StokKategori_FID FROM dbo.STOKKATEGORI AS STOKKATEGORI_2
             WHERE (StokKategori_ID = dbo.STOKKART.StokKategori_FID)))) AS UstKategori,STOKKART.MinSatisFiyati
    From STOKKART
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEMADI
    ON ISLEMADI.ReferansAdi = dbo.STOKKART.IslemKodu
    LEFT JOIN OZELLIST Marka
    ON Marka.OzelList_ID = Markasi_FID
    LEFT JOIN OZELLIST Grup
    ON Grup.OzelList_ID = StokGrubu_FID
    LEFT JOIN OZELLIST Ozel1
    ON Ozel1.OzelList_ID = OzelKod1_FID
    LEFT JOIN OZELLIST Ozel2
    ON Ozel2.OzelList_ID = OzelKod2_FID
    LEFT JOIN OZELLIST Ozel3
    ON Ozel3.OzelList_ID = OzelKod3_FID
    LEFT JOIN OZELLIST Ozel4
    ON Ozel4.OzelList_ID = OzelKod4_FID
    LEFT JOIN OZELLIST Ozel5
    ON Ozel5.OzelList_ID = OzelKod5_FID
    LEFT JOIN STOKKATEGORI Kategori
    ON StokKategori_ID = dbo.STOKKART.StokKategori_FID
    LEFT JOIN HESAPSABLONU MHS
    ON HesapSablonu_ID = HesapSablonu_FID and MHS.Turu = 'Stok'
    LEFT JOIN FIYAT Fiyatlar ON (Fiyatlar.Stokkart_FID=STOKKART.StokKart_ID and
    Fiyatlar.Birimi=STOKKART.VarsayilanBirim and Fiyatlar.FiyatGrubu_FID=1 and Fiyatlar.CariKart_FID is null
    and Fiyatlar.CariGrubu_FID is null and Fiyatlar.BirimFiyati > 0)
    LEFT JOIN FIYAT Fiyatlar2 ON (Fiyatlar2.Stokkart_FID=STOKKART.StokKart_ID and
    Fiyatlar2.Birimi=STOKKART.VarsayilanBirim and Fiyatlar2.FiyatGrubu_FID=2 and Fiyatlar2.CariKart_FID is null
    and Fiyatlar2.CariGrubu_FID is null and Fiyatlar2.BirimFiyati > 0)
    LEFT JOIN FIYAT Fiyatlar3 ON (Fiyatlar3.Stokkart_FID=STOKKART.StokKart_ID and
    Fiyatlar3.Birimi=STOKKART.VarsayilanBirim and Fiyatlar3.FiyatGrubu_FID=3 and Fiyatlar3.CariKart_FID is null
    and Fiyatlar3.CariGrubu_FID is null and Fiyatlar3.BirimFiyati > 0)
    
    
    
    
    
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKKART.md`</small>
