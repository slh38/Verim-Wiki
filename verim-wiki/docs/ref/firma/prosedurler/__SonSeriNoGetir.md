# __SonSeriNoGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 SP$GetLastSeriNo'nun yerel sürümü: tablo/alan/ön ek/işlem kodu için son seri numarasını bulur (FATURA, IRSALIYE, SIPARIS, CARIKART); __FaturaIslemleri kullanır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@tabloAdi` | nvarchar(30) |  |
| 2 | `@alanAdi` | nvarchar(30) |  |
| 3 | `@firstChar` | nvarchar(30) |  |
| 4 | `@IslemKodu` | nvarchar(25) |  |
| 5 | `@sonSeriNo` | nvarchar(30) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPKODU, IslemKodu`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, ISLEMKODU`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `IRSALIYENO, ISLEMKODU, Irsaliye_ID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `SERINOCHAR`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ISLEMKODU, SIPARISNO, Siparis_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__FaturaInsert](../prosedurler/__FaturaInsert.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__IrsaliyeInsert](../prosedurler/__IrsaliyeInsert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e1da1e01f4)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__SonSeriNoGetir]
    	(
    		@tabloAdi nvarchar(30),  -- hangi tabloda seri no aranacak
    		@alanAdi nvarchar(30),   -- Seri numaranın yazıldığı alan adı
    		@firstChar nvarchar(30), -- aranacak seri numarasının ilk harfi
    		@IslemKodu nvarchar(25), -- her işlem kodunun seri numarası farklı yürür
    		@sonSeriNo nvarchar(30) OUTPUT
    	)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	--- Tanımlamalar Yapılıyor---
    	DECLARE
    		@_tabloAdi nvarchar(30),
    		@_alanAdi nvarchar(30),
    		@_firstChar nvarchar(30),
    		@_IslemKodu nvarchar(25),
    		@_sonSeriNo nvarchar(30),
    		@_GirilenSonKod nvarchar(20),
    		@_YeniKod nvarchar(20),
    		@_GirilenKodUzunlugu int,
    		@_SonArtiBir INT
    
    	--- Atamalar Yapılıyor ---
    	SET @_tabloAdi = @tabloAdi
    	SET @_alanAdi = @alanAdi
    	SET @_firstChar = @firstChar
    	SET @_IslemKodu = @IslemKodu
    	SET @_GirilenKodUzunlugu = (SELECT TOP 1 SERINOCHAR FROM SECENEK)- LEN((CASE @_firstChar WHEN 'YOK' THEN '' ELSE @_firstChar END))
    
    	IF(@_tabloAdi = 'FATURA')
    	BEGIN
    		---	Belge Seri Numarası Yoksa ---
    		IF @_firstChar = 'YOK'
    		BEGIN
    			SET @_GirilenSonKod = (ISNULL((SELECT FATURANO FROM FATURA WHERE Fatura_ID = (SELECT TOP 1 Fatura_ID FROM FATURA WHERE ISLEMKODU = @IslemKodu AND FATURANO NOT LIKE '%[A-Z]%' ORDER BY Fatura_ID DESC)),0))
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = RIGHT(REPLICATE('0', @_GirilenKodUzunlugu) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    		--- Belge Seri Numarası Varsa ---
    		ELSE
    		BEGIN
    			SET @_GirilenSonKod = (SELECT ISNULL(MAX(CONVERT(INT, REPLACE(FATURANO, @firstChar, ''))),0) FROM FATURA WHERE FATURANO LIKE @_firstChar+ '%' AND ISLEMKODU=@_IslemKodu) --REPLACE((ISNULL((select ISNULL(FATURANO,'0') from FATURA where Fatura_ID = ISNULL((select top 1 MAX(Fatura_ID) from FATURA where ISLEMKODU=@_IslemKodu AND FATURANO LIKE @_firstChar+ '%'),'0')),'0')),@_firstChar,'')
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = @_firstChar + RIGHT(REPLICATE('0', @_GirilenKodUzunlugu - 1) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    	END
    	ELSE IF (@_tabloAdi = 'IRSALIYE')
    	BEGIN
    		---	Belge Seri Numarası Yoksa ---
    		IF @_firstChar = 'YOK'
    		BEGIN
    			SET @_GirilenSonKod = (ISNULL((SELECT IRSALIYENO FROM IRSALIYE WHERE Irsaliye_ID = (SELECT TOP 1 Irsaliye_ID FROM IRSALIYE WHERE ISLEMKODU = @IslemKodu AND IRSALIYENO NOT LIKE '%[A-Z]%' ORDER BY Irsaliye_ID DESC)),0))
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = RIGHT(REPLICATE('0', @_GirilenKodUzunlugu) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    		--- Belge Seri Numarası Varsa ---
    		ELSE
    		BEGIN
    			SET @_GirilenSonKod = REPLACE((ISNULL((select ISNULL(IRSALIYENO,'0') from IRSALIYE where Irsaliye_ID = ISNULL((select MAX(Irsaliye_ID) from IRSALIYE where ISLEMKODU=@_IslemKodu AND IRSALIYENO LIKE @_firstChar+ '%'),'0')),'0')),@_firstChar,'')
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = @_firstChar + RIGHT(REPLICATE('0', @_GirilenKodUzunlugu - 1) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    	END
    	ELSE IF (@_tabloAdi = 'CARIKART')
    	BEGIN
    		---	Belge Seri Numarası Yoksa ---
    		IF @_firstChar = 'YOK'
    		BEGIN
    			SET @_GirilenSonKod = (ISNULL((SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = (SELECT MAX(CariKart_ID) FROM CARIKART WHERE HESAPKODU NOT LIKE '%[A-Z]%' AND IslemKodu = @_IslemKodu)),0))
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = RIGHT(REPLICATE('0', @_GirilenKodUzunlugu) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    		--- Belge Seri Numarası Varsa ---
    		ELSE
    		BEGIN
    			SET @_GirilenSonKod = REPLACE((ISNULL((SELECT ISNULL(HESAPKODU,'0') FROM CARIKART WHERE CariKart_ID = ISNULL((SELECT MAX(CariKart_ID) from CARIKART where HESAPKODU LIKE @_firstChar+ '%' AND IslemKodu = @_IslemKodu),'0')),'0')),@_firstChar,'')
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = @_firstChar + RIGHT(REPLICATE('0', @_GirilenKodUzunlugu - 1) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    	END
    	ELSE IF (@_tabloAdi = 'SIPARIS')
    	BEGIN
    		---	Belge Seri Numarası Yoksa ---
    		IF @_firstChar = 'YOK'
    		BEGIN
    			SET @_GirilenSonKod = (ISNULL((SELECT SIPARISNO FROM SIPARIS WHERE Siparis_ID = (SELECT MAX(Siparis_ID) FROM SIPARIS WHERE SIPARISNO NOT LIKE '%[A-Z]%' AND IslemKodu = @_IslemKodu)),0))
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = RIGHT(REPLICATE('0', @_GirilenKodUzunlugu) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    		--- Belge Seri Numarası Varsa ---
    		ELSE
    		BEGIN
    			SET @_GirilenSonKod = REPLACE((ISNULL((SELECT ISNULL(SIPARISNO,'0') FROM SIPARIS WHERE Siparis_ID = ISNULL((SELECT MAX(Siparis_ID) from SIPARIS where SIPARISNO LIKE @_firstChar+ '%' AND IslemKodu = @_IslemKodu),'0')),'0')),@_firstChar,'')
    			SET @_SonArtiBir = (SELECT CONVERT(INT, @_GirilenSonKod) + 1)
    
    			SET @_YeniKod = @_firstChar + RIGHT(REPLICATE('0', @_GirilenKodUzunlugu - 1) + CAST(@_SonArtiBir AS NVARCHAR(10)), @_GirilenKodUzunlugu)
    		END
    	END
    	SET @sonSeriNo = @_YeniKod
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SonSeriNoGetir.md`</small>
