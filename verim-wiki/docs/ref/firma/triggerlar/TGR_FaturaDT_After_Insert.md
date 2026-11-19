# TGR_FaturaDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırı eklenince faturanın otomatik irsaliyesini oluşturur/bağlar, stok kartı toplamlarını ve İndirim-Masraf-Hizmet bakiyesini günceller.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Açıklama

## Ne yapar

`Context_Info = 0x55555` ise atlanır. Tek satır varsayar.

1. **Otomatik irsaliye:** Faturaya bağlı IRSALIYE yoksa, satır irsaliyeden gelmiyorsa ve fatura FF (fiyat farkı) / emanet / konsinye değilse:
    - İrsaliye no: `FATURA.YeniIrsaliyeNO` doluysa o, değilse `SP$FindnonNumericPartOfSeriNo` + `SP$GetLastSeriNo('IRSALIYE','IRSALIYENO', …)`.
    - Fatura başlığından kopyalanarak `IRSALIYE` eklenir: ISLEMKODU = FT→IR karşılığı, `HAREKETTURU = 0`, `DRM = 'F'` (faturalandı).
2. Satır FT_* ise `FATURADT.Irsaliye_FID`'yi bu irsaliyeye bağlar, `InsertTriggerProcCalisti = 2` yapar.
3. **STOKKART:** `GIREN`, `CIKAN`, `GirenMiktarToplam`, `CikanMiktarToplam`, `AlisMiktari` (satış iadesi hariç), `DovizToplamMaliyet` (alış/müstahsil), `AlinanKonsinye`/`VerilenKonsinye` (konsinye/emanet), `Kalite` (KaliteBilgisi=1 ise).
4. **INDMASHIZ:** Satır bir indirim/masraf/hizmet kartına bağlıysa alışta BORC'a, satışta ALACAK'a `STOKDOVIZEDERI` eklenir.

## İşlem kodu eşlemesi (FT → IR)

| Fatura | Otomatik irsaliye |
|---|---|
| FT_Alis | IR_Alis |
| FT_Satis, FT_SatisIK, FT_Ihracat | IR_Satis |
| FT_AlisIade | IR_AlisIade |
| FT_SatisIade | IR_SatisIade |
| FT_Mustahsil | IR_Mustahsil |
| FT_AlisIK | **eşleşmiyor** (koşulda değişken hatası: `@yeniIrsaliye_IslemKodu = 'IR_AlisIK'`) — irsaliye ISLEMKODU NULL kalır |

## Dikkat

