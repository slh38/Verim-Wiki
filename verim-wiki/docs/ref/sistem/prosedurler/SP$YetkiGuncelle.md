# SP$YetkiGuncelle

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> YETKISABLONU'ndaki her yetkiyi, yetkisi olan her kullanıcı × firmaya eksikse 'True' (izinli) olarak ekler. Üç iç içe imleç; yeni yetkiler herkese açık gelir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md) — kolonlar: `Firma_FID, KullaniciGrubu_FID, Kullanici_FID, Yetki, YetkiGrubu, YetkiKodu, YetkiSirasi`

## Okuduğu tablolar / view'lar

- [FIRMA](../tablolar/FIRMA.md) — kolonlar: `Firma_ID`
- [KULLANICI](../tablolar/KULLANICI.md) — kolonlar: `Kullanici_ID`
- [YETKISABLONU](../tablolar/YETKISABLONU.md) — kolonlar: `YetkiGrubu, YetkiKodu, YetkiSirasi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2026-04-06 23:28:38 |
| SQL·test | sistem | A | 2020-08-21 13:36:00 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash 6bac3d9105)"

    ````sql
    
    CREATE PROCEDURE [dbo].[SP$YetkiGuncelle]
    WITH EXECUTE AS CALLER
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
    
    
    DECLARE @xID INT
    DECLARE @xID2 INT
    DECLARE @xID3 varchar(50)
    DECLARE KULLANICILAR CURSOR FOR SELECT Kullanici_ID FROM KULLANICI
    OPEN KULLANICILAR
    FETCH NEXT FROM KULLANICILAR INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	DECLARE FIRMALAR CURSOR FOR SELECT Firma_ID FROM FIRMA
    	OPEN FIRMALAR
    	FETCH NEXT FROM FIRMALAR INTO @xID2
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (SELECT count(*) FROM KULLANICIYETKI WHERE (Kullanici_FID = @xID) AND (Firma_FID = @xID2)) <= 0
    			FETCH NEXT FROM FIRMALAR INTO  @xID2
    		ELSE
    		BEGIN
    
    			DECLARE YETKISABLONU CURSOR FOR SELECT YetkiSirasi FROM YETKISABLONU
    			OPEN YETKISABLONU
    			FETCH NEXT FROM YETKISABLONU INTO @xID3
    			WHILE @@FETCH_STATUS <> -1
    			BEGIN
    				IF (SELECT YetkiSirasi FROM KULLANICIYETKI WHERE (Kullanici_FID = @xID) AND (Firma_FID = @xID2) AND (YetkiSirasi = @xID3) ) IS NULL
    					BEGIN	print 'yetki bulunamadı : ' + @xID3 + '  - Kullanıcı : ' + cast(@xID AS varchar(50)) + ' - Firma : ' + cast(@xID2 AS varchar(50)) ;
    
    					INSERT INTO KULLANICIYETKI (YetkiSirasi, YetkiKodu, YetkiGrubu, Kullanici_FID, KullaniciGrubu_FID, Firma_FID, Yetki)
    						SELECT YetkiSirasi, YetkiKodu, YetkiGrubu, @xID, NULL , @xID2, 'True' FROM YETKISABLONU WHERE (YetkiSirasi = @xID3)
    
    				END
    
    				FETCH NEXT FROM YETKISABLONU INTO  @xID3
    			END
    			CLOSE YETKISABLONU
    			DEALLOCATE YETKISABLONU
    
    			FETCH NEXT FROM FIRMALAR INTO  @xID2
    		END;
    
    	END
    	CLOSE FIRMALAR
    	DEALLOCATE FIRMALAR
    
    
    	FETCH NEXT FROM KULLANICILAR INTO  @xID
    END
    CLOSE KULLANICILAR
    DEALLOCATE KULLANICILAR
    
    
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/SP$YetkiGuncelle.md`</small>
