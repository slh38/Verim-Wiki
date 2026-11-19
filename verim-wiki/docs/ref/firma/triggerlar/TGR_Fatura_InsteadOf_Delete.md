# TGR_Fatura_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura silinirken satırlarını siler ya da (irsaliyeden gelmişse) irsaliyeye geri döndürür, bağlı ihracat/puan/sevkiyat kayıtlarını temizler, sonra faturayı siler.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Açıklama

## Ne yapar (tek fatura varsayımıyla)

1. Faturanın satırlarındaki `ISLEMKODU`'na göre geri dönüş kodunu belirler: FT_Alis/FT_AlisIK → `IR_Alis`; FT_Satis/FT_SatisIK/FT_Ihracat → `IR_Satis`; FT_AlisIade → `IR_AlisIade`; FT_SatisIade → `IR_SatisIade`.
2. `IS_IRSALIYEDEN ≠ 1` olan satırları **siler**.
3. `IS_IRSALIYEDEN = 1` olan satırları faturadan ayırır: `Fatura_FID = NULL`, `ISLEMKODU = <IR kodu>` (satır tekrar irsaliye satırı olur).
4. Takım ürünler için STOKFISI / STOKFISIDT'deki `Fatura_FID` bağını kaldırır.
5. `SPSEVKIYAT.Fatura_FID = NULL`; `PUANHAREKET`, `IHRACATEVRAK`, `IHRACATSTOK` kayıtlarını siler.
6. Faturayı siler (bu sırada `TGR_Fatura_After_Delete` ve `__J_FATURA_DELETE` çalışır).

## Dikkat

- `DELETE FROM FATURA WHERE …` birden fazla faturayı kapsarsa sadece birinin satırları işlenir (deleted'tan tek ID okunur).
- FT_Mustahsil için geri dönüş kodu tanımlı değil.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md)
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, ISLEMKODU`
- [IHRACATEVRAK](../tablolar/IHRACATEVRAK.md)
- [IHRACATSTOK](../tablolar/IHRACATSTOK.md)
- [PUANHAREKET](../tablolar/PUANHAREKET.md)
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Fatura_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Fatura_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `Fatura_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d1cf5c76f5)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_Fatura_InsteadOf_Delete]
       ON  dbo.FATURA
       instead of DELETE
    AS
    BEGIN
    
    DECLARE @Deleted_Fatura_ID							int,
    		@Deleted_Irsaliye_FID						int,
    		@Deleted_Faturanin_FaturaDTsinin_ISLEMKODU  varchar(25),
    		@yeniIslemKodu								varchar(25)
    
    SELECT @Deleted_Fatura_ID = Fatura_ID FROM deleted
    SELECT @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = ISLEMKODU FROM FATURADT WHERE (FATURADT.Fatura_FID = @Deleted_Fatura_ID)
    
    if @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_Alis' or @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_AlisIK'
    	SET @yeniIslemKodu = 'IR_Alis'
    ELSE IF @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_Satis' or @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_SatisIK' or @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_Ihracat'
    	SET @yeniIslemKodu = 'IR_Satis'
    if @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_AlisIade'
    	SET @yeniIslemKodu = 'IR_AlisIade'
    ELSE IF @Deleted_Faturanin_FaturaDTsinin_ISLEMKODU = 'FT_SatisIade'
    	SET @yeniIslemKodu = 'IR_SatisIade'
    
    DELETE FROM FATURADT WHERE (FATURADT.Fatura_FID = @Deleted_Fatura_ID) AND (COALESCE(FATURADT.IS_IRSALIYEDEN, 0) != 1);
    
    UPDATE FATURADT SET Fatura_FID = NULL, ISLEMKODU = @yeniIslemKodu
    	WHERE (FATURADT.Fatura_FID = @Deleted_Fatura_ID) AND (COALESCE(FATURADT.IS_IRSALIYEDEN, 0) = 1);
    
    -- Takım ürün için
    UPDATE STOKFISI SET Fatura_FID = NULL
    	FROM STOKFISI
    	LEFT JOIN FATURADT on FATURADT.Irsaliye_FID = STOKFISI.Irsaliye_FID
    	WHERE (STOKFISI.Fatura_FID = @Deleted_Fatura_ID) AND (COALESCE(FATURADT.IS_IRSALIYEDEN, 0) = 1);
    
    UPDATE STOKFISIDT SET Fatura_FID = NULL
    	FROM STOKFISIDT
    	LEFT JOIN FATURADT on FATURADT.Irsaliye_FID = STOKFISIDT.Irsaliye_FID
    	WHERE (STOKFISIDT.Fatura_FID = @Deleted_Fatura_ID) AND (COALESCE(FATURADT.IS_IRSALIYEDEN, 0) = 1);
    ---
    
    UPDATE SPSEVKIYAT SET Fatura_FID = NULL WHERE Fatura_FID = @Deleted_Fatura_ID;
    DELETE FROM dbo.PUANHAREKET WHERE Fatura_FID =  @Deleted_Fatura_ID;
    DELETE FROM IHRACATEVRAK WHERE Fatura_FID = @Deleted_Fatura_ID;
    DELETE FROM IHRACATSTOK WHERE Fatura_FID = @Deleted_Fatura_ID;
    DELETE FROM FATURA WHERE FATURA.Fatura_ID = @Deleted_Fatura_ID
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Fatura_InsteadOf_Delete.md`</small>
