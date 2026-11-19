# TGR_CEKBORDRO_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro silinince satırlarını, kasa/banka kayıtlarını ve proje bağını siler, cariden düşer, CEKBORDRO_DEL arşivi.

## Trigger bilgisi

- **Tablo:** [CEKBORDRO](../tablolar/CEKBORDRO.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md)
- [BANKAISLEM](../tablolar/BANKAISLEM.md)
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaKart_FID, CARIDOVIZI, CARIKURU, CariKart_FID, CekBordro_ID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KAYITSAYISI, KasaKart_FID, Muhasebe, ONAY, ORTALAMAVADE, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICIADI, SERINO, Sube_FID, TARIHI, TLALACAK, TLBORC, TOPLAMTUTAR, Upt_Flg, VFDekontisl_FID, VadeFarki` …
- [KASAISLEM](../tablolar/KASAISLEM.md)
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`

## Okuduğu tablolar / view'lar

- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `CariKart_FID, TARIHI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 102fc58904)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_CEKBORDRO_After_Delete]
       ON  [dbo].[CEKBORDRO]
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @deletedCekBordro_ID	INT,
    		@deletedCariKart_FID	int,
    		@deletedDovizBorc		DECIMAL(18,6),
    		@deletedDovizAlacak		DECIMAL(18,6);
    
    SELECT	@deletedCekBordro_ID	= deleted.CekBordro_ID,
    		@deletedCariKart_FID	= deleted.CariKart_FID,
    		@deletedDovizBorc		= coalesce(deleted.DOVIZBORC,0),
    		@deletedDovizAlacak		= coalesce(deleted.DOVIZALACAK,0)
    		FROM deleted;
    
    if @deletedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(CEKBORDRO.TARIHI) FROM CEKBORDRO WHERE CariKart_FID = @deletedCariKart_FID),
    						BORC		= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    						ALACAK		= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0)
    		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    END
    
    IF EXISTS (SELECT CekBordroDT_ID FROM dbo.CEKBORDRODT WHERE (CekBordro_FID = @deletedCekBordro_ID))
    BEGIN
    	IF EXISTS (SELECT * FROM BANKAISLEM WHERE CekBordro_FID = @deletedCekBordro_ID)
    		DELETE FROM BANKAISLEM WHERE CekBordro_FID = @deletedCekBordro_ID;
    
    	IF EXISTS (SELECT * FROM KASAISLEM WHERE CekBordro_FID = @deletedCekBordro_ID)
    		DELETE FROM KASAISLEM WHERE CekBordro_FID = @deletedCekBordro_ID;
    
    	DELETE FROM CEKBORDRODT WHERE CekBordro_FID = @deletedCekBordro_ID;
    END
    
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedCekBordro_ID and IslemKodu like 'CK_%'
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedCekBordro_ID, 'CEKBORDRO';
    
    INSERT INTO CEKBORDRO_DEL (CekBordro_ID, SERINO, ISLEMTIPI, CariKart_FID, TARIHI, SAAT, OZELKOD, BELGENO, CARIDOVIZI, CARIKURU, TOPLAMTUTAR, KAYITSAYISI, ORTALAMAVADE, BORC, ALACAK, DOVIZBORC,
                    DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ACIKLAMA, BankaKart_FID, ISLEMKURU, HESAPADI, HESAPKODU, ISLEMKODU, DONEMNO, Plasiyer_FID, SATICIADI, ONAY, KasaKart_FID,
                    OzelKod_FID, BakiyeBorc, BakiyeAlacak, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Muhasebe)
    SELECT     CekBordro_ID, SERINO, ISLEMTIPI, CariKart_FID, TARIHI, SAAT, OZELKOD, BELGENO, CARIDOVIZI, CARIKURU, TOPLAMTUTAR, KAYITSAYISI, ORTALAMAVADE, BORC, ALACAK, DOVIZBORC,
    						DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ACIKLAMA, BankaKart_FID, ISLEMKURU, HESAPADI, HESAPKODU, ISLEMKODU, DONEMNO, Plasiyer_FID, SATICIADI, ONAY, KasaKart_FID,
    						OzelKod_FID, BakiyeBorc, BakiyeAlacak, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Muhasebe
    FROM       deleted;
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRO_After_Delete.md`</small>
