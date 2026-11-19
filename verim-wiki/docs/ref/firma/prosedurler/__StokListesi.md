# __StokListesi

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> GeraPOS stok listesi (dinamik SQL; mevcut, fiyat, KDV, kategori) — DurumKodu filtresiyle.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@DurumKodu` | varchar(25) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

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
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | B | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | B | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 5f1992f0c6)"

    ````sql
    CREATE PROCEDURE [dbo].[__StokListesi]
    	@DurumKodu VARCHAR(25)
    AS
    BEGIN
    set statistics io, time on
    	SET NOCOUNT ON;
    
    	-- Sorgu Hazırlanıyor
    	DECLARE @Query VARCHAR(MAX) = 'SELECT distinct S.StokKart_ID,
    	(SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                          FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                                  ((SELECT        ISNULL(MEVCUT, 0) - ISNULL(StokSevkMiktari, 0) AS Expr1
                                                                                                      FROM            __REZERVDURUMLARI
                                                                                                      WHERE        (StokKart_ID = TAKIMURUN_1.StokKart_FID)), 0) / Miktar)) AS Oran
                                                                    FROM            TAKIMURUN AS TAKIMURUN_1
                                                                    WHERE        (StokKart2_FID = S.StokKart_ID)) AS Takim_1) AS RezervliTakimAdedi,
                                             (SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                               FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                                       ((SELECT        MEVCUT
                                                                                                           FROM            STOKKART AS STOKKART_1
                                                                                                           WHERE        (StokKart_ID = TAKIMURUN.StokKart_FID)), 0) / Miktar)) AS Oran
                                                                         FROM            TAKIMURUN
                                                                         WHERE        (StokKart2_FID = S.StokKart_ID)) AS Takim) AS RezervsizTakimAdedi,
           (SELECT TOP (1) BARKODU
            FROM   dbo.BARKOD
            WHERE  ( StokKart_FID = S.StokKart_ID ))
           AS BARKODU,
           S.STOKKODU,
           S.STOKADI,
           S.KDV,
           S.BIRIMA,
           S.BirimTanim_FID,
    	   (Select BIRIMTANIM.BirimTanimAdi from BIRIMTANIM where BIRIMTANIM.BirimTanim_ID = S.BirimTanim_FID) as BirimTanim,
           S.GIREN,
           S.CIKAN,
           S.MEVCUT,
           S.NetMiktar,
    	   COALESCE (S.NetMiktar, 0) + COALESCE (S.BEKLENENSIPARIS, 0) AS NetArtiBeklenen,
           S.DOVIZTURU,
           S.StokGrubu_FID,
           S.OzelKod1_FID,
           S.OzelKod2_FID,
           S.OzelKod3_FID,
           S.OzelKod4_FID,
           S.OzelKod5_FID,
           S.MobilStok,
    	   (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 1
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATA,
           (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 2
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATB,
           (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 3
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATC,
    	   ISNULL((select TOP 1 ISNULL(N11.N11_Aktif, 0) from __N11_STOK AS N11 where N11.StokKart_ID = S.StokKart_ID), 0) AS N11_Aktif,
    	   ISNULL((select TOP 1 ISNULL(N11.N11_Aktif_2, 0) from __N11_STOK AS N11 where N11.StokKart_ID = S.StokKart_ID), 0) AS N11_Aktif_2,
    	   ISNULL((select TOP 1 ISNULL(HB.hbAktif, 0) from __HB_STOK AS HB where HB.StokKart_ID = S.StokKart_ID), 0) AS hbAktif,
    	   ISNULL((select TOP 1 ISNULL(EPTT.UrunDurumu, 0) from __EPTT_STOK AS EPTT where EPTT.StokKart_FID = S.StokKart_ID), 0) AS ePttAktif,
    	   ISNULL((select TOP 1 ISNULL(TY.Aktif, 0) from __TY_STOK AS TY where TY.StokKart_FID = S.StokKart_ID), 0) AS TrendyolAktif,
    	   ISNULL((select TOP 1 ISNULL(MN.Aktif, 0) from __MODANISA_STOK AS MN where MN.StokKart_FID = S.StokKart_ID), 0) AS ModanisaAktif,
    	   ISNULL((select TOP 1 ISNULL(MN.Aktif, 0) from __SEFAMERVE_STOK AS MN where MN.StokKart_FID = S.StokKart_ID), 0) AS SefamerveAktif,
    	   ISNULL((select TOP 1 ISNULL(CS.Aktif, 0) from __CICEKSEPETISTOK AS CS where CS.StokKart_FID = S.StokKart_ID), 0) AS CicekSepetiAktif,
    	   ISNULL((select TOP 1 ISNULL(PZ.Aktif, 0) from __PAZARAMA_STOK AS PZ where PZ.StokKart_FID = S.StokKart_ID), 0) AS PazaramaAktif,
    	   ISNULL((select TOP 1 ISNULL(ID.Aktif, 0) from __IDEFIX_STOK AS ID where ID.StokKart_FID = S.StokKart_ID), 0) AS IdefixAktif,
    	   ISNULL((select TOP 1 ISNULL(ID.Aktif, 0) from __AMAZONSTOK AS ID where ID.StokKart_FID = S.StokKart_ID), 0) AS AmazonAktif,
           S.Markasi_FID,
           S.ResimSayisi,
           S.VarsayilanBirim,
           S.MINSTOK,
           S.MAXSTOK,
           S.REZERVMIKAR,
           S.WebteYayinla,
           S.URETICIKODU,
           S.IslemKodu,
           S.ACIKLAMA,
           S.OemKodu,
           S.AltStokSablonu_FID,
           S.StokKategori_FID,
           S.StokKategori2_FID,
           S.StokKategori3_FID,
           S.TeminSuresiGun,
           S.FIFOMALIYETI,
           S.ENVANTEREDERI,
           S.SERINOTAKIP,
           S.TakimBozma,
           S.TakimUrun,
           case when S.ORTMALIYET>1000000 then 0
    	   else S.ORTMALIYET
    	   end as ORTMALIYET,
           S.HesapSablonu_FID,
           S.DurumKodu,
           (SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori_FID )) ))
           AS
           AnaKategori,(SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori2_FID )) ))
           AS
           AltKategori,(SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori3_FID )) ))
           AS
           AltKategori2,
    	   S.ALISFIYATI,
    	   CASE WHEN S.KDV > 0 THEN S.ALISFIYATI * (1 + (S.KDV / 100))
                             ELSE S.ALISFIYATI END AS KdvDahilAlisFiyati
    FROM   dbo.STOKKART S'
    
    	IF(ISNULL(@DurumKodu, '') <> '')
    	BEGIN
    		SET @Query = @Query + ' WHERE S.DurumKodu = ''' + @DurumKodu + ''''
    	END
    
    	EXEC (@Query)
    END
    ````

??? note "Sürüm B — Topt·V8, eTic·DBMob  (hash 01db428f5e)"

    ````sql
    CREATE PROCEDURE [dbo].[__StokListesi]
    	@DurumKodu VARCHAR(25)
    AS
    BEGIN
    set statistics io, time on
    	SET NOCOUNT ON;
    
    	-- Sorgu Hazırlanıyor
    	DECLARE @Query VARCHAR(MAX) = 'SELECT distinct S.StokKart_ID,
    	(SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                          FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                                  ((SELECT        ISNULL(MEVCUT, 0) - ISNULL(StokSevkMiktari, 0) AS Expr1
                                                                                                      FROM            __REZERVDURUMLARI
                                                                                                      WHERE        (StokKart_ID = TAKIMURUN_1.StokKart_FID)), 0) / Miktar)) AS Oran
                                                                    FROM            TAKIMURUN AS TAKIMURUN_1
                                                                    WHERE        (StokKart2_FID = S.StokKart_ID)) AS Takim_1) AS RezervliTakimAdedi,
                                             (SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                               FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                                       ((SELECT        MEVCUT
                                                                                                           FROM            STOKKART AS STOKKART_1
                                                                                                           WHERE        (StokKart_ID = TAKIMURUN.StokKart_FID)), 0) / Miktar)) AS Oran
                                                                         FROM            TAKIMURUN
                                                                         WHERE        (StokKart2_FID = S.StokKart_ID)) AS Takim) AS RezervsizTakimAdedi,
           (SELECT TOP (1) BARKODU
            FROM   dbo.BARKOD
            WHERE  ( StokKart_FID = S.StokKart_ID ))
           AS BARKODU,
           S.STOKKODU,
           S.STOKADI,
           S.KDV,
           S.BIRIMA,
           S.BirimTanim_FID,
    	   (Select BIRIMTANIM.BirimTanimAdi from BIRIMTANIM where BIRIMTANIM.BirimTanim_ID = S.BirimTanim_FID) as BirimTanim,
           S.GIREN,
           S.CIKAN,
           S.MEVCUT,
           S.NetMiktar,
    	   COALESCE (S.NetMiktar, 0) + COALESCE (S.BEKLENENSIPARIS, 0) AS NetArtiBeklenen,
           S.DOVIZTURU,
           S.StokGrubu_FID,
           S.OzelKod1_FID,
           S.OzelKod2_FID,
           S.OzelKod3_FID,
           S.OzelKod4_FID,
           S.OzelKod5_FID,
    	   (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 1
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATA,
           (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 2
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATB,
           (Select TOP 1 Fiyatlar.BirimFiyati from FIYAT as Fiyatlar where Fiyatlar.StokKart_FID = S.StokKart_ID
                           AND Fiyatlar.Birimi = S.VarsayilanBirim
                           AND Fiyatlar.FiyatGrubu_FID = 3
                           AND Fiyatlar.CariKart_FID IS NULL
                           AND Fiyatlar.CariGrubu_FID IS NULL
                           AND Fiyatlar.BirimFiyati > 0) AS FIYATC,
    	   ISNULL((select TOP 1 ISNULL(N11.N11_Aktif, 0) from __N11_STOK AS N11 where N11.StokKart_ID = S.StokKart_ID), 0) AS N11_Aktif,
    	   ISNULL((select TOP 1 ISNULL(N11.N11_Aktif_2, 0) from __N11_STOK AS N11 where N11.StokKart_ID = S.StokKart_ID), 0) AS N11_Aktif_2,
    	   ISNULL((select TOP 1 ISNULL(HB.hbAktif, 0) from __HB_STOK AS HB where HB.StokKart_ID = S.StokKart_ID), 0) AS hbAktif,
    	   ISNULL((select TOP 1 ISNULL(EPTT.UrunDurumu, 0) from __EPTT_STOK AS EPTT where EPTT.StokKart_FID = S.StokKart_ID), 0) AS ePttAktif,
    	   ISNULL((select TOP 1 ISNULL(TY.Aktif, 0) from __TY_STOK AS TY where TY.StokKart_FID = S.StokKart_ID), 0) AS TrendyolAktif,
    	   ISNULL((select TOP 1 ISNULL(MN.Aktif, 0) from __MODANISA_STOK AS MN where MN.StokKart_FID = S.StokKart_ID), 0) AS ModanisaAktif,
    	   ISNULL((select TOP 1 ISNULL(MN.Aktif, 0) from __SEFAMERVE_STOK AS MN where MN.StokKart_FID = S.StokKart_ID), 0) AS SefamerveAktif,
    	   ISNULL((select TOP 1 ISNULL(CS.Aktif, 0) from __CICEKSEPETISTOK AS CS where CS.StokKart_FID = S.StokKart_ID), 0) AS CicekSepetiAktif,
    	   ISNULL((select TOP 1 ISNULL(PZ.Aktif, 0) from __PAZARAMA_STOK AS PZ where PZ.StokKart_FID = S.StokKart_ID), 0) AS PazaramaAktif,
    	   ISNULL((select TOP 1 ISNULL(ID.Aktif, 0) from __IDEFIX_STOK AS ID where ID.StokKart_FID = S.StokKart_ID), 0) AS IdefixAktif,
    	   ISNULL((select TOP 1 ISNULL(ID.Aktif, 0) from __AMAZONSTOK AS ID where ID.StokKart_FID = S.StokKart_ID), 0) AS AmazonAktif,
           S.Markasi_FID,
           S.ResimSayisi,
           S.VarsayilanBirim,
           S.MINSTOK,
           S.MAXSTOK,
           S.REZERVMIKAR,
           S.WebteYayinla,
           S.URETICIKODU,
           S.IslemKodu,
           S.ACIKLAMA,
           S.OemKodu,
           S.AltStokSablonu_FID,
           S.StokKategori_FID,
           S.StokKategori2_FID,
           S.StokKategori3_FID,
           S.TeminSuresiGun,
           S.FIFOMALIYETI,
           S.ENVANTEREDERI,
           S.SERINOTAKIP,
           S.TakimBozma,
           S.TakimUrun,
           case when S.ORTMALIYET>1000000 then 0
    	   else S.ORTMALIYET
    	   end as ORTMALIYET,
           S.HesapSablonu_FID,
           S.DurumKodu,
           (SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori_FID )) ))
           AS
           AnaKategori,(SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori2_FID )) ))
           AS
           AltKategori,(SELECT KategoriAdi
            FROM   dbo.STOKKATEGORI
            WHERE  ( StokKategori_ID IN (SELECT StokKategori_FID
                                         FROM   dbo.STOKKATEGORI AS STOKKATEGORI_2
                                         WHERE  ( StokKategori_ID =
                                                S.StokKategori3_FID )) ))
           AS
           AltKategori2,
    	   S.ALISFIYATI,
    	   CASE WHEN S.KDV > 0 THEN S.ALISFIYATI * (1 + (S.KDV / 100))
                             ELSE S.ALISFIYATI END AS KdvDahilAlisFiyati
    FROM   dbo.STOKKART S'
    
    	IF(ISNULL(@DurumKodu, '') <> '')
    	BEGIN
    		SET @Query = @Query + ' WHERE S.DurumKodu = ''' + @DurumKodu + ''''
    	END
    
    	EXEC (@Query)
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StokListesi.md`</small>
