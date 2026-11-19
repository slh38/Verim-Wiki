# TGR_CARIKART_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari güncellenince masraf carisi bakiye kuralını uygular, cari türü masraftan çıkınca bakiyeyi yeniden hesaplar ve web carisi durum değişimini kaydeder.

## Trigger bilgisi

- **Tablo:** [CARIKART](../tablolar/CARIKART.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

`Context_Info = 0x55555` ise çalışmaz. Tek satır varsayar.

1. `SECENEK.MASRAFCARILERI = 0` (masraf carilerinin bakiyesi tutulmasın) ve cari eski ya da yeni hali `CRK_Masraf` ise ve bakiyesi varsa → `BORC = NULL, ALACAK = NULL`.
2. Cari türü `CRK_Masraf`'tan başka bir türe geçtiyse → `SP$BakimCariKartToplamlariTEK` (bakiyeyi hareketlerden yeniden hesapla).
3. `WebCarisi` değiştiyse → `WEBAKTIFPASIF` tablosuna kayıt (B2B senkronu).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC`
- [WEBAKTIFPASIF](../tablolar/WEBAKTIFPASIF.md) — kolonlar: `CariKart_FID`

## Okuduğu tablolar / view'lar

- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `MASRAFCARILERI, Secenek_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a5bb377da7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_CARIKART_After_Update]
       ON  [dbo].[CARIKART]
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	DECLARE @insertedCariKart_ID			int,
    			@BAKIYEBORC						decimal(18,6),
    			@BAKIYEALACAK					decimal (18,6),
    			@old_islemKodu					varchar(25),
    			@inserted_IslemKodu				varchar(25),
    			@miMasrafCarisiBakiyeIslensin	int,
    			@deletedHesapKodu				varchar(30),
    			@updatedHesapKodu				varchar(30),
    			@deletedHesapAdi				varchar(30),
    			@updatedHesapAdi				varchar(30),
    			@updatedStokKart_ID				int,
    			@inserted_WebCarisi				bit,
    			@old_WebCarisi					bit;
    
    	SELECT  @insertedCariKart_ID	= CariKart_ID,
    			@updatedHesapKodu		= HESAPKODU,
    			@updatedHesapAdi		= HESAPADI,
    			@inserted_IslemKodu		= IslemKodu,
    			@inserted_WebCarisi		= WebCarisi
    		FROM INSERTED;
    
    	SELECT	@old_islemKodu		= IslemKodu,
    			@deletedHesapKodu	= HESAPKODU,
    			@deletedHesapAdi	= HESAPADI,
    			@old_WebCarisi		= WebCarisi
    		FROM DELETED;
    
    	SELECT @BAKIYEBORC	 = COALESCE(BAKIYEBORC, 0),
    		   @BAKIYEALACAK = COALESCE(BAKIYEALACAK, 0)
    		FROM CARIKART WHERE CariKart_ID = @insertedCariKart_ID
    
    	SELECT @miMasrafCarisiBakiyeIslensin  = MASRAFCARILERI FROM SECENEK WHERE SECENEK.Secenek_ID = 1;
    
    	IF @miMasrafCarisiBakiyeIslensin = 0
    		IF (@old_islemKodu = 'CRK_Masraf') OR (@inserted_IslemKodu = 'CRK_Masraf')
    			IF (@BAKIYEBORC + @BAKIYEALACAK) <> 0
    				UPDATE CARIKART SET BORC = NULL, ALACAK = NULL WHERE CariKart_ID = @insertedCariKart_ID;
    
    	IF (@old_islemKodu = 'CRK_Masraf') AND (@inserted_IslemKodu <> 'CRK_Masraf')
    		EXEC SP$BakimCariKartToplamlariTEK @cariKart_ID = @insertedCariKart_ID;
    
    	IF (@old_WebCarisi = 1) and (@inserted_WebCarisi = 0)
    		INSERT INTO [dbo].[WEBAKTIFPASIF] ([CariKart_FID]) VALUES (@insertedCariKart_ID)
    
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CARIKART_After_Update.md`</small>
