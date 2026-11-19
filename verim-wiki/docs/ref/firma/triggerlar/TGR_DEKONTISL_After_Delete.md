# TGR_DEKONTISL_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Dekont satırı silinince cari borç/alacağından düşer.

## Trigger bilgisi

- **Tablo:** [DEKONTISL](../tablolar/DEKONTISL.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, TLALACAK, TLBORC`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BIRIMFIYAT, BORC, BakimOnarim_FID, BakiyeAlacak, BakiyeBorc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, DekontFisi_FID, DekontIsl_ID, FaizTarihi, FasonDT_FID, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KurDurumu, MIKTAR, MasrafKasaIslem_FID, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICIADI, SATICIHRKTNO, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC` …
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:21 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7e0cae6d31)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_DEKONTISL_After_Delete]
       ON  [dbo].[DEKONTISL]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedCariKart_FID	int,
    		@deletedDekontIsl_ID	int,
    		@deletedDovizBorc		DECIMAL(18,6),
    		@deletedDovizAlacak		DECIMAL(18,6),
    		@deletedTLBorc			DECIMAL(18,6),
    		@deletedTLAlacak		DECIMAL(18,6)
    
    
    SELECT	@deletedCariKart_FID	= deleted.CariKart_FID,
    		@deletedDekontIsl_ID	= deleted.DekontIsl_ID,
    		@deletedDovizBorc		= coalesce(deleted.DOVIZBORC,0),
    		@deletedDovizAlacak		= coalesce(deleted.DOVIZALACAK,0),
    		@deletedTLBorc			= coalesce(deleted.TLBORC,0),
    		@deletedTLAlacak		= coalesce(deleted.TLALACAK,0)
    		FROM deleted
    
    
    if @deletedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    						ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0),
    						TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLBorc, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLAlacak, 0)
    		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    END
    
    
    	INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedDekontIsl_ID, 'DEKONTISL';
    
    	INSERT INTO DEKONTISL_DEL (DekontIsl_ID, HESAPKODU, ISLEMTIPI, TARIH, BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU,
                          CARIDOVIZI, DekontFisi_FID, SERINO, VADESI, MIKTAR, BIRIMFIYAT, HESAPADI, FasonDT_FID, SAAT, MasrafKasaIslem_FID, ISLEMKODU, DONEMNO, Plasiyer_FID, SATICIADI, SATICIHRKTNO,
                          ONAY, CariKart_FID, OzelKod_FID, KurDurumu, BakiyeBorc, BakiyeAlacak, BakimOnarim_FID, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg)
    	SELECT     DekontIsl_ID, HESAPKODU, ISLEMTIPI, TARIH, BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU,
                          CARIDOVIZI, DekontFisi_FID, SERINO, VADESI, MIKTAR, BIRIMFIYAT, HESAPADI, FasonDT_FID, SAAT, MasrafKasaIslem_FID, ISLEMKODU, DONEMNO, Plasiyer_FID, SATICIADI, SATICIHRKTNO,
                          ONAY, CariKart_FID, OzelKod_FID, KurDurumu, BakiyeBorc, BakiyeAlacak, BakimOnarim_FID, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg
    	FROM         deleted
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_DEKONTISL_After_Delete.md`</small>
