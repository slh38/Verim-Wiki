# TGR_TaksitPlani_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit planı silinince cariden düşer ve arşivler.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANI](../tablolar/TAKSITPLANI.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `KAPATMA`
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, ANAPARA, AYLIKFAIZ, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FAIZTUTARI, Fatura_FID, HESAPADI, HESAPKODU, ILKTAKSITTARIHI, ISLEMDOVIZI, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KALAN, KALAN_ALACAK, KALAN_BORC, KASAADI, KASAKODU, KasaIslem_FID, KasaKart_FID, ODEMEGUNU, ONAY, OZELKOD, OzelKod_FID, PESINAT, Plasiyer_FID, SAAT, SERINO, Sube_FID, TAKSITSAYISI` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:23 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a03920eda6)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [TGR_TaksitPlani_After_Delete]
       ON  [dbo].[TAKSITPLANI]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @Deleted_TaksitPlani_ID int,
    		@Deleted_Irsaliye_FID	int,
    		--@Deleted_Faturanin_FaturaDTsinin_ISLEMKODU nvarchar(25),
    		@yeniIslemKodu			nvarchar(25),
    		@deleted_Fatura_FID		int,
    		@deletedCariKart_FID	int,
    		@deletedBorc			decimal(18,6),
    		@deletedAlacak			decimal(18,6),
    		@deletedTaksitPlani_FID	int,
    		@deletedAnaPara			decimal(18,6),
    		@deletedPesinat			decimal(18,6),
    		@deletedIslemKodu		varchar(25),
    		@deletedCariKuru		decimal(18,6),
    		@deletedToplamTutar		decimal(18,6);
    
    SELECT  @Deleted_TaksitPlani_ID	= TaksitPlani_ID,
    		@deleted_Fatura_FID		= Fatura_FID,
    		@deletedCariKart_FID	= CariKart_FID,
    		@deletedBorc			= coalesce(BORC, 0),
    		@deletedAlacak			= coalesce(ALACAK, 0),
    		@deletedIslemKodu		= ISLEMKODU,
    		@deletedAnaPara			= coalesce(ANAPARA, 0),
    		@deletedPesinat			= coalesce(PESINAT, 0),
    		@deletedCariKuru		= coalesce(CARIKURU, 0),
    		@deletedToplamTutar		= coalesce(TOPLAMTUTAR, 0)
    		FROM deleted;
    
    IF COALESCE(@deleted_Fatura_FID, 0) <> 0
    BEGIN
    	UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deleted_Fatura_FID
    END
    
    
    IF @deletedIslemKodu = 'TK_TaksitliSatis'
    	UPDATE CARIKART SET	ALACAK		= coalesce(ALACAK, 0)		- @deletedToplamTutar - @deletedPesinat,
    						KREDIBORC	= coalesce(KREDIBORC, 0)	- @deletedToplamTutar - @deletedPesinat
    		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID;
    ELSE
    IF @deletedIslemKodu = 'TK_TaksitliAlis'
    	UPDATE CARIKART SET	BORC		= coalesce(BORC, 0)			- @deletedToplamTutar - @deletedPesinat,
    						KREDIALACAK	= coalesce(KREDIALACAK, 0)	- @deletedToplamTutar - @deletedPesinat
    		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID;
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @Deleted_TaksitPlani_ID, 'TAKSITPLANI';
    
    INSERT INTO TAKSITPLANI_DEL (TaksitPlani_ID, HESAPKODU, ANAPARA, PESINAT, AYLIKFAIZ, TAKSITTUTARI, FAIZTUTARI, TOPLAMTUTAR, TOPLAMODENEN, KALAN, CARIDOVIZI, ISLEMDOVIZI, SERINO, TARIH, VADESI,
                          ISLEMTIPI, BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, Fatura_FID, TOPLAMTAHSILAT, KasaIslem_FID, TAKSITSAYISI, ODEMEGUNU,
                          KasaKart_FID, KASAKODU, KASAADI, ILKTAKSITTARIHI, CARIKURU, ISLEMKURU, HESAPADI, ISLEMKODU, DONEMNO, CariKart_FID, OzelKod_FID, KALAN_BORC, KALAN_ALACAK, ONAY,
                          BakiyeBorc, BakiyeAlacak, Plasiyer_FID, Sube_FID, VFDekontisl_FID, SAAT, Upt_Flg)
    SELECT     TaksitPlani_ID, HESAPKODU, ANAPARA, PESINAT, AYLIKFAIZ, TAKSITTUTARI, FAIZTUTARI, TOPLAMTUTAR, TOPLAMODENEN, KALAN, CARIDOVIZI, ISLEMDOVIZI, SERINO, TARIH, VADESI,
                          ISLEMTIPI, BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, Fatura_FID, TOPLAMTAHSILAT, KasaIslem_FID, TAKSITSAYISI, ODEMEGUNU,
                          KasaKart_FID, KASAKODU, KASAADI, ILKTAKSITTARIHI, CARIKURU, ISLEMKURU, HESAPADI, ISLEMKODU, DONEMNO, CariKart_FID, OzelKod_FID, KALAN_BORC, KALAN_ALACAK, ONAY,
                          BakiyeBorc, BakiyeAlacak, Plasiyer_FID, Sube_FID, VFDekontisl_FID, SAAT, Upt_Flg
    FROM     deleted
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TaksitPlani_After_Delete.md`</small>
