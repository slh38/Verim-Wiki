# View_CARIKART

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari listesi ekranı view'ı — CARIKART + fiyat grubu, özel kodlar, plasiyer, hesap planı ve cari türü açıklaması.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CariKart_ID` 🔑 identity | int |  |  |
| 2 | `HESAPKODU` | varchar(20) | ✓ |  |
| 3 | `HESAPADI` | varchar(75) | ✓ |  |
| 3 | `FTRUNVANI` | varchar(75) | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `ILGILIA` | varchar(50) | ✓ |  |
| 6 | `IL` | varchar(20) | ✓ |  |
| 7 | `ILCE` | varchar(20) | ✓ |  |
| 8 | `VDAIRESI` | varchar(50) | ✓ |  |
| 9 | `VNO` | varchar(20) | ✓ |  |
| 10 | `TELEFON_1` | varchar(20) | ✓ |  |
| 11 | `TELEFON_2` | varchar(20) | ✓ |  |
| 12 | `VADEGUNU` | smallint | ✓ |  |
| 13 | `MAIL` | varchar(50) | ✓ |  |
| 14 | `WebPass` | varchar(65) | ✓ |  |
| 15 | `WebCarisi` | bit | ✓ |  |
| 16 | `BORC` | decimal(18,6) | ✓ |  |
| 17 | `ALACAK` | decimal(18,6) | ✓ |  |
| 18 | `SONISLEMTRH` | datetime | ✓ |  |
| 19 | `KREDIBORC` | decimal(18,6) | ✓ |  |
| 20 | `KREDIALACAK` | decimal(18,6) | ✓ |  |
| 21 | `RISKLIMITI` | decimal(18,6) | ✓ |  |
| 22 | `CEP` | varchar(20) | ✓ |  |
| 23 | `SECIM` | bit | ✓ |  |
| 24 | `TLBORC` | decimal(18,6) | ✓ |  |
| 25 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 26 | `DurumKodu` | varchar(25) | ✓ |  |
| 27 | `EArsivMail` | varchar(150) | ✓ |  |
| 28 | `EFaturaPK` | varchar(150) | ✓ |  |
| 29 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 30 | `TLBAKIYEBORC` | decimal(19,6) | ✓ |  |
| 31 | `TLBAKIYEALACAK` | decimal(19,6) | ✓ |  |
| 32 | `DURUMU` | varchar(10) | ✓ |  |
| 33 | `CEP2` | varchar(20) | ✓ |  |
| 34 | `Aktif` | bit | ✓ |  |
| 35 | `IslemKodu` | varchar(25) | ✓ |  |
| 36 | `CariGrubu_FID` | int | ✓ |  |
| 37 | `KREDIBAKIYEBORC` | decimal(19,6) | ✓ |  |
| 38 | `BAKIYEBORC` | decimal(19,6) | ✓ |  |
| 39 | `BAKIYEALACAK` | decimal(19,6) | ✓ |  |
| 40 | `KREDIBAKIYEALACAK` | decimal(19,6) | ✓ |  |
| 41 | `FiyatGrubu_FID` | int | ✓ |  |
| 42 | `GorusmeTarihi` | datetime | ✓ |  |
| 43 | `SONISLEMGUNU` | int | ✓ |  |
| 44 | `VadeUygula` | bit | ✓ |  |
| 45 | `MobilOnay` | varchar(120) | ✓ |  |
| 46 | `MUHASEBEKODU` | varchar(25) | ✓ |  |
| 47 | `Aktarim` | varchar(1) |  |  |
| 48 | `VRSFIYAT` | varchar(20) | ✓ |  |
| 49 | `SATICIADI` | varchar(30) | ✓ |  |
| 50 | `CARITURU` | varchar(30) | ✓ |  |
| 51 | `OZELKOD1` | varchar(50) | ✓ |  |
| 52 | `OZELKOD2` | varchar(50) | ✓ |  |
| 53 | `OZELKOD3` | varchar(50) | ✓ |  |
| 54 | `GRUBU` | varchar(50) | ✓ |  |
| 55 | `MuhKodu` | varchar(30) | ✓ |  |
| 56 | `Adres` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ADRES, ALACAK, Aktarim, Aktif, BAKIYEALACAK, BAKIYEBORC, BORC, CARIDOVIZI, CEP, CEP2, CariGrubu_FID, CariKart_ID, DURUMU, DurumKodu, EArsivMail, EFaturaPK, FTRUNVANI, FiyatGrubu_FID, GorusmeTarihi, HESAPADI, HESAPKODU, HesapPlani_FID, IL, ILCE, ILGILIA, IslemKodu, KREDIALACAK, KREDIBAKIYEALACAK, KREDIBAKIYEBORC, KREDIBORC, MAIL, MUHASEBEKODU, MobilOnay, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, Plasiyer_FID, RISKLIMITI, SECIM, SONISLEMTRH` …
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`
- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `HESAPKODU, HesapPlani_ID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | B | 2026-10-17 12:38:32 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8bb1813739)"

    ````sql
    
    
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_CARIKART]
    AS
    
    SELECT	CariKart_ID, HESAPKODU, HESAPADI, Plasiyer_FID, ILGILIA, IL, ILCE, VDAIRESI, VNO, TELEFON_1, TELEFON_2, VADEGUNU, MAIL, WebPass, WebCarisi,
    		BORC, ALACAK, SONISLEMTRH, KREDIBORC, KREDIALACAK, RISKLIMITI, CEP, SECIM, TLBORC, TLALACAK, DurumKodu, EArsivMail, EFaturaPK,CARIDOVIZI,
            TLBAKIYEBORC, TLBAKIYEALACAK, DURUMU, CEP2, Aktif, IslemKodu, CariGrubu_FID, KREDIBAKIYEBORC, BAKIYEBORC, BAKIYEALACAK, KREDIBAKIYEALACAK,
            FiyatGrubu_FID, GorusmeTarihi, DATEDIFF(dd, SONISLEMTRH, GETDATE()) AS SONISLEMGUNU, VadeUygula, MobilOnay,MUHASEBEKODU,
    		(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		(SELECT Tanim FROM dbo.FIYATGRUBU WHERE (FiyatGrubu_ID = dbo.CARIKART.FiyatGrubu_FID)) AS VRSFIYAT,
    		(SELECT KISAADI FROM dbo.PLASIYER WHERE (Plasiyer_ID = dbo.CARIKART.Plasiyer_FID)) AS SATICIADI,
    		(SELECT Aciklama FROM VerimSQL.dbo.ISLEMKODU WHERE (ReferansAdi = dbo.CARIKART.IslemKodu)) AS CARITURU,
            (SELECT OZELKOD FROM dbo.OZELLIST WHERE (OzelList_ID = dbo.CARIKART.OzelKod1_FID)) AS OZELKOD1,
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_2 WHERE (OzelList_ID = dbo.CARIKART.OzelKod2_FID)) AS OZELKOD2,
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_3 WHERE (OzelList_ID = dbo.CARIKART.OzelKod3_FID)) AS OZELKOD3,
    
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_0 WHERE (OzelList_ID = dbo.CARIKART.CariGrubu_FID)) AS GRUBU,
    		(SELECT HESAPKODU FROM dbo.HESAPPLANI WHERE (HesapPlani_ID = dbo.CARIKART.HesapPlani_FID)) AS MuhKodu,Adres
    FROM	dbo.CARIKART
    
    
    
    
    
    
    
    
    ````

??? note "Sürüm B — eTic·Adım  (hash b5048da83c)"

    ````sql
    
    
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_CARIKART]
    AS
    
    SELECT	CariKart_ID, HESAPKODU, FTRUNVANI,HESAPADI, Plasiyer_FID, ILGILIA, IL, ILCE, VDAIRESI, VNO, TELEFON_1, TELEFON_2, VADEGUNU, MAIL, WebPass, WebCarisi,
    		BORC, ALACAK, SONISLEMTRH, KREDIBORC, KREDIALACAK, RISKLIMITI, CEP, SECIM, TLBORC, TLALACAK, DurumKodu, EArsivMail, EFaturaPK,CARIDOVIZI,
            TLBAKIYEBORC, TLBAKIYEALACAK, DURUMU, CEP2, Aktif, IslemKodu, CariGrubu_FID, KREDIBAKIYEBORC, BAKIYEBORC, BAKIYEALACAK, KREDIBAKIYEALACAK,
            FiyatGrubu_FID, GorusmeTarihi, DATEDIFF(dd, SONISLEMTRH, GETDATE()) AS SONISLEMGUNU, VadeUygula, MobilOnay,MUHASEBEKODU,
    		(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		(SELECT Tanim FROM dbo.FIYATGRUBU WHERE (FiyatGrubu_ID = dbo.CARIKART.FiyatGrubu_FID)) AS VRSFIYAT,
    		(SELECT KISAADI FROM dbo.PLASIYER WHERE (Plasiyer_ID = dbo.CARIKART.Plasiyer_FID)) AS SATICIADI,
    		(SELECT Aciklama FROM VerimSQL.dbo.ISLEMKODU WHERE (ReferansAdi = dbo.CARIKART.IslemKodu)) AS CARITURU,
            (SELECT OZELKOD FROM dbo.OZELLIST WHERE (OzelList_ID = dbo.CARIKART.OzelKod1_FID)) AS OZELKOD1,
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_2 WHERE (OzelList_ID = dbo.CARIKART.OzelKod2_FID)) AS OZELKOD2,
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_3 WHERE (OzelList_ID = dbo.CARIKART.OzelKod3_FID)) AS OZELKOD3,
    
    		(SELECT OZELKOD FROM dbo.OZELLIST AS OZELLIST_0 WHERE (OzelList_ID = dbo.CARIKART.CariGrubu_FID)) AS GRUBU,
    		(SELECT HESAPKODU FROM dbo.HESAPPLANI WHERE (HesapPlani_ID = dbo.CARIKART.HesapPlani_FID)) AS MuhKodu,Adres
    FROM	dbo.CARIKART
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CARIKART.md`</small>
