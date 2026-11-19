# TGR_CEKBORDRODT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro satırı silinince çeki önceki bordro durumuna döndürür; ilk giriş satırıysa CEKKART'ı ve muhasebe hareketini siler; CEKBORDRODT_DEL arşivi.

## Trigger bilgisi

- **Tablo:** [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CanDelete`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md) — kolonlar: `CEKHRKNO, CEKNO, CanDelete, CekBordroDT_ID, CekBordro_FID, CekKart_FID, DEVIRYERI, DURUMKODU, DURUMU, DVRHESAPADI, DVRHESAPKODU, DevirBankaKart_FID, DevirCariKart_FID, DevirKart_FID, DevirKasaKart_FID, FISNO, FISTURU, HESAPADI, ISLEMTARIHI, IslemKodu, ODEMEYERI, OZELKOD, PARABIRIMI, SERINO, TARIH, TLTUTARI, TURKODU, TUTARI`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DURUMKODU`
- [MUHHAREKET](../tablolar/MUHHAREKET.md)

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
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:23 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cb84790b1b)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_CEKBORDRODT_After_Delete]
       ON  [dbo].[CEKBORDRODT]
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @deleted_CekKart_FID		 int,
    		@deleted_CekBordroDT_ID		 int,
    		@varmiCekKartinBaskaHareketi bit,
    		@previous_CekBordroDT_ID	 int,
    		@previous_DevirKart_FID		 int,
    		@previous_BordroDt_DurumKodu varchar(20),
    		@previous_DevirHesapKodu	 varchar(20),
    		@previous_DevirHesapAdi		 varchar(75),
    		@previous_IslemTarihi		 date;
    
    SELECT  @deleted_CekBordroDT_ID = CekBordroDT_ID,
    		@deleted_CekKart_FID = CekKart_FID
    		FROM deleted;
    
    SELECT @previous_CekBordroDT_ID = MAX(CekBordroDT_ID)
    	FROM CEKBORDRODT WHERE CekKart_FID = @deleted_CekKart_FID;
    
    SELECT  @previous_BordroDt_DurumKodu	= DURUMKODU,
    		@previous_DevirKart_FID			= DevirKart_FID,
    		@previous_DevirHesapKodu		= DVRHESAPKODU,
    		@previous_DevirHesapAdi			= DVRHESAPADI,
    		@previous_IslemTarihi			= ISLEMTARIHI
    	FROM CEKBORDRODT WHERE CekBordroDT_ID = @previous_CekBordroDT_ID;
    
    IF @previous_CekBordroDT_ID IS NOT NULL
    BEGIN
    	UPDATE CEKKART
    	SET DURUMKODU		= @previous_BordroDt_DurumKodu,
    		DEVIRHESAPADI	= @previous_DevirHesapAdi,
    		DEVIRHESAPKODU	= @previous_DevirHesapKodu,
    		DEVIRHESAPNO	= @previous_DevirKart_FID,
    		DEVIRTARIHI		= @previous_IslemTarihi
    	WHERE CekKart_ID = @deleted_CekKart_FID
    	UPDATE CEKBORDRODT SET CanDelete = 1 WHERE CekBordroDT_ID = @previous_CekBordroDT_ID
    END
    ELSE
    	DELETE FROM CEKKART WHERE CekKart_ID = @deleted_CekKart_FID
    	DELETE FROM MUHHAREKET WHERE IslemKodu Like 'CK_%' and BelgeDT_FID = @deleted_CekBordroDT_ID
    
    INSERT INTO CEKBORDRODT_DEL (CekBordroDT_ID, CekBordro_FID, CEKNO, ISLEMTARIHI, TARIH, OZELKOD, DURUMKODU, DURUMU, HESAPADI, ODEMEYERI, TUTARI, PARABIRIMI, FISNO, FISTURU, DVRHESAPKODU,
                          DVRHESAPADI, DEVIRYERI, CekKart_FID, CEKHRKNO, DevirCariKart_FID, DevirBankaKart_FID, DevirKasaKart_FID, CanDelete, DevirKart_FID, IslemKodu, SERINO, TLTUTARI, TURKODU)
    SELECT     CekBordroDT_ID, CekBordro_FID, CEKNO, ISLEMTARIHI, TARIH, OZELKOD, DURUMKODU, DURUMU, HESAPADI, ODEMEYERI, TUTARI, PARABIRIMI, FISNO, FISTURU, DVRHESAPKODU,
                          DVRHESAPADI, DEVIRYERI, CekKart_FID, CEKHRKNO, DevirCariKart_FID, DevirBankaKart_FID, DevirKasaKart_FID, CanDelete, DevirKart_FID, IslemKodu, SERINO, TLTUTARI, TURKODU
    FROM   DELETED
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRODT_After_Delete.md`</small>
