# __StokSil

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Stok kartı güvenli silme SP'si — stoğun üretim, reçete, fatura, sipariş, stok fişi, alt stok vb. 30'dan fazla tabloda kullanılıp kullanılmadığını kontrol eder; kullanılmıyorsa barkodlarıyla birlikte siler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Kullanici_Id` | int |  |
| 2 | `@StokKart_Id` | int |  |

## Açıklama

Parametreler: `@Kullanici_Id`, `@StokKart_Id`.

Kontrol: `__URETIM`, `__URETIMDT`, `__URETIMRCT`, `__URETIMRCTDT`, ALTSTOK, ALTSTOKMAMUL, ALTSTOKRECETE, ALTSTOKSIPARIS, ALTSTOKURETIM, AVANTAJLIURUN, BAKIMMALZEME, FATURADT, SIPARISDT, STOKFISIDT…

- Kullanılıyorsa: silmez, tablo adını döndürür.
- Değilse: BARKOD ve STOKKART silinir (→ `TGR_STOKKART_InsteadOf_Delete` FIYAT/STOKBOYUT/TAKIMURUN'u, `__STOKKART_Delete` pazar yeri eşleştirmelerini siler), `__SILINENKAYITLAR`'a yazar, `'OK'` döner.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BARKOD](../tablolar/BARKOD.md)
- [STOKKART](../tablolar/STOKKART.md)
- [__SILINENKAYITLAR](../tablolar/__SILINENKAYITLAR.md) — kolonlar: `Saat, SilenKullanici_FID, SilinenKayit_FID, TabloAdi, Tarih`

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStok_ID, StokKart_FID`
- [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md) — kolonlar: `AltStokMamul_ID, StokKart_FID`
- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md) — kolonlar: `AltStokRecete_ID, StokKart_FID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `AltStokSiparis_ID, StokKart_FID`
- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md) — kolonlar: `AltStokUretim_ID, StokKart_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md) — kolonlar: `Alinan_StokKart_FID, AvantajliUrun_ID, Verilen_StokKart_FID`
- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) — kolonlar: `BakimMalzeme_ID, StokKart_FID`
- [DEPOSAYDT](../tablolar/DEPOSAYDT.md) — kolonlar: `DepoSayDT_ID, StokKart_FID`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) — kolonlar: `DepoTalepDT_ID, StokKart_FID`
- [FASON](../tablolar/FASON.md) — kolonlar: `Fason_ID, StokKart_FID`
- [FASONDT](../tablolar/FASONDT.md) — kolonlar: `FasonDT_ID, StokKart_FID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, StokKart_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `LotHareket_ID, StokKart_FID`
- [PERFATURADT](../tablolar/PERFATURADT.md) — kolonlar: `PerFaturaDT_ID, StokKart_FID`
- [PROMOSYON](../tablolar/PROMOSYON.md) — kolonlar: `Promosyon_ID, StokKart_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md) — kolonlar: `SeriHareket_ID, StokKart_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkiyatBarkod_ID, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `StokKart_FID, WebSiparisTakimDT_ID`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `SPSevkiyatDT_ID, StokKart_FID`
- [STOKBOYUT](../tablolar/STOKBOYUT.md) — kolonlar: `StokBoyut_ID, StokKart_FID`
- [STOKDETAYSABLON](../tablolar/STOKDETAYSABLON.md) — kolonlar: `StokDetaySablon_ID, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `StokFisiDT_ID, StokKart_FID`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `StokKart_FID, StokKoli_ID`
- [URETIM](../tablolar/URETIM.md) — kolonlar: `StokKart_FID, Uretim_ID`
- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `StokKart_FID, UretimRct_ID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `StokKart_FID, UretimRctDT_ID`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) — kolonlar: `HamStokKart_FID, UretimRctDTDT_ID`
- [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md) — kolonlar: `StokKart_FID, UretimRctMamul_ID`
- [__EPTT_STOK](../tablolar/__EPTT_STOK.md) — kolonlar: `ID, StokKart_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md) — kolonlar: `FasonDT_ID, StokKart_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md) — kolonlar: `FasonDT_ID, StokKart_FID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) — kolonlar: `StokFaturaSablonu_ID, StokKart_FID`
- [__TY_ATTRIBUTE](../tablolar/__TY_ATTRIBUTE.md) — kolonlar: `Attribute_ID, StokKart_FID`
- [__TY_STOK](../tablolar/__TY_STOK.md) — kolonlar: `ID, StokKart_FID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `StokKart_FID, Uretim_ID`
- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `StokKart_FID, UretimDT_ID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `StokKart_FID, UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `StokKart_FID, UretimRctDT_ID`
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md) — kolonlar: `HamStokKart_FID, UretimRctDTDT_ID`
- [__YEMEKSEPETISTOKKART](../tablolar/__YEMEKSEPETISTOKKART.md) — kolonlar: `ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0e660564b4)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__StokSil]
    	@Kullanici_Id INT,
    	@StokKart_Id INT
    AS
    BEGIN
    
    	DECLARE @Silinebilir BIT = 1
    	DECLARE @TabloAdi VARCHAR(20) =''
    
    	BEGIN ------ Kontroller Saglaniyor
    		IF((SELECT COUNT(Uretim_ID) FROM __URETIM WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim'
    		END
    		IF((SELECT COUNT(UretimDT_ID) FROM __URETIMDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Detay'
    		END
    		IF((SELECT COUNT(UretimRct_ID) FROM __URETIMRCT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçetesi'
    		END
    		IF((SELECT COUNT(UretimRctDT_ID) FROM __URETIMRCTDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçetesi Detay'
    		END
    		IF((SELECT COUNT(AltStok_ID) FROM ALTSTOK WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Alt Stok'
    		END
    		IF((SELECT COUNT(DepoSayDT_ID) FROM DEPOSAYDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Depo Sayım Detay'
    		END
    		IF((SELECT COUNT(SevkiyatBarkod_ID) FROM SEVKIYATBARKOD WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Sevkiyat Barkod'
    		END
    		IF((SELECT COUNT(SiparisDT_ID) FROM SIPARISDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Siparis Detay'
    		END
    		IF((SELECT COUNT(ID) FROM __EPTT_STOK WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'E-PTT Stok'
    		END
    		IF((SELECT COUNT(FasonDT_ID) FROM __FASONDTCEKILEN WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason Çekilen'
    		END
    		IF((SELECT COUNT(FasonDT_ID) FROM __FASONDTVERILEN WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason Verilen'
    		END
    		IF((SELECT COUNT(StokFaturaSablonu_ID) FROM __STOKFATURASABLONU WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Stok Fatura Şablonu'
    		END
    		IF((SELECT COUNT(Attribute_ID) FROM __TY_ATTRIBUTE WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Trendyol'
    		END
    		IF((SELECT COUNT(ID) FROM __TY_STOK WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Trendyol Stok'
    		END
    		IF((SELECT COUNT(UretimRctDTDT_ID) FROM __URETIMRCTDTDT WHERE HamStokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçete Detay Detayı'
    		END
    		IF((SELECT COUNT(ID) FROM __YEMEKSEPETISTOKKART WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Yemeksepeti Stok Kart'
    		END
    		IF((SELECT COUNT(AltStokMamul_ID) FROM ALTSTOKMAMUL WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Alt Stok Mamül'
    		END
    		IF((SELECT COUNT(AltStokRecete_ID) FROM ALTSTOKRECETE WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Alt Stok Reçete'
    		END
    		IF((SELECT COUNT(AltStokSiparis_ID) FROM ALTSTOKSIPARIS WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Alt Stok Sipariş'
    		END
    		IF((SELECT COUNT(AltStokUretim_ID) FROM ALTSTOKURETIM WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Alt Stok Üretim'
    		END
    		IF((SELECT COUNT(AvantajliUrun_ID) FROM AVANTAJLIURUN WHERE Alinan_StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Avantajlı Ürün Alınan'
    		END
    		IF((SELECT COUNT(AvantajliUrun_ID) FROM AVANTAJLIURUN WHERE Verilen_StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Avantajlı Ürün Verilen'
    		END
    		IF((SELECT COUNT(BakimMalzeme_ID) FROM BAKIMMALZEME WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Bakım Malzeme'
    		END
    		IF((SELECT COUNT(DepoTalepDT_ID) FROM DEPOTALEPDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Depo Talep Detay'
    		END
    		IF((SELECT COUNT(Fason_ID) FROM FASON WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason'
    		END
    		IF((SELECT COUNT(FasonDT_ID) FROM FASONDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fason Detay'
    		END
    		IF((SELECT COUNT(FaturaDT_ID) FROM FATURADT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Fatura Detay'
    		END
    		IF((SELECT COUNT(LotHareket_ID) FROM LOTHAREKET WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Lot Hareket'
    		END
    		IF((SELECT COUNT(PerFaturaDT_ID) FROM PERFATURADT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'PerFatura Detay'
    		END
    		IF((SELECT COUNT(Promosyon_ID) FROM PROMOSYON WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Promosyon'
    		END
    		IF((SELECT COUNT(SeriHareket_ID) FROM SERIHRKT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'SeriHrkt'
    		END
    		IF((SELECT COUNT(WebSiparisTakimDT_ID) FROM SIPARISTAKIMDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Siparis Takım Detay'
    		END
    		IF((SELECT COUNT(SPSevkiyatDT_ID) FROM SPSEVKIYATDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Siparis Sevkiyat Detay'
    		END
    		IF((SELECT COUNT(StokBoyut_ID) FROM STOKBOYUT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Stok Boyut'
    		END
    		IF((SELECT COUNT(StokDetaySablon_ID) FROM STOKDETAYSABLON WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Stok Detay Şablonu'
    		END
    		IF((SELECT COUNT(StokFisiDT_ID) FROM STOKFISIDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Stok Fişi Detay'
    		END
    		IF((SELECT COUNT(StokKoli_ID) FROM STOKKOLI WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Stok Koli'
    		END
    		IF((SELECT COUNT(Uretim_ID) FROM URETIM WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim'
    		END
    		IF((SELECT COUNT(UretimRct_ID) FROM URETIMRCT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Recetesi'
    		END
    		IF((SELECT COUNT(UretimRctDT_ID) FROM URETIMRCTDT WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçetesi Detay'
    		END
    		IF((SELECT COUNT(UretimRctDTDT_ID) FROM URETIMRCTDTDT WHERE HamStokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçetesi Detay Detayı'
    		END
    		IF((SELECT COUNT(UretimRctMamul_ID) FROM URETIMRCTMAMUL WHERE StokKart_FID = @StokKart_Id) > 0)
    		BEGIN
    			SET @Silinebilir = 0
    			SET @TabloAdi = 'Üretim Reçete Mamül'
    		END
    	END
    
    	BEGIN ------ Silme Islemine baslaniyor
    		IF(@Silinebilir = 1)
    		BEGIN
    			DELETE FROM BARKOD WHERE StokKart_FID = @StokKart_Id
    
    			DELETE STOKKART WHERE StokKart_ID = @StokKart_Id
    
    			--- __SILINENKAYITLAR Tablosuna kimin sildiği ekleniyor
    			INSERT INTO __SILINENKAYITLAR (TabloAdi, SilinenKayit_FID, SilenKullanici_FID, Tarih, Saat) VALUES ('STOKKART', @StokKart_Id, @Kullanici_Id, GETDATE(), CONVERT(TIME(0),GETDATE()))
    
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StokSil.md`</small>
