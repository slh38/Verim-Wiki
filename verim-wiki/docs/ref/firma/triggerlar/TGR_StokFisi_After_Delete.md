# TGR_StokFisi_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Silinen stok fişini STOKFISI_DEL'e arşivler; üretim fişiyse URETIM'deki giriş/çıkış/rezerv fiş bağlarını ve gerçekleşen üretim miktarını düzeltir.

## Trigger bilgisi

- **Tablo:** [STOKFISI](../tablolar/STOKFISI.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, Depolar_FID2, Fason_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI` …
- [URETIM](../tablolar/URETIM.md) — kolonlar: `CikisStokFisi_FID, GERCEKLESENURT, GirisStokFisi_FID, RezerveStokFisi_FID`

## Okuduğu tablolar / view'lar

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `StokFisi_ID, Uretim_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `GIRENMIKTAR, StokFisi_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-05 18:19:56 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | B | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | B | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | C | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash 232f85148c)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_StokFisi_After_Delete]
       ON  [dbo].[STOKFISI]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemkodu	varchar(25),
    		@deletedStokFisi_ID int,
    		@deletedkismiuretim bit,
    		@deleteduretim_fid int;
    
    SELECT @deletedStokFisi_ID = StokFisi_ID,
    	   @deletedIslemkodu = Islemkodu,
    	   @deletedkismiuretim = Coalesce(KismiUretim,0),
    	   @deleteduretim_fid = Coalesce(Uretim_FID,0) FROM deleted
    
    INSERT INTO STOKFISI_DEL (StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi,StokFisi_UUID)
    SELECT					  StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi,StokFisi_UUID
    FROM DELETED
    
    	IF @deletedIslemkodu = 'ST_UretimGiris'
    	begin
    
    		if @deletedkismiuretim = 1 and @deleteduretim_fid > 0
    		Update URETIM SET GERCEKLESENURT = (Select SUM(GIRENMIKTAR) From STOKFISI LEFT JOIN STOKFISIDT SD on SD.StokFisi_FID = StokFisi_ID Where Uretim_FID = @deleteduretim_fid) where Uretim_ID = @deleteduretim_fid
    		else Update URETIM SET GirisStokFisi_FID = 0, GERCEKLESENURT = null Where URETIM.GirisStokFisi_FID = @deletedStokFisi_ID;
    
    	end;
    
    IF @deletedIslemkodu = 'ST_UretimCikis'
    Update URETIM SET CikisStokFisi_FID  = 0  Where URETIM.CikisStokFisi_FID = @deletedStokFisi_ID;
    
    IF @deletedIslemkodu = 'ST_UretimRezerve'
    Update URETIM SET RezerveStokFisi_FID  = null Where URETIM.RezerveStokFisi_FID = @deletedStokFisi_ID;
    
    END
    ````

??? note "Sürüm B — eTic·DBMob, Ürt·Elitra  (hash 05040c81b6)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_StokFisi_After_Delete]
       ON  [dbo].[STOKFISI]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemkodu	varchar(25),
    		@deletedStokFisi_ID int,
    		@deletedkismiuretim bit,
    		@deleteduretim_fid int;
    
    SELECT @deletedStokFisi_ID = StokFisi_ID,
    	   @deletedIslemkodu = Islemkodu,
    	   @deletedkismiuretim = KismiUretim,
    	   @deleteduretim_fid = Coalesce(Uretim_FID,0) FROM deleted
    
    INSERT INTO STOKFISI_DEL (StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi,StokFisi_UUID)
    SELECT					  StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi,StokFisi_UUID
    FROM DELETED
    
    	IF @deletedIslemkodu = 'ST_UretimGiris'
    	begin
    
    		if @deletedkismiuretim = 1 and @deleteduretim_fid > 0
    		Update URETIM SET GERCEKLESENURT = (Select SUM(GIRENMIKTAR) From STOKFISI LEFT JOIN STOKFISIDT SD on SD.StokFisi_FID = StokFisi_ID Where Uretim_FID = @deleteduretim_fid) where Uretim_ID = @deleteduretim_fid
    		else Update URETIM SET GirisStokFisi_FID = 0, GERCEKLESENURT = null Where URETIM.GirisStokFisi_FID = @deleteduretim_fid;
    
    	end;
    
    IF @deletedIslemkodu = 'ST_UretimCikis'
    Update URETIM SET CikisStokFisi_FID  = 0  Where URETIM.CikisStokFisi_FID = @deletedStokFisi_ID;
    
    IF @deletedIslemkodu = 'ST_UretimRezerve'
    Update URETIM SET RezerveStokFisi_FID  = null Where URETIM.RezerveStokFisi_FID = @deletedStokFisi_ID;
    
    END
    ````

??? note "Sürüm C — Ürt·Zelmira  (hash 66e8a86a74)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_StokFisi_After_Delete]
       ON  [dbo].[STOKFISI]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemkodu	varchar(25),
    		@deletedStokFisi_ID int,
    		@deletedkismiuretim bit,
    		@deleteduretim_fid int;
    
    SELECT @deletedStokFisi_ID = StokFisi_ID,
    	   @deletedIslemkodu = Islemkodu,
    	   @deletedkismiuretim = KismiUretim,
    	   @deleteduretim_fid = Coalesce(Uretim_FID,0) FROM deleted
    
    INSERT INTO STOKFISI_DEL (StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi)
    SELECT					  StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
                          MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
                          DRM, TEVKIFAT_KDVSI, TEVKIFAT, ISLEMTIPI, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
                          HAREKETTURU, ISLEMKODU, DONEMNO, ONAY, Depolar_FID2, KdvDurumKodu, OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi
    FROM DELETED
    
    	IF @deletedIslemkodu = 'ST_UretimGiris'
    	begin
    
    		if @deletedkismiuretim = 1 and @deleteduretim_fid > 0
    		Update URETIM SET GERCEKLESENURT = (Select SUM(GIRENMIKTAR) From STOKFISI LEFT JOIN STOKFISIDT SD on SD.StokFisi_FID = StokFisi_ID Where Uretim_FID = @deleteduretim_fid) where Uretim_ID = @deleteduretim_fid
    		else Update URETIM SET GirisStokFisi_FID = 0, GERCEKLESENURT = null Where URETIM.GirisStokFisi_FID = @deleteduretim_fid;
    
    	end;
    
    IF @deletedIslemkodu = 'ST_UretimCikis'
    Update URETIM SET CikisStokFisi_FID  = 0  Where URETIM.CikisStokFisi_FID = @deletedStokFisi_ID;
    
    IF @deletedIslemkodu = 'ST_UretimRezerve'
    Update URETIM SET RezerveStokFisi_FID  = null Where URETIM.RezerveStokFisi_FID = @deletedStokFisi_ID;
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_StokFisi_After_Delete.md`</small>
