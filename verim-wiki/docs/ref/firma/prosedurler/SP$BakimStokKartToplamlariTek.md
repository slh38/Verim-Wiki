# SP$BakimStokKartToplamlariTek

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SP$BakimStokKartToplamlari'nın tek stok hâli; fatura silme (__TabloSil) ve yerel prosedürler çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, AlisMiktari, CIKAN, CIKAN2, DovizToplamMaliyet, GIREN, GIREN2, Kalite, SATISFIYATI, SonHareketTarihi, Upt_Flg, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, ISLEMKODU, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, REFCARP, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md)

## Bu nesneyi kullananlar

[__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__TabloSil](../prosedurler/__TabloSil.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | B | 2026-11-04 17:03:14 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | B | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | C | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:44 |
| Ürt·Zelmira | uretim | C | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | B | 2026-10-06 23:36:00 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, eTic·Adım, Ürt·Elitra  (hash 515fc5b694)"

    ````sql
    CREATE PROC [dbo].[SP$BakimStokKartToplamlariTek]
    (
    	@stokKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @toplamGiren	DECIMAL(18,6),
    		@toplamCikan	DECIMAL(18,6),
    		@toplamAlis		DECIMAL(18,6),
    		@toplamGiren2	DECIMAL(18,6),
    		@toplamCikan2	DECIMAL(18,6),
    		@alisMaliyet	DECIMAL(18,6),
    		@satisMaliyet	DECIMAL(18,6),
    		@ortMaliyet		DECIMAL(18,6),
    		@toplamGirisMaliyeti DECIMAL(18,6),
    		@sonHareketTarihi datetime;
    
    	SET @sonHareketTarihi = NULL;
    	SET @alisMaliyet = NULL;
    	SET @satisMaliyet = NULL;
    	SET @toplamGirisMaliyeti = NULL;
    
    	SELECT TOP(1) @sonHareketTarihi = ISLEMTARIHI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE StokKart_FID = @stokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @alisMaliyet = DVZBIRIMMALIYETI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @satisMaliyet = DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Satis')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	--SELECT @ortMaliyet = SUM(DVZTOPLAMMALIYET) / SUM(CIKANMIKTAR)
    	--	FROM View_STOKHAREKETLERI
    	--	WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    	--			( (ISLEMKODU = 'FT_Alis') OR
    	--			  (ISLEMKODU = 'FT_Mustahsil') OR
    	--			  (ISLEMKODU = 'ST_Devir')
    	--			)
    
    	SELECT @toplamGirisMaliyeti = SUM(DVZTOPLAMMALIYET)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZTOPLAMMALIYET, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris')
    				)
    
    	SELECT	@toplamGiren = SUM(GIRENMIKTAR),
    			@toplamCikan = SUM(CIKANMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi' and ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	SELECT	@toplamAlis	 = SUM(GIRENMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')AND
    				(ISLEMKODU <> 'FT_SatisIade') and (ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet	= @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 1
    			WHERE StokKart_ID = @StokKart_ID AND (Upt_Flg = 1)
    
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet  = @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 2
    			WHERE StokKart_ID = @StokKart_ID AND ((Upt_Flg = 0) OR (Upt_Flg = 2));
    
    	EXEC	[dbo].[__StokAktarimKontrol] @StokKart_ID = @StokKart_ID
    END
    ````

??? note "Sürüm B — Rest·Altın, Topt·V8, Ürt·Brango  (hash ab2b89056e)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$BakimStokKartToplamlariTek]
    (
    	@stokKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @toplamGiren	DECIMAL(18,6),
    		@toplamCikan	DECIMAL(18,6),
    		@toplamAlis		DECIMAL(18,6),
    		@toplamGiren2	DECIMAL(18,6),
    		@toplamCikan2	DECIMAL(18,6),
    		@alisMaliyet	DECIMAL(18,6),
    		@satisMaliyet	DECIMAL(18,6),
    		@ortMaliyet		DECIMAL(18,6),
    		@toplamGirisMaliyeti DECIMAL(18,6),
    		@sonHareketTarihi datetime;
    
    	SET @sonHareketTarihi = NULL;
    	SET @alisMaliyet = NULL;
    	SET @satisMaliyet = NULL;
    	SET @toplamGirisMaliyeti = NULL;
    
    	SELECT TOP(1) @sonHareketTarihi = ISLEMTARIHI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE StokKart_FID = @stokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @alisMaliyet = DVZBIRIMMALIYETI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris') OR (ISLEMKODU='ST_FasondanCekilen')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @satisMaliyet = DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Satis')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	--SELECT @ortMaliyet = SUM(DVZTOPLAMMALIYET) / SUM(CIKANMIKTAR)
    	--	FROM View_STOKHAREKETLERI
    	--	WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    	--			( (ISLEMKODU = 'FT_Alis') OR
    	--			  (ISLEMKODU = 'FT_Mustahsil') OR
    	--			  (ISLEMKODU = 'ST_Devir')
    	--			)
    
    	SELECT @toplamGirisMaliyeti = SUM(DVZTOPLAMMALIYET)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZTOPLAMMALIYET, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris') OR (ISLEMKODU='ST_FasondanCekilen')
    				)
    
    	SELECT	@toplamGiren = SUM(GIRENMIKTAR),
    			@toplamCikan = SUM(CIKANMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi' and ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	SELECT	@toplamAlis	 = SUM(GIRENMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')AND
    				(ISLEMKODU <> 'FT_SatisIade') and (ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet	= @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 1
    			WHERE StokKart_ID = @StokKart_ID AND (Upt_Flg = 1)
    
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet  = @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 2
    			WHERE StokKart_ID = @StokKart_ID AND ((Upt_Flg = 0) OR (Upt_Flg = 2));
    
    END
    ````

??? note "Sürüm C — eTic·DBMob, Ürt·Zelmira  (hash e9777143ed)"

    ````sql
    
    
    CREATE PROC [SP$BakimStokKartToplamlariTek]
    (
    	@stokKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @toplamGiren	DECIMAL(18,6),
    		@toplamCikan	DECIMAL(18,6),
    		@toplamAlis		DECIMAL(18,6),
    		@toplamGiren2	DECIMAL(18,6),
    		@toplamCikan2	DECIMAL(18,6),
    		@alisMaliyet	DECIMAL(18,6),
    		@satisMaliyet	DECIMAL(18,6),
    		@ortMaliyet		DECIMAL(18,6),
    		@toplamGirisMaliyeti DECIMAL(18,6),
    		@sonHareketTarihi datetime;
    
    	SET @sonHareketTarihi = NULL;
    	SET @alisMaliyet = NULL;
    	SET @satisMaliyet = NULL;
    	SET @toplamGirisMaliyeti = NULL;
    
    	SELECT TOP(1) @sonHareketTarihi = ISLEMTARIHI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE StokKart_FID = @stokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @alisMaliyet = DVZBIRIMMALIYETI
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	SELECT TOP(1) @satisMaliyet = DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Satis')
    				)
    		ORDER BY ISLEMTARIHI DESC
    
    	--SELECT @ortMaliyet = SUM(DVZTOPLAMMALIYET) / SUM(CIKANMIKTAR)
    	--	FROM View_STOKHAREKETLERI
    	--	WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    	--			( (ISLEMKODU = 'FT_Alis') OR
    	--			  (ISLEMKODU = 'FT_Mustahsil') OR
    	--			  (ISLEMKODU = 'ST_Devir')
    	--			)
    
    	SELECT @toplamGirisMaliyeti = SUM(DVZTOPLAMMALIYET)
    		FROM View_STOKHAREKETLERI_KISA
    		WHERE  (StokKart_FID = @StokKart_ID) AND (COALESCE(DVZTOPLAMMALIYET, 0) <> 0) AND
    				( (ISLEMKODU = 'FT_Alis') OR
    				  (ISLEMKODU = 'FT_Mustahsil') OR
    				  (ISLEMKODU = 'ST_Devir') OR
    				  (ISLEMKODU = 'ST_MalSayimi') OR
    				  (ISLEMKODU = 'ST_UretimGiris')
    				)
    
    	SELECT	@toplamGiren = SUM(GIRENMIKTAR),
    			@toplamCikan = SUM(CIKANMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi' and ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	SELECT	@toplamAlis	 = SUM(GIRENMIKTAR)
    		FROM View_STOKHAREKETLERI_KISA WHERE StokKart_FID = @StokKart_ID AND
    				(ISLEMKODU <> 'ST_DepoTransferi')AND
    				(ISLEMKODU <> 'FT_SatisIade') and (ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet	= @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 1
    			WHERE StokKart_ID = @StokKart_ID AND (Upt_Flg = 1)
    
    
    	UPDATE STOKKART SET GIREN		= @toplamGiren,
    						CIKAN		= @toplamCikan,
    						AlisMiktari	= @toplamAlis,
    						GIREN2		= @toplamGiren2,
    						CIKAN2		= @toplamCikan2,
    						AlinanKonsinye	= (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    						VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    						Kalite		= (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')),
    						ALISFIYATI  = (case when COALESCE(@alisMaliyet, 0) = 0 then NULL else @alisMaliyet end),
    						SATISFIYATI = (case when COALESCE(@satisMaliyet, 0) = 0 then NULL else @satisMaliyet end),
    						DovizToplamMaliyet  = @toplamGirisMaliyeti,
    						SonHareketTarihi = @sonHareketTarihi,
    						Upt_Flg		= 2
    			WHERE StokKart_ID = @StokKart_ID AND ((Upt_Flg = 0) OR (Upt_Flg = 2));
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimStokKartToplamlariTek.md`</small>
