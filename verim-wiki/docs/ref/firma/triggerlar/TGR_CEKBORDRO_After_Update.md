# TGR_CEKBORDRO_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro değişince cari, kasa/banka kayıtları ve BAGLIPROJEDT'yi eşitler.

## Trigger bilgisi

- **Tablo:** [CEKBORDRO](../tablolar/CEKBORDRO.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, Borc, TLAlacak, TLBorc, Tutar`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, BankaKart_FID, CekBordro_FID, DOVIZALACAK, DOVIZBORC, ISLEMKURU, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `Upt_Flg`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, CekBordro_FID, DOVIZALACAK, DOVIZBORC, ISLEMKURU, KasaKart_FID, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f2516e2858)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_CEKBORDRO_After_Update]
       ON  [dbo].[CEKBORDRO]
       after UPDATE
    AS
    BEGIN
    
    	DECLARE @Cinfo VARBINARY(128)
    	SELECT @Cinfo = Context_Info()
    	IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    	BEGIN
    
    		SET NOCOUNT ON;
    
    		DECLARE @insertedDovizAlacak		decimal(18,6),
    				@insertedDovizBorc			decimal(18,6),
    				@deletedDovizAlacak			decimal(18,6),
    				@deletedDovizBorc			decimal(18,6),
    				@insertedCariKart_FID		int,
    				@insertedCekBordro_ID		int,
    				@deletedCariKart_FID		int,
    				@insertedUpt_Flg			int,
    				@deletedUpt_Flg				int,
    				@inserted_IslemKodu			VARCHAR(25),
    				@kasaIslem_ID				int,
    				@bankaIslem_ID				int,
    				@inserted_DurumKodu			varchar(20),
    				@islemKodu					varchar(25),
    				@islemSaati					time(0),
    				@islemTarihi				date,
    				@provizyon					decimal(18,6),
    				@bordroTutari				decimal(18,6),
    				@bordroParabirimi			varchar(5),
    				@bordroIslemKuru			decimal(18,6),
    				@bordroTarihi				date,
    				@inserted_BordroTarihi		date,
    				@inserted_BordroSaati		time(0),
    				@bordroSeriNo				varchar(25),
    				@sonSeriNo					varchar(25),
    				@artmisSeriNo				varchar(25),
    				@insertedKasaKart_FID		int,
    				@insertedBankaKart_FID		int,
    				@insertedTLBorc				DECIMAL(18,6),
    				@deletedTLBorc				DECIMAL(18,6),
    				@deletedTLAlacak			DECIMAL(18,6),
    				@insertedTLAlacak			DECIMAL(18,6);
    
    		SELECT  @insertedCekBordro_ID		= CekBordro_ID,
    				@inserted_IslemKodu			= ISLEMKODU,
    				@inserted_BordroTarihi		= TARIHI,
    				@islemSaati					= SAAT,
    				@bordroTutari				= TOPLAMTUTAR,
    				@bordroIslemKuru			= ISLEMKURU,
    				@bordroParabirimi			= PARABIRIMI,
    				@bordroSeriNo				= SERINO,
    				@insertedCariKart_FID		= inserted.CariKart_FID,
    				@insertedDovizBorc			= coalesce(inserted.DOVIZBORC,0),
    				@insertedDovizAlacak		= coalesce(inserted.DOVIZALACAK,0),
    				@insertedUpt_Flg			= Upt_Flg,
    				@insertedKasaKart_FID		= KasaKart_FID,
    				@insertedBankaKart_FID		= BankaKart_FID,
    				@insertedTLBorc				= TLBORC,
    				@insertedTLAlacak			= TLALACAK
    			FROM inserted
    
    		SELECT	@deletedUpt_Flg				= Upt_Flg,
    				@deletedCariKart_FID		= CariKart_FID,
    				@deletedDovizBorc			= coalesce(DOVIZBORC,0),
    				@deletedDovizAlacak			= coalesce(DOVIZALACAK,0),
    				@deletedTLBorc				= TLBORC,
    				@deletedTLAlacak			= TLALACAK
    			FROM deleted
    
    		if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    		begin
    			SET Context_Info 0x55555; UPDATE CEKBORDRO SET Upt_Flg = 1 WHERE (CekBordro_ID = @insertedCekBordro_ID); SET Context_Info 0x44444;
    		end
    		else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    		begin
    			SET Context_Info 0x55555; UPDATE CEKBORDRO SET Upt_Flg = 2 WHERE (CekBordro_ID = @insertedCekBordro_ID); SET Context_Info 0x44444;
    		end
    
    
    		IF coalesce(@insertedCariKart_FID,0) <> 0
    		BEGIN
    			IF @insertedCariKart_FID <> @deletedCariKart_FID
    			BEGIN
    
    				UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(CEKBORDRO.TARIHI) FROM CEKBORDRO WHERE CariKart_FID = @deletedCariKart_FID),
    									BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    									ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    
    				UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(CEKBORDRO.TARIHI) FROM CEKBORDRO WHERE CariKart_FID = @insertedCariKart_FID),
    									BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0),
    									ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    			END
    			ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    			BEGIN
    
    				UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(CEKBORDRO.TARIHI) FROM CEKBORDRO WHERE CariKart_FID = @insertedCariKart_FID),
    									BORC		= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0),
    									ALACAK		= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)	- coalesce(@deletedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    			END
    		END
    
    
    		IF (@inserted_IslemKodu = 'CK_CekTahsilKasa') or (@inserted_IslemKodu = 'CK_SenetTahsilKasa')
    		BEGIN
    
    			SELECT @kasaIslem_ID = KasaIslem_ID FROM KASAISLEM WHERE KASAISLEM.CekBordro_FID = @insertedCekBordro_ID;
    
    
    			UPDATE KASAISLEM SET KasaKart_FID = @insertedKasaKart_FID,
    								 TARIH = @inserted_BordroTarihi,
    								 SAAT = @islemSaati,
    								 ACIKLAMA = @bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.',
    								 BORC = @bordroTutari,
    								 DOVIZBORC = @insertedDovizBorc,
    								 TLBORC = @insertedDovizBorc,
    								 PARABIRIMI = @bordroParabirimi,
    								 ISLEMKURU = @bordroIslemKuru ,
    								 SERINO = @artmisSeriNo,
    								 CekBordro_FID = @insertedCekBordro_ID
    					WHERE KasaIslem_ID = @kasaIslem_ID;
    		END
    
    		ELSE IF (@inserted_IslemKodu = 'CK_CekTahsilBanka') or (@inserted_IslemKodu = 'CK_SenetTahsilBanka')
    		BEGIN
    
    			SELECT @bankaIslem_ID = BankaIslem_ID FROM BANKAISLEM WHERE BANKAISLEM.CekBordro_FID = @insertedCekBordro_ID;
    
    			UPDATE BANKAISLEM SET BankaKart_FID = @insertedBankaKart_FID,
    								  TARIH = @inserted_BordroTarihi,
    								  SAAT = @islemSaati,
    								  ACIKLAMA = @bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.',
    								  BORC = @bordroTutari,
    								  DOVIZBORC = @insertedDovizBorc,
    								  TLBORC = @insertedDovizBorc,
    								  PARABIRIMI = @bordroParabirimi,
    								  ISLEMKURU = @bordroIslemKuru ,
    								  SERINO = @artmisSeriNo,
    								  CekBordro_FID = @insertedCekBordro_ID
    					WHERE BankaIslem_ID = @bankaIslem_ID;
    		END
    		ELSE IF (@inserted_IslemKodu = 'CK_CekOdemeBanka') or (@inserted_IslemKodu = 'CK_SenetOdemeBanka')
    		BEGIN
    
    			SELECT @bankaIslem_ID = BankaIslem_ID FROM BANKAISLEM WHERE BANKAISLEM.CekBordro_FID = @insertedCekBordro_ID;
    
    			UPDATE BANKAISLEM SET BankaKart_FID = @insertedBankaKart_FID,
    								  TARIH = @inserted_BordroTarihi,
    								  SAAT = @islemSaati,
    								  ACIKLAMA = @bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.',
    								  ALACAK = @bordroTutari,
    								  DOVIZALACAK = @insertedDovizAlacak,
    								  TLALACAK = @insertedDovizAlacak,
    								  PARABIRIMI = @bordroParabirimi,
    								  ISLEMKURU = @bordroIslemKuru ,
    								  SERINO = @artmisSeriNo,
    								  CekBordro_FID = @insertedCekBordro_ID
    					WHERE BankaIslem_ID = @bankaIslem_ID;
    		END
    		ELSE IF (@inserted_IslemKodu = 'CK_CekOdemeKasa') OR (@inserted_IslemKodu = 'CK_SenetOdemeKasa')
    		BEGIN
    
    			SELECT @kasaIslem_ID = KasaIslem_ID FROM KASAISLEM WHERE KASAISLEM.CekBordro_FID = @insertedCekBordro_ID;
    
    			UPDATE KASAISLEM SET KasaKart_FID = @insertedKasaKart_FID,
    								 TARIH = @inserted_BordroTarihi,
    								 SAAT = @islemSaati,
    								 ACIKLAMA = @bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.',
    								 ALACAK = @bordroTutari,
    								 DOVIZALACAK = @insertedDovizAlacak,
    								 TLALACAK = @insertedDovizAlacak,
    								 PARABIRIMI = @bordroParabirimi,
    								 ISLEMKURU = @bordroIslemKuru ,
    								 SERINO = @artmisSeriNo,
    								 CekBordro_FID = @insertedCekBordro_ID
    					WHERE KasaIslem_ID = @kasaIslem_ID;
    		END
    
    	if (@insertedTLBorc <> @deletedTLBorc) or (@deletedTLAlacak <> @insertedTLAlacak)
    	if EXISTS(Select * from BAGLIPROJEDT Where IslemKodu like 'CK_%' and Belge_FID = @insertedCekBordro_ID)
    		begin
    		Update BAGLIPROJEDT
    		Set Tutar = (coalesce(inserted.BORC,0) + coalesce(inserted.ALACAK,0)) / 100 * Coalesce(Oran,0),
    		Borc = coalesce(inserted.BORC,0) / 100 * Coalesce(Oran,0), Alacak = coalesce(inserted.ALACAK,0) / 100 * Coalesce(Oran,0),
    		TLBorc = coalesce(inserted.TLBORC,0) / 100 * Coalesce(Oran,0), TLAlacak = coalesce(inserted.TLALACAK,0) / 100 * Coalesce(Oran,0)
    		From BAGLIPROJEDT
    		left join inserted on @insertedCekBordro_ID = Belge_FID
    		Where Belge_FID = @insertedCekBordro_ID and BAGLIPROJEDT.IslemKodu like 'CK_%'
    		END
    	END
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRO_After_Update.md`</small>
