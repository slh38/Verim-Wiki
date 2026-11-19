# SP$FaturaIrsaliyesiOlustur

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Bir faturanın otomatik irsaliyesi yoksa oluşturur (SP$GetLastSeriNo ile numara verir) ve satırlarını ona bağlar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_ID` | int |  |

## Açıklama

Parametre: `@fatura_ID`. FT→IR işlem kodu eşlemesi `TGR_FaturaDT_After_Insert` ile aynıdır. Fatura başlığından kopyalanarak IRSALIYE eklenir. Çağıran: `SP$FisStokToplamlari` (fatura modu).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Irsaliye_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, MASRAF, NETALACAK, NETBORC, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI` …

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, Fatura_ID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, MASRAF, NETALACAK, NETBORC, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI, TLALACAK, TLBORC, TOPLAM` …

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Bu nesneyi kullananlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6587b3443c)"

    ````sql
    
    CREATE PROC [dbo].[SP$FaturaIrsaliyesiOlustur]
    (
    	@fatura_ID int
    )
    AS
    BEGIN
    
    	DECLARE @fatura_IslemKodu			varchar(25),
    			@yeniIrsaliye_IslemKodu		varchar(25),
    			@IrsaliyeSeriNo				nvarchar(25),
    			@artmisSeriNo				nvarchar(25),
    			@Irsaliye_FID				int,
    			@IrsaliyeEkle				bit,
    			@fatura_FaturaNo			varchar(25),
    			@sonSeriNo					varchar(25),
    			@unNumericPart_ch			varchar(25);
    
    	SELECT  @fatura_IslemKodu	= ISLEMKODU,
    			@IrsaliyeSeriNo		= YeniIrsaliyeNO From FATURA Where Fatura_ID = @fatura_ID;
    	SELECT  @Irsaliye_FID		= MAX(Irsaliye_ID) FROM IRSALIYE WHERE Fatura_FID = @fatura_ID;
    
    	IF EXISTS (Select FaturaDT_ID From FATURADT Where IS_IRSALIYEDEN = 0
    					and Irsaliye_FID is null
    					and KonsinyeFaturaDT_FID is null
    					and Fatura_FID = @fatura_ID)
    		SET @IrsaliyeEkle = 1 else SET @IrsaliyeEkle = 0
    
    	SET @yeniIrsaliye_IslemKodu = ''
    
    	if @fatura_IslemKodu = 'FT_Alis' or @yeniIrsaliye_IslemKodu = 'IR_AlisIK'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Alis'
    
    	IF @fatura_IslemKodu = 'FT_Satis' or @fatura_IslemKodu = 'FT_SatisIK' or @fatura_IslemKodu = 'FT_Ihracat'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Satis'
    
    	if @fatura_IslemKodu = 'FT_AlisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_AlisIade'
    
    	IF @fatura_IslemKodu = 'FT_SatisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_SatisIade'
    
    	IF @fatura_IslemKodu = 'FT_Mustahsil'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Mustahsil'
    
    
    	IF @IrsaliyeEkle = 1 and @yeniIrsaliye_IslemKodu <> ''
    	BEGIN
    
    		if Coalesce(@IrsaliyeSeriNo,'') = ''
    		begin
    			---EXEC DBO.SP$FindnonNumericPartOfSeriNo @fatura_FaturaNo, @unNumericPart_ch OUT
    			-- @unNumericPart_ch ilgili seri tespiti.
    			EXEC DBO.SP$GetLastSeriNo 'IRSALIYE', 'IRSALIYENO', '', @yeniIrsaliye_IslemKodu, @sonSeriNo OUT
    			SET @IrsaliyeSeriNo = @sonSeriNo;
    		end;
    
    	INSERT INTO IRSALIYE (Fatura_FID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    				MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    				TEVKIFAT_KDVSI, TEVKIFAT,  HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    				DONEMNO, ISLEMKODU, IRSALIYENO, HAREKETTURU, DRM, GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID)
    
    	SELECT @fatura_ID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    			MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    			TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    			DONEMNO, @yeniIrsaliye_IslemKodu, @IrsaliyeSeriNo, 0, 'F', GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID
    	FROM FATURA WHERE Fatura_ID = @fatura_ID;
    
    	SELECT  @Irsaliye_FID = MAX(Irsaliye_ID) FROM IRSALIYE WHERE (Fatura_FID = @fatura_ID);
    
    	SET Context_Info 0x55555;
    		UPDATE FATURADT
    		Set Irsaliye_FID = @Irsaliye_FID
    		WHERE Fatura_FID = @fatura_ID
    			and IS_IRSALIYEDEN <> 1
    			and KonsinyeFaturaDT_FID is null
    	SET Context_Info 0x;
    
    	END;
    
    		SET Context_Info 0x55555;
    		UPDATE IRSALIYE
    		SET Fatura_FID = @fatura_ID, DRM = 'F'
    		WHERE Irsaliye_ID in(Select Irsaliye_FID from FATURADT where Fatura_FID = @fatura_ID)
    		and (Fatura_FID is null or Coalesce(DRM,'') = '')
    		SET Context_Info 0x;
    
    END;
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FaturaIrsaliyesiOlustur.md`</small>
