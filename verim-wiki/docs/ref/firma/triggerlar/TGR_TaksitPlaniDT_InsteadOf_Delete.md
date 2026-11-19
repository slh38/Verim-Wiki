# TGR_TaksitPlaniDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit satırlarını imleçle tek tek siler.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md)
- [TAKSITPLANIDT_DEL](../tablolar/TAKSITPLANIDT_DEL.md) — kolonlar: `ACIKLAMA, ANPDENDUSULEN, CARIDOVIZI, CariKart_FID, DONEMI, FISEAITTOPLAM, HESAPADI, HESAPKODU, ISLEMDOVIZI, ISLEMKODU, ISLEMTIPI, KALAN, KALAN_ALACAK, KALAN_BORC, ODEME, ODEMENO, ODENEN, PLANNO, SERINO, TAHSILAT, TAKSITSIRANO, TARIH, TOPLAMODEME, TOPLAMTAHSIL, TUTARI, TUTAR_A, TUTAR_B, TaksitPlaniDT_ID, TaksitPlani_FID, VADE`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b837d4f032)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_TaksitPlaniDT_InsteadOf_Delete]
       ON  [dbo].[TAKSITPLANIDT]
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE SILINENLER CURSOR FOR SELECT TaksitPlaniDT_ID FROM DELETED
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	INSERT INTO TAKSITPLANIDT_DEL (TaksitPlaniDT_ID, TaksitPlani_FID, TARIH, TUTARI, ODEMENO, CariKart_FID, HESAPKODU, VADE, ISLEMTIPI, TUTAR_B, TUTAR_A, ODENEN, KALAN, CARIDOVIZI, ISLEMDOVIZI, PLANNO, ACIKLAMA, SERINO,
                             DONEMI, TAHSILAT, ODEME, KALAN_BORC, KALAN_ALACAK, FISEAITTOPLAM, TOPLAMTAHSIL, TOPLAMODEME, HESAPADI, ANPDENDUSULEN, ISLEMKODU, TAKSITSIRANO)
    	SELECT        TaksitPlaniDT_ID, TaksitPlani_FID, TARIH, TUTARI, ODEMENO, CariKart_FID, HESAPKODU, VADE, ISLEMTIPI, TUTAR_B, TUTAR_A, ODENEN, KALAN, CARIDOVIZI, ISLEMDOVIZI, PLANNO, ACIKLAMA, SERINO,
                             DONEMI, TAHSILAT, ODEME, KALAN_BORC, KALAN_ALACAK, FISEAITTOPLAM, TOPLAMTAHSIL, TOPLAMODEME, HESAPADI, ANPDENDUSULEN, ISLEMKODU, TAKSITSIRANO
    	FROM            dbo.TAKSITPLANIDT WHERE TaksitPlaniDT_ID = @xID;
    
    	DELETE FROM TAKSITPLANIDT WHERE TaksitPlaniDT_ID = @xID;
    	FETCH NEXT FROM SILINENLER INTO  @xID;
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TaksitPlaniDT_InsteadOf_Delete.md`</small>
