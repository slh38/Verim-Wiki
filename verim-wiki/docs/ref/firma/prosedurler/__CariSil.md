# __CariSil

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Cari kartı güvenli silme SP'si — carinin 20'den fazla hareket tablosunda kullanılıp kullanılmadığını kontrol eder, kullanılmıyorsa siler ve silme kaydı tutar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Kullanici_Id` | int |  |
| 2 | `@CariKart_Id` | int |  |

## Açıklama

Parametreler: `@Kullanici_Id`, `@CariKart_Id`.

Kontrol edilen tablolar: BANKAISLEM, KASAISLEM, FATURA, SIPARIS, IRSALIYE, CEKKART, CEKBORDRO, DEKONTISL, TAKSITPLANI, POSTAHSIL, POSHAREKET, KASAFISI, BANKAFISI, CARIBANKA, SPSEVKIYAT, FASON, `__FASON`, `__REZERVASYON`, BAKIMONARIM…

- Kullanılıyorsa: silmez, kullanıldığı tablonun adını döndürür.
- Kullanılmıyorsa: `DELETE CARIKART` (→ `TGR_CARIKART_After_Delete` adres ve özel fiyatları siler), `__SILINENKAYITLAR`'a (tablo, ID, kullanıcı, tarih, saat) yazar, `SELECT 'OK' AS Sonuc` döner.

API'de cari silme bu SP ile yapılmalıdır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md)
- [__SILINENKAYITLAR](../tablolar/__SILINENKAYITLAR.md) — kolonlar: `Saat, SilenKullanici_FID, SilinenKayit_FID, TabloAdi, Tarih`

## Okuduğu tablolar / view'lar

- [BAKIMONARIM](../tablolar/BAKIMONARIM.md) — kolonlar: `BakimOnarim_ID, CariKart_FID`
- [BANKAFISI](../tablolar/BANKAFISI.md) — kolonlar: `BankaFisi_ID, MasrafCariKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `BankaIslem_ID, CariKart_FID`
- [CARIBANKA](../tablolar/CARIBANKA.md) — kolonlar: `CariBanka_ID, CariKart_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `CariKart_FID, CekBordro_ID`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `CariKart_FID, CekKart_ID`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `CariKart_FID, DekontIsl_ID`
- [FASON](../tablolar/FASON.md) — kolonlar: `CariKart_FID, Fason_ID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `CariKart_FID, Irsaliye_ID`
- [KASAFISI](../tablolar/KASAFISI.md) — kolonlar: `KasaFisi_ID, MasrafCariKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `CariKart_FID, KasaIslem_ID`
- [POSHAREKET](../tablolar/POSHAREKET.md) — kolonlar: `CariKart_FID, PosHareket_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `CariKart_FID, PosTahsil_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `CariKart_FID, Siparis_ID`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `CariKart_FID, SPSevkiyat_ID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `CariKart_FID, TaksitPlani_ID`
- [__FASON](../tablolar/__FASON.md) — kolonlar: `CariKart_FID, Fason_ID`
- [__REZERVASYON](../tablolar/__REZERVASYON.md) — kolonlar: `CariKart_FID, Rezervasyon_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 66e567d3ed)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__CariSil]
    	@Kullanici_Id INT,
    	@CariKart_Id INT
    AS
    BEGIN
    
    	DECLARE @Silinebilir BIT = 1
    	DECLARE @TabloAdi VARCHAR(20) =''
    
    	BEGIN ------ Kontroller Saglaniyor
    		IF((SELECT COUNT(BankaIslem_ID) FROM BANKAISLEM WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Banka İşlem'
    		END
    		IF((SELECT COUNT(KasaIslem_ID) FROM KASAISLEM WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Kasa İşlem'
    		END
    		IF((SELECT COUNT(CariKart_FID) FROM FATURA WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fatura'
    		END
    		IF((SELECT COUNT(Siparis_ID) FROM SIPARIS WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Sipariş'
    		END
    		IF((SELECT COUNT(Irsaliye_ID) FROM IRSALIYE WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'İrsaliye'
    		END
    		IF((SELECT COUNT(TaksitPlani_ID) FROM TAKSITPLANI WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Taksit Planı'
    		END
    		IF((SELECT COUNT(Fason_ID) FROM __FASON WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason'
    		END
    		IF((SELECT COUNT(Rezervasyon_ID) FROM __REZERVASYON WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Rezervasyon'
    		END
    		IF((SELECT COUNT(BakimOnarim_ID) FROM BAKIMONARIM WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Bakım Onarım'
    		END
    		IF((SELECT COUNT(BankaFisi_ID) FROM BANKAFISI WHERE MasrafCariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Banka Fişi'
    		END
    		IF((SELECT COUNT(CariBanka_ID) FROM CARIBANKA WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Cari Banka'
    		END
    		IF((SELECT COUNT(CekBordro_ID) FROM CEKBORDRO WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Çek Bordro'
    		END
    		IF((SELECT COUNT(CekKart_ID) FROM CEKKART WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Çek Kart'
    		END
    		IF((SELECT COUNT(DekontIsl_ID) FROM DEKONTISL WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Dekont İşlem'
    		END
    		IF((SELECT COUNT(Fason_ID) FROM FASON WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason'
    		END
    		IF((SELECT COUNT(KasaFisi_ID) FROM KASAFISI WHERE MasrafCariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Kasa Fişi'
    		END
    		IF((SELECT COUNT(PosHareket_ID) FROM POSHAREKET WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Pos Hareket'
    		END
    		IF((SELECT COUNT(PosTahsil_ID) FROM POSTAHSIL WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Pos Tahsil'
    		END
    		IF((SELECT COUNT(SPSevkiyat_ID) FROM SPSEVKIYAT WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Sipariş Sevkiyat'
    		END
    		IF((SELECT COUNT(TaksitPlani_ID) FROM TAKSITPLANI WHERE CariKart_FID = @CariKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Taksit Planı'
    		END
    	END
    
    	BEGIN ------ Silme Islemine baslaniyor
    		IF(@Silinebilir = 1)
    		BEGIN
    			DELETE CARIKART WHERE CariKart_ID = @CariKart_Id
    
    			--- __SILINENKAYITLAR Tablosuna kimin sildiği ekleniyor
    			INSERT INTO __SILINENKAYITLAR (TabloAdi, SilinenKayit_FID, SilenKullanici_FID, Tarih, Saat) VALUES ('CARIKART', @CariKart_Id, @Kullanici_Id, GETDATE(), CONVERT(TIME(0),GETDATE()))
    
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CariSil.md`</small>
