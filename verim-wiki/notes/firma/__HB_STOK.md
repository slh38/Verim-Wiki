---
ozet: "🟧 Hepsiburada ürün eşleştirmesi — stok kartı ↔ HB SKU, aktiflik, en fazla alınabilir adet, kargoya veriliş süresi. Varyant SKU'ları __HB_ALTSTOK'ta. Gönderilen veri __HB görünümünden okunur."
durum: taslak
kolonlar:
  ID:
    genel: Birincil anahtar.
  StokKart_ID:
    genel: Verim stok kartı (kolon adı _ID ama yabancı anahtar).
  HB_Sku:
    genel: "Hepsiburada SKU'su ('HBCV…'). Yalnız %11 dolu — varyantlı ürünlerde SKU __HB_ALTSTOK.hepsiburadaSku'da (27 bin satır, %100)."
  Barkod:
    genel: HB'deki barkod (%11, varyantsız ürünler).
  hbAktif:
    genel: 1 = HB'de satışta.
  MaximumPurchasableQuantity:
    genel: Müşteri başına en fazla alınabilir adet.
  dispatchTime:
    genel: Kargoya veriliş süresi (gün).
sorular:
  - "45 bin satırın yalnız %11'inde SKU var: geri kalanlar HB'ye hiç gönderilmemiş mi, yoksa varyant SKU'su mu kullanılıyor?"
kaynaklar:
  - __HB_STOK_INSERT, __HB_STOK_UPDATE, __HB (görünüm), __HB_ALTSTOK, __HbExcelYapisiOlustur
  - "profil: V21 45.183 satır"
---

## Gönderilen veri (`__HB` görünümü)

`STOKKART` + `FIYAT` (fiyat grubu `'HepsiburadaFiyati'`, **INNER JOIN** → HB fiyatı olmayan ürün görünmez) + `__STOKKARTURUNDURUM.Desi` + `STOKNOT` + `__MARKA`. `Mevcut` = `NetMiktar − MINSTOK` (takım üründe bileşen oranı). `DISTINCT` ile tekilleştirilir.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__HB_STOK_INSERT` 🟧 | hbAktif=1 ve kuyrukta yoksa `__AKTARIM (0, 'insert', 'HB')` |
| UPDATE | `__HB_STOK_UPDATE` 🟧 | **Çalışmıyor** (aşağıda) |

## Bilinen sorunlar

1. **`__HB_STOK_UPDATE` ölü:** yeni değeri `@HB_Aktif` yerine `@HB_Aktif_eski`'ye okuyor (`select @StokKart_ID=StokKart_ID, @HB_Aktif_eski=hbAktif from inserted`), sonra eski değerle eziyor; `@HB_Aktif` hep NULL kaldığı için koşul hiç sağlanmaz. Sonuç: HB'de ürünü aktif/pasif yapmak kuyruğa iş düşürmez. Trendyol ve N11 karşılıkları doğru yazılmış.
2. `__HbExcelYapisiOlustur` global geçici tablo (`##HbExcel`) kullanıyor: aynı anda iki çağrı çakışır; hata olursa tablo silinmez ve sonraki çağrılar da düşer.
