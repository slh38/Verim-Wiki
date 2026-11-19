# TGR_SECENEK_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SECENEK.MASRAFCARILERI değişirse tüm CRK_Masraf carilerin toplamını SP$BakimCariKartToplamlariTEK ile yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [SECENEK](../tablolar/SECENEK.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, IslemKodu`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d44b4ceaef)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER dbo.[TGR_SECENEK_After_Update]
       ON  dbo.SECENEK
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @inserted_miMasrafCarisiBakiyeIslensin int,
    		@old_miMasrafCarisiBakiyeIslensin int;
    
    SELECT @old_miMasrafCarisiBakiyeIslensin = MASRAFCARILERI FROM deleted WHERE Secenek_ID = 1;
    SELECT @inserted_miMasrafCarisiBakiyeIslensin = MASRAFCARILERI FROM inserted WHERE Secenek_ID = 1;
    
    IF @old_miMasrafCarisiBakiyeIslensin <> @inserted_miMasrafCarisiBakiyeIslensin
    BEGIN
    	DECLARE @xID INT
    	DECLARE LOOP1 CURSOR FOR SELECT CariKart_ID FROM CARIKART WHERE IslemKodu = 'CRK_Masraf'
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		EXEC SP$BakimCariKartToplamlariTEK @cariKart_ID = @xID;
    
    		FETCH NEXT FROM LOOP1 INTO  @xID;
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    END
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SECENEK_After_Update.md`</small>
