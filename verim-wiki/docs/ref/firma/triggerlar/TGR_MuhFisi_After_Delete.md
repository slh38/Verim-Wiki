# TGR_MuhFisi_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Silinen muhasebe fişi başlığını MUHFISI_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [MUHFISI](../tablolar/MUHFISI.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [MUHFISI_DEL](../tablolar/MUHFISI_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, FISNO, ISLEMKODU, MuhFisi_ID, OzelKod_FID, SERINO, TARIH, YEVMIYENO`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7497037b1e)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_MuhFisi_After_Delete]
       ON  [dbo].[MUHFISI]
       AFTER DELETE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    
    INSERT INTO MUHFISI_DEL (MuhFisi_ID, ISLEMKODU, FISNO, TARIH, BELGENO, YEVMIYENO, OzelKod_FID, BORC, ALACAK, SERINO, ACIKLAMA)
    	SELECT MuhFisi_ID, ISLEMKODU, FISNO, TARIH, BELGENO, YEVMIYENO, OzelKod_FID, BORC, ALACAK, SERINO, ACIKLAMA
    		FROM deleted
    
    
    
    ------------------------------------------------------------------------------------------------------------------------
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT On;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_MuhFisi_After_Delete.md`</small>
