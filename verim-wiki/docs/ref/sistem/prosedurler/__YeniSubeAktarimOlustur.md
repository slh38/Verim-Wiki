# __YeniSubeAktarimOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 İlk şubenin __SUBEBILGI satırlarını yeni şube için Durumu = 0 olarak kopyalar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SubeId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__SUBEBILGI](../tablolar/__SUBEBILGI.md) — kolonlar: `Durumu, IslemKodu, MerkezTablo_ID, Sube_FID, TabloAdi`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__SubeAfterInsert](../triggerlar/__SubeAfterInsert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2019-12-11 09:08:58 |
| SQL·test | sistem | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis  (hash fc7f114cf2)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__YeniSubeAktarimOlustur]
    	@SubeId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @Idler TABLE
    	(
    		Id INT IDENTITY,
    		IslemBilgiId INT
    	)
    
    	INSERT INTO @Idler SELECT SubeBilgi_ID FROM __SUBEBILGI WHERE Sube_FID = (SELECT MIN(Sube_FID) FROM __SUBEBILGI)
    
    	WHILE((SELECT COUNT(Id) FROM @Idler) > 0)
    	BEGIN
    		INSERT INTO __SUBEBILGI (Sube_FID, TabloAdi, MerkezTablo_ID, IslemKodu, Durumu) VALUES
    		(
    			(@SubeId),
    			(SELECT TOP 1 TabloAdi FROM __SUBEBILGI WHERE SubeBilgi_ID = (SELECT TOP 1 IslemBilgiId FROM @Idler)),
    			(SELECT TOP 1 MerkezTablo_ID FROM __SUBEBILGI WHERE SubeBilgi_ID = (SELECT TOP 1 IslemBilgiId FROM @Idler)),
    			(SELECT TOP 1 IslemKodu FROM __SUBEBILGI WHERE SubeBilgi_ID = (SELECT TOP 1 IslemBilgiId FROM @Idler)),
    			0
    		)
    
    		DELETE TOP (1) @Idler
    	END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__YeniSubeAktarimOlustur.md`</small>
