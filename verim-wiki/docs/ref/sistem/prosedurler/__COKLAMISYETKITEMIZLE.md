# __COKLAMISYETKITEMIZLE

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Bir firmada her kullanıcının çift yetki satırlarını siler; her çalıştırmada grup başına yalnız bir kopya (en büyük ID) silinir.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FirmaId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md)

## Okuduğu tablolar / view'lar

- [KULLANICI](../tablolar/KULLANICI.md) — kolonlar: `Kullanici_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2026-04-06 23:37:29 |
| SQL·test | sistem | A | 2026-11-13 08:52:10 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash 86c5404a21)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__COKLAMISYETKITEMIZLE]
    	@FirmaId INT
    AS
    BEGIN
    	DECLARE @KullaniciId INT
    	DECLARE CRS_YetkiTemizle CURSOR FOR
    		SELECT Kullanici_ID FROM KULLANICI
    	OPEN CRS_YetkiTemizle
    	FETCH NEXT FROM CRS_YetkiTemizle INTO @KullaniciId
    	WHILE @@FETCH_STATUS = 0
    	BEGIN
    
    		DELETE FROM KULLANICIYETKI WHERE KullaniciYetki_ID IN (
    			SELECT MAX(KullaniciYetki_ID) FROM KULLANICIYETKI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId GROUP BY YetkiSirasi HAVING COUNT(YetkiSirasi) > 1
    		)
    
    		FETCH NEXT FROM CRS_YetkiTemizle INTO @KullaniciId
    	END
    	CLOSE CRS_YetkiTemizle
    	DEALLOCATE CRS_YetkiTemizle
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__COKLAMISYETKITEMIZLE.md`</small>
