---
ozet: POS'un ürün bilgisi SP'si — stok ID'si ya da barkoddan ürünü; fiyatını, birimlerini, KDV'sini, depo mevcudunu, varyant/takım/reçete/opsiyon bilgisini tek satırda döndürür.
durum: taslak
tanim_hash: e5ad670f0f
---

Parametreler: `@AnaStok_FID`, `@StokKart_ID`, `@CariKart_FID`, `@Barkodu` (NULL → 'BOS'), `@DepoId`, `@DetayliBilgi` (1 ise depo mevcudu, son satış fiyatı gibi ağır alanlar da hesaplanır).

Dönen kolonlar (özet): `StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId, FaturaSablonuVarMi, FaturaSablonuZorunluMu, StokDetayVar`.

Çağıranlar: `__FaturaWebIslemleri` ve `__SiparisWebIslemleri` (her satır için), GeraPOSWeb `StokGetirRepository`.

## Dikkat

- **Fiyatı çekirdek `FN$FiyatGetir` ile değil, FIYAT tablosunu kendi mantığıyla okuyarak bulur.** POS ile masaüstü Verim aynı ürün/cari için farklı fiyat bulabilir. Yeni API'de fiyat tek bir kurala bağlanmalı.
- Yazarkasa entegrasyonu için `YazarKasaDepartmanId` ve `PLUNo` (__YAZARKASADEPARTMAN) döner.
- Satır başına çağrıldığı için çok satırlı belgelerde yavaş.

Benzeri: `__GeraPOSStokGetirAlisFiyati` (aynı yapı, alış fiyatıyla), `__GeraPOSKategoriyeGoreStoklariGetir` (kategori butonuna basınca ürün listesi).
