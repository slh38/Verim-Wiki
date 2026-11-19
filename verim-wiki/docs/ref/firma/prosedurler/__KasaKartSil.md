# __KasaKartSil

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kasa kartını, taksit planı/plasiyer/kasa işlemi/kasa fişi/çek bordrosu/banka işleminde kullanılmıyorsa siler; kullanılıyorsa hangi tabloda olduğunu döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciId` | int |  |
| 2 | `@KasaKartId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAKART](../tablolar/KASAKART.md)
- [__SILINENKAYITLAR](../tablolar/__SILINENKAYITLAR.md) — kolonlar: `Saat, SilenKullanici_FID, SilinenKayit_FID, TabloAdi, Tarih`

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `BankaIslem_ID, KasaKart_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `CekBordro_ID, KasaKart_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CekBordroDT_ID, DevirKasaKart_FID`
- [KASAFISI](../tablolar/KASAFISI.md) — kolonlar: `KasaFisi_ID, KasaKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `KasaIslem_ID, KasaKart_FID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KasaKart_FID, Plasiyer_ID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `KasaKart_FID, TaksitPlani_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bfffb02e79)"

    ````sql
    CREATE PROCEDURE [dbo].[__KasaKartSil]
    	@KullaniciId INT,
    	@KasaKartId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @Silinebilir BIT = 1
    	DECLARE @TabloAdi VARCHAR(20) =''
    
    	IF((SELECT COUNT(TaksitPlani_ID) FROM TAKSITPLANI WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Taksit Planı'
    	END
    	ELSE IF((SELECT COUNT(Plasiyer_ID) FROM PLASIYER WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Plasiyer'
    	END
    	ELSE IF((SELECT COUNT(KasaIslem_ID) FROM KASAISLEM WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Kasa İşlem'
    	END
    	ELSE IF((SELECT COUNT(KasaFisi_ID) FROM KASAFISI WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Kasa Fişi'
    	END
    	ELSE IF((SELECT COUNT(CekBordroDT_ID) FROM CEKBORDRODT WHERE DevirKasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Çek - Bordro Detay'
    	END
    	ELSE IF((SELECT COUNT(CekBordro_ID) FROM CEKBORDRO WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Çek - Bordro'
    	END
    	ELSE IF((SELECT COUNT(BankaIslem_ID) FROM BANKAISLEM WHERE KasaKart_FID = @KasaKartId) > 0)
    	BEGIN
    		SET @Silinebilir = 0
    		SET @TabloAdi = 'Banka İşlem'
    	END
    
    	BEGIN ------ Silme Islemine baslaniyor
    		IF(@Silinebilir = 1)
    		BEGIN
    			DELETE KASAKART WHERE KasaKart_ID = @KasaKartId
    
    			--- __SILINENKAYITLAR Tablosuna kimin sildiği ekleniyor
    			INSERT INTO __SILINENKAYITLAR (TabloAdi, SilinenKayit_FID, SilenKullanici_FID, Tarih, Saat) VALUES ('KASAKART', @KasaKartId, @KullaniciId, GETDATE(), CONVERT(TIME(0),GETDATE()))
    
    			SELECT 'OK' AS Sonuc
    		END
    		ELSE
    		BEGIN
    			SELECT @TabloAdi AS Sonuc
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KasaKartSil.md`</small>