- Çok satırlı INSERT'te yalnızca bir satır stoğa işlenir.
- `SP$FaturaAfterInsertTriggerYerine` aynı mantığın SP versiyonudur (trigger'ı atlayıp sonradan toplu çalıştırmak için).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `InsertTriggerProcCalisti, Irsaliye_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, MASRAF, NETALACAK, NETBORC, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AlinanKonsinye, AlisMiktari, CIKAN, CikanMiktarToplam, DovizToplamMaliyet, GIREN, GirenMiktarToplam, Kalite, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, FATURANO, Fatura_ID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, MASRAF, NETALACAK, NETBORC, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI, TLALACAK, TLBORC` …

## Çağırdığı prosedür / fonksiyonlar

[SP$FindnonNumericPartOfSeriNo](../prosedurler/SP$FindnonNumericPartOfSeriNo.md), [SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-09-30 18:36:15 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-05-11 17:21:01 |
| eTic·Adım | eticaret | A | 2026-04-17 10:29:45 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash e22b8fb2a9)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FaturaDT_After_Insert]
       ON  [dbo].[FATURADT]
       AFTER INSERT
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    	DECLARE @IRSALIYENO							varchar(20),
    			@Inserted_ISLEMKODU					varchar(25),
    			@DRM								varchar(1),
    			@Inserted_FaturaDT_ID				int,
    			@Inserted_Fatura_FID				int,
    			@Irsaliye_FID						int,
    			@inserted_SiparisDT_FID				int,
    			@inserted_SiparisDT_FID2			int,
    			@Inserted_FaturaDT_Is_Irsaliyeden	bit,
    			@fatura_ISLEMKODU					varchar(25),
    			@inserted_Fatura_ID					int,
    			@irsaliye_HAREKETTURU				smallint,
    			@fatura_FaturaNo					varchar(25),
    			@yeniIrsaliye_IslemKodu				varchar(25),
    			@unNumericPart_ch					varchar(25),
    			@insertedStokKart_FID				int,
    			@insertedGirenMiktar				DECIMAL(18,6),
    			@insertedCikanMiktar				DECIMAL(18,6),
    			@sonSatisFiyati						DECIMAL(18,6),
    			@sonAlisFiyati						DECIMAL(18,6),
    			@sonIslemTarihi						DATETIME,
    			@inserted_TURU						varchar(10),
    			@inserted_IndMasHiz_FID				int,
    			@inserted_StokDovizEderi			DECIMAL(18,6),
    			@Inserted_KonsinyeFaturaDT_FID		int,
    			@toplamMiktar						DECIMAL(18,6),
    			@konsinyeGiren						DECIMAL(18,6),
    			@konsinyeCikan						DECIMAL(18,6),
    			@KonsinyeFaturaDT_REFCARP			DECIMAL(18,6),
    			@KonsinyeFaturaDT_MIKTARI			DECIMAL(18,6),
    			@insertedDovizToplamMaliyet			DECIMAL(18,6),
    			@maliyet							DECIMAL(18,6),
    			@insertedYeniIrsaliyeNo				varchar(20);
    
    	SELECT  @inserted_SiparisDt_FID				= SiparisDT_FID,
    			@inserted_SiparisDt_FID2			= SiparisDT_FID2,
    			@Inserted_FaturaDT_ID				= FaturaDT_ID,
    			@inserted_Fatura_ID					= FaturaDT_ID,
    			@Inserted_Fatura_FID				= Fatura_FID,
    			@Inserted_ISLEMKODU					= ISLEMKODU,
    			@Inserted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    			@Irsaliye_FID						= Irsaliye_FID,
    			@insertedStokKart_FID				= StokKart_FID,
    			@insertedGirenMiktar				= GIRENMIKTAR,
    			@insertedCikanMiktar				= CIKANMIKTAR,
    			@inserted_IndMasHiz_FID				= IndMasHiz_FID,
    			@inserted_TURU						= TURU,
    			@inserted_StokDovizEderi			= COALESCE(STOKDOVIZEDERI, 0),
    			@Inserted_KonsinyeFaturaDT_FID		= KonsinyeFaturaDT_FID,
    			@insertedDovizToplamMaliyet			= COALESCE(DVZTOPLAMMALIYET, 0)
    		FROM inserted;
    
    	DECLARE @sonSeriNo nvarchar(25), @artmisSeriNo nvarchar(25);
    
    	SELECT  @Irsaliye_FID			= MAX(Irsaliye_ID) FROM IRSALIYE WHERE Fatura_FID = @Inserted_Fatura_FID;
    	SELECT  @irsaliye_HAREKETTURU	= MAX(HAREKETTURU) FROM IRSALIYE WHERE Fatura_FID = @Inserted_Fatura_FID;
    
    	SELECT  @fatura_IslemKodu		= ISLEMKODU,
    			@fatura_FaturaNo		= FATURANO,
    			@insertedYeniIrsaliyeNo = YeniIrsaliyeNO
    		  FROM FATURA WHERE Fatura_ID = @Inserted_Fatura_FID;
    
    	if @fatura_IslemKodu = 'FT_Alis' or @yeniIrsaliye_IslemKodu = 'IR_AlisIK'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Alis'
    	ELSE IF @fatura_IslemKodu = 'FT_Satis' or @fatura_IslemKodu = 'FT_SatisIK' or @fatura_IslemKodu = 'FT_Ihracat'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Satis'
    	if @fatura_IslemKodu = 'FT_AlisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_AlisIade'
    	ELSE IF @fatura_IslemKodu = 'FT_SatisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_SatisIade'
    	ELSE IF @fatura_IslemKodu = 'FT_Mustahsil'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Mustahsil'
    
    
    	-- Eğer bu kayıt Fatura tarafından yapılmış ise (Fatura kaydedilirken Irsaliye otomatik oluşuyor)
    	-- O irsaliyenin Fatura_FID si var demektir, Bu kayıdın Fatura_FID'si ile Otomatik oluşan irsaliyenin Fatura_FID'si aynı
    	-- Bu durumda bu kayıdın Irsaliye_ID si bulduğumuz Irsaliye_ID dir. Ve İşlem kodu eğer Fatura dan geliyor ise İrsaliye
    	-- oluşmuş demektir ve bu kayıdı irsaliye master tablosuna bağlayabiliriz...
    
    	IF (@Irsaliye_FID IS NULL) and (@Inserted_FaturaDT_Is_Irsaliyeden = 0) and (@fatura_IslemKodu <> 'FT_VerilenFF') and (@fatura_IslemKodu <> 'FT_AlinanFF') and (@fatura_IslemKodu <> 'IR_EmanetGiris')  and (@fatura_IslemKodu <> 'IR_EmanetCikis') and (@Inserted_KonsinyeFaturaDT_FID is null)
    	BEGIN
    		IF (@insertedYeniIrsaliyeNo is null) OR (@insertedYeniIrsaliyeNo = '')
    		BEGIN
    			EXEC DBO.SP$FindnonNumericPartOfSeriNo @fatura_FaturaNo, @unNumericPart_ch OUT
    			EXEC DBO.SP$GetLastSeriNo 'IRSALIYE', 'IRSALIYENO', @unNumericPart_ch, @yeniIrsaliye_IslemKodu, @sonSeriNo OUT
    
    			SET @IRSALIYENO = @sonSeriNo;
    		END
    		ELSE IF (@insertedYeniIrsaliyeNo is not null) OR (@insertedYeniIrsaliyeNo <> '')
    			SET @IRSALIYENO = @insertedYeniIrsaliyeNo;
    
    
    		INSERT INTO IRSALIYE (Fatura_FID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    							  MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    							  TEVKIFAT_KDVSI, TEVKIFAT,  HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    							  DONEMNO, ISLEMKODU, IRSALIYENO, HAREKETTURU, DRM, GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID)
    
    		SELECT @Inserted_Fatura_FID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    			   MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    			   TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    			   DONEMNO, @yeniIrsaliye_IslemKodu, @IRSALIYENO, 0, 'F', GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID
    		FROM FATURA WHERE Fatura_ID = @Inserted_Fatura_FID;
    
    		SELECT  @Irsaliye_FID = MAX(Irsaliye_ID) FROM IRSALIYE WHERE (Fatura_FID = @Inserted_Fatura_FID) and (IRSALIYENO = @IRSALIYENO);
    	END;
    
    	IF  @Inserted_ISLEMKODU = 'FT_Satis' or
    		@Inserted_ISLEMKODU = 'FT_Ihracat' or
    		@Inserted_ISLEMKODU = 'FT_Alis' or
    		@Inserted_ISLEMKODU = 'FT_SatisIK' or
    		@Inserted_ISLEMKODU = 'FT_AlisIK' or
    		@Inserted_ISLEMKODU = 'FT_AlisIade' or
    		@Inserted_ISLEMKODU = 'FT_SatisIade' or
    		@Inserted_ISLEMKODU = 'FT_Mustahsil'
    	BEGIN
    		SET Context_Info 0x55555;
    		UPDATE FATURADT Set Irsaliye_FID = @Irsaliye_FID, InsertTriggerProcCalisti = 2 WHERE (FaturaDT_ID = @Inserted_FaturaDT_ID) AND (IS_IRSALIYEDEN <> 1)
    		SET Context_Info 0x;
    	END
    
    	UPDATE STOKKART SET GIREN				= coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    						CIKAN				= coalesce(CIKAN, 0) + coalesce(@insertedCikanMiktar, 0),
    						AlisMiktari			= CASE WHEN (@Inserted_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0) else AlisMiktari end,
    						GirenMiktarToplam	= COALESCE(GirenMiktarToplam, 0) + coalesce(@insertedGirenMiktar, 0),
    						CikanMiktarToplam	= COALESCE(CikanMiktarToplam, 0) + coalesce(@insertedCikanMiktar, 0),
    						DovizToplamMaliyet	= CASE WHEN ((@Inserted_ISLEMKODU = 'FT_Alis') OR (@Inserted_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) + COALESCE(@insertedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    						AlinanKonsinye		= CASE WHEN ((@Inserted_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Inserted_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    						VerilenKonsinye		= CASE WHEN ((@Inserted_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Inserted_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    						Kalite				= CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end
    	WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    
    	IF (@inserted_IndMasHiz_FID is not null)
    	BEGIN
    			IF (@Inserted_ISLEMKODU = 'FT_Alis') or (@Inserted_ISLEMKODU = 'FT_SatisIade') or (@Inserted_ISLEMKODU = 'FT_AlisIK')
    			begin
    				UPDATE INDMASHIZ
    				SET BORC = coalesce(BORC, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    			IF (@Inserted_ISLEMKODU = 'FT_Satis') or (@Inserted_ISLEMKODU = 'FT_AlisIade') or (@Inserted_ISLEMKODU = 'FT_SatisIK') or (@Inserted_ISLEMKODU = 'FT_Ihracat')
    			begin
    				UPDATE INDMASHIZ
    				SET ALACAK	= coalesce(ALACAK, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    	END
    
    		------------------------------------------------------------------------------------------------------------------------
    		-- SET NOCOUNT ON added to prevent extra result sets from
    		-- interfering with SELECT statements.
    END;
    
    SET NOCOUNT OFF;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FaturaDT_After_Insert.md`</small>
