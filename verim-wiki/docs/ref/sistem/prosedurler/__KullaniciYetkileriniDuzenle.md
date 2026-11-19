# __KullaniciYetkileriniDuzenle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Tek kullanıcı × firma için eksik yetkileri şablondan Yetki = 1 ile ekler (SP$YetkiGuncelle'nin hedefli hâli).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Kullanici_FID` | int |  |
| 2 | `@Firma_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md) — kolonlar: `Firma_FID, Kullanici_FID, Yetki, YetkiGrubu, YetkiKodu, YetkiSirasi`

## Okuduğu tablolar / view'lar

- [YETKISABLONU](../tablolar/YETKISABLONU.md) — kolonlar: `YetkiGrubu, YetkiKodu, YetkiSirasi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2026-04-22 15:17:37 |
| SQL·test | sistem | A | 2026-11-13 08:52:11 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash 64d4502422)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__KullaniciYetkileriniDuzenle]
    	@Kullanici_FID int,
    	@Firma_FID int
    AS
    BEGIN
    	DECLARE @yetkiSirasi VARCHAR(50)
    
    	DECLARE CRS_YetkiKontrol CURSOR FOR SELECT YetkiSirasi FROM YETKISABLONU
    	OPEN CRS_YetkiKontrol
    	FETCH NEXT FROM CRS_YetkiKontrol INTO @yetkiSirasi
    	WHILE(@@FETCH_STATUS = 0)
    	BEGIN
    		IF ((SELECT COUNT(YetkiSirasi) FROM KULLANICIYETKI WHERE Kullanici_FID = @Kullanici_FID AND Firma_FID = @Firma_FID AND YetkiSirasi = @yetkiSirasi) = 0)
    		BEGIN
    			INSERT INTO KULLANICIYETKI (Firma_FID, Kullanici_FID, Yetki, YetkiGrubu, YetkiKodu, YetkiSirasi) VALUES (
    			@Firma_FID,
    			@Kullanici_FID,
    			1,
    			(SELECT YetkiGrubu FROM YETKISABLONU WHERE YetkiSirasi = @yetkiSirasi),
    			(SELECT YetkiKodu FROM YETKISABLONU WHERE YetkiSirasi = @yetkiSirasi),
    			@YetkiSirasi)
    		END
    		FETCH NEXT FROM CRS_YetkiKontrol INTO @yetkiSirasi
    	END
    	CLOSE CRS_YetkiKontrol
    	DEALLOCATE CRS_YetkiKontrol
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__KullaniciYetkileriniDuzenle.md`</small>
