# TGR_FATURA_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Yeni faturanın borç/alacak tutarlarını carinin bakiyesine ekler ve son işlem tarihini günceller.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Açıklama

## Ne yapar

`inserted`'tan **tek satır** okur; `CariKart_FID` doluysa:

- `CARIKART.BORC += DOVIZBORC`, `ALACAK += DOVIZALACAK`, `TLBORC += TLBORC`, `TLALACAK += TLALACAK`
- `CARIKART.SONISLEMTRH = MAX(FATURA.TARIH)` (o carinin)

## Dikkat

- Çok satırlı INSERT'te sadece bir satırın tutarı cariye işlenir.
- Fatura önce boş tutarlarla eklenip sonra güncellenirse (GeraPOS SP'leri böyle yapar) bakiye farkını `TGR_Fatura_After_Update` uygular.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH, TLALACAK, TLBORC`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 323dfa1b19)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_FATURA_After_Insert]
       ON  dbo.FATURA
       after INSERT
    AS
    BEGIN
    
    DECLARE @insertedCariKart_FID		 int,
    		@insertedDovizBorc			 DECIMAL(18,6),
    		@insertedDovizAlacak		 DECIMAL(18,6),
    		@insertedTLBorc				 DECIMAL(18,6),
    		@insertedTLAlacak			 DECIMAL(18,6)
    
    SELECT  @insertedCariKart_FID		 = inserted.CariKart_FID,
    		@insertedDovizBorc			 = inserted.DOVIZBORC,
    		@insertedDovizAlacak		 = inserted.DOVIZALACAK,
    		@insertedTLBorc				 = inserted.TLBORC,
    		@insertedTLAlacak			 = inserted.TLALACAK
    	FROM inserted
    
    if @insertedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA WHERE CariKart_FID = @insertedCariKart_FID),
    						BORC	= coalesce(BORC, 0)	+ coalesce(@insertedDovizBorc, 0),
    						ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedDovizAlacak, 0),
    						TLBORC	= coalesce(TLBORC, 0) + coalesce(@insertedTLBorc, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0)
    	WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FATURA_After_Insert.md`</small>
