# TGR_TaksitPlani_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit planını silerken önce satırlarını siler.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANI](../tablolar/TAKSITPLANI.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANI](../tablolar/TAKSITPLANI.md)
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b1a807fbc4)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [TGR_TaksitPlani_InsteadOf_Delete]
       ON  dbo.TAKSITPLANI
       instead of DELETE
    AS
    BEGIN
    
    DECLARE @Deleted_TaksitPlani_ID int,
    		@Deleted_Irsaliye_FID int,
    		--@Deleted_Faturanin_FaturaDTsinin_ISLEMKODU nvarchar(25),
    		@yeniIslemKodu nvarchar(25)
    
    SELECT @Deleted_TaksitPlani_ID = TaksitPlani_ID FROM deleted
    --SELECT @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = ISLEMKODU FROM FATURADT WHERE (FATURADT.Fatura_FID = @Deleted_Fatura_ID)
    
    DELETE FROM TAKSITPLANIDT WHERE TAKSITPLANIDT.TaksitPlani_FID = @Deleted_TaksitPlani_ID
    --UPDATE FATURADT SET Fatura_FID = NULL, ISLEMKODU = @yeniIslemKodu
    --	WHERE (FATURADT.Fatura_FID = @Deleted_Fatura_ID) AND (FATURADT.IS_IRSALIYEDEN = 'True')
    
    DELETE FROM TAKSITPLANI WHERE TAKSITPLANI.TaksitPlani_ID = @Deleted_TaksitPlani_ID
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TaksitPlani_InsteadOf_Delete.md`</small>
