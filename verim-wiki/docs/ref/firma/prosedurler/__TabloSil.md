# __TabloSil

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Fatura/irsaliye silme: satırları WHILE(COUNT > 0) + READPAST döngüsüyle siler (kilitli satırda sonsuz döngü riski), sonra başlığı siler ve FATURADT_DEL'den stokları bulup SP$BakimStokKartToplamlariTek çalıştırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@TABLOADI` | varchar(30) |  |
| 2 | `@TABLOID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md)
- [FATURADT](../tablolar/FATURADT.md)
- [IRSALIYE](../tablolar/IRSALIYE.md)

## Okuduğu tablolar / view'lar

- [FATURADT_DEL](../tablolar/FATURADT_DEL.md) — kolonlar: `Fatura_FID, Irsaliye_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c494f0aecb)"

    ````sql
    CREATE PROCEDURE [dbo].[__TabloSil]
    	@TABLOADI varchar(30),
    	@TABLOID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	IF(@TABLOADI='FATURA')
    	BEGIN
    		WHILE((SELECT COUNT(*) FROM FATURADT with(nolock) WHERE Fatura_FID=@TABLOID)>0)
    		BEGIN
    			DELETE FATURADT with (readpast) WHERE Fatura_FID=@TABLOID
    		END
    
    		DELETE FATURA with (readpast) WHERE Fatura_ID=@TABLOID
    
    		DECLARE @StokKart_FID int
    		DECLARE CRS_FATURADT CURSOR FOR
    		select StokKart_FID from FATURADT_DEL where Fatura_FID=@TABLOID group by StokKart_FID
    		OPEN CRS_FATURADT
    		FETCH NEXT FROM CRS_FATURADT INTO @StokKart_FID
    		WHILE @@FETCH_STATUS =0
    			BEGIN
    				EXEC	[dbo].[SP$BakimStokKartToplamlariTek] @stokKart_ID = @StokKart_FID
    				FETCH NEXT FROM CRS_FATURADT INTO @StokKart_FID
    			END
    		CLOSE CRS_FATURADT
    		DEALLOCATE CRS_FATURADT
    	END
    	ELSE IF(@TABLOADI='IRSALIYE')
    	BEGIN
    		WHILE((SELECT COUNT(*) FROM FATURADT with(nolock) WHERE Irsaliye_FID=@TABLOID)>0)
    		BEGIN
    			DELETE FATURADT with (readpast) WHERE Irsaliye_FID=@TABLOID
    		END
    
    		DELETE IRSALIYE with (readpast) WHERE Irsaliye_ID=@TABLOID
    
    		DECLARE CRS_IRSALIYEDT CURSOR FOR
    		select StokKart_FID from FATURADT_DEL where Irsaliye_FID=@TABLOID group by StokKart_FID
    		OPEN CRS_IRSALIYEDT
    		FETCH NEXT FROM CRS_IRSALIYEDT INTO @StokKart_FID
    		WHILE @@FETCH_STATUS =0
    			BEGIN
    				EXEC	[dbo].[SP$BakimStokKartToplamlariTek] @stokKart_ID = @StokKart_FID
    				FETCH NEXT FROM CRS_IRSALIYEDT INTO @StokKart_FID
    			END
    		CLOSE CRS_IRSALIYEDT
    		DEALLOCATE CRS_IRSALIYEDT
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TabloSil.md`</small>
