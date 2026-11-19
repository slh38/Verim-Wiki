---
ozet: GeraPOS masaüstü/POS'un ana fatura kaydetme SP'si — başlık parametreleri + satır TVP'si (__GeraFaturaDT) ile fatura, irsaliye, satır, alt stok, hızlı üretim ve kasa/banka tahsilatını tek transaction'da yazar.
durum: taslak
tanim_hash: 9881ee360d
---

## Çağıran

GeraPOS masaüstü / POS uygulaması (GeraPOSWeb kullanmıyor).

## Parametreler (özet)

- `@FDT` (`__GeraFaturaDT` TVP): satırlar (SiraID, FaturaDT_ID ≤ 0 = yeni, StokKart_FID, MIKTARI, BIRIMFIYAT, KDV, IND…, URETICIKODU).
- `@KullaniciID`, `@OdemeSekli` ('Nakit' / 'KrediKarti' / 'Banka Havalesi'), `@OdemeTutariBorc`, `@OdemeTutariAlacak`.
- `@FaturaID` (≤0 = yeni), `@firstChar` (seri öneki) ve FATURA'nın neredeyse tüm kolonları parametre olarak (`@SevkAdres_FID` … `@Iptal`, `@Rota` …).

**Dönüş:** `SELECT @_FaturaID`.

## Akış

1. **Vardiya:** `__SECENEKLER.KullaniciBazliVardiya` = 0 ise genel açık vardiya, 1 ise kullanıcının açık vardiyası → `FATURA.Rota`.
2. **Yeni fatura:** `__SonSeriNoGetir` ile FATURANO; `BELGENO = günün fatura sayısı + 1` (**mutfak ekranı sıra no**); FATURA INSERT + TABLODEGKISI. Ardından IRSALIYE (yeni seri no) INSERT.
3. **Mevcut fatura:** FATURA ve bağlı IRSALIYE güncellenir.
4. **Satırlar** (`WHILE`): yeni satır FATURADT INSERT, `TMP` tablosuna iz kaydı; stok fişi SP'leri (`__CikisStokFisiKaydet`, `__GirisStokFisiKaydet`, `__GirisStokFisiDTKaydet`, `__TekliCikisStokFisiDTKaydet`) ile reçeteli ürün giriş/çıkışı; alt stok şablonlu üründe `ALTSTOK` INSERT; **GununUrunu = 1** ve reçetesi olan üründe `__HizliUretim`. Mevcut satırda `URETICIKODU = '1'` ise UPDATE.
5. **Tahsilat:** `@OdemeSekli` = 'Nakit' → `KASAISLEM`; 'KrediKarti' → `BANKAISLEM` (POS); 'Banka Havalesi' → `BANKAISLEM`. Açıklama: `'<FATURANO> nolu fatura kapatma işlemi'`.
6. Her adım `__SQLLOG`'a metin log yazar. Hata: ROLLBACK + `__SQLHATALARI`.

## Riskler

- **Sınırsız tekrar:** Tüm iş `WHILE(@hataVar = 1)` içinde. CATCH bloğu `@hataVar`'ı sıfırlamadığı için her hatada işlem baştan deneniyor; deadlock için tasarlanmış ama üst sınır yok. Kalıcı bir hata (ör. yabancı anahtar ihlali) **sonsuz döngüye** dönüşüyor. V21'de 1 Ocak 2026 11:30–19:00 arasında aynı FK hatası (`FK_FATURADT_FATURA`, satır 617) 8.363.056 kez `__SQLHATALARI`'na yazılmış (saniyede yaklaşık 310); süreç dışarıdan durdurulana kadar sürmüş. Düzeltme önerisi: deneme sayısını sınırlamak (ör. 3) ve yalnız deadlock (1205) hatasında tekrar denemek.
- Hatalar yutuluyor (dönüş yine `@_FaturaID`, yeni kayıtta NULL/0 olabilir).
- Çok sayıda `__SQLLOG` satırı üretir.
