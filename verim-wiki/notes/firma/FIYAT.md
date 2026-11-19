---
ozet: Fiyat listesi satırları — stok × fiyat grubu × birim (ve isteğe bağlı cari / cari grubu / stok grubu) için birim fiyat, indirim/zam yüzdesi ve geçerlilik tarihleri; fiyatlar FN$FiyatGetir ile çözülür.
durum: taslak
kolonlar:
  Fiyat_ID:
    genel: Birincil anahtar.
  FiyatGrubu_FID:
    genel: Fiyat listesi → FIYATGRUBU (Satış Fiyatı, Alış Fiyatı, Trendyol Fiyatı…).
  FiyatGrubuSiraNo:
    genel: FIYATGRUBU.SiraNo'nun kopyası (TGR_FiyatGrubu_After_Update eşitler).
  StokKart_FID:
    genel: Stok → STOKKART.
  StokGrubu_FID:
    genel: Stok grubuna toplu fiyat/indirim → OZELLIST.
  CariKart_FID:
    genel: Cariye özel fiyat → CARIKART.
    sektor:
      toptan: "%98 dolu — **müşteriye özel fiyat listesi** ağırlıklı."
  CariGrubu_FID:
    genel: Cari grubuna özel fiyat → OZELLIST.
  IndMasHiz_FID:
    genel: İndirim/masraf/hizmet kartı fiyatı → INDMASHIZ.
  Birimi:
    genel: Fiyatın birimi (Adet, Kg, Koli…).
  BirimTanim_FID:
    genel: Birim seti → BIRIMTANIM.
  BirimTanimDT_FID:
    genel: Birim → BIRIMTANIMDT.
  AnaBirimCarpani:
    genel: Birimin ana birime çarpanı (BIRIMCARPAN trigger'ı günceller).
  ParaBirimi:
    genel: Para birimi.
  BirimFiyati:
    genel: Birim fiyat. NULL ise satır bir **indirim** satırıdır (IndirimYuzde kullanılır).
  IndirimYuzde:
    genel: İndirim yüzdesi.
    sektor:
      restoran: 100 = ikram ürünü fiyatı.
  ZamYuzde:
    genel: Zam yüzdesi.
  KdvDurumKodu:
    genel: "'Kdv_Dahil' / 'Kdv_Haric'."
  KdvDurumu:
    genel: "Ad yanıltıcı — pratikte **fiyat etiketi/listesi adı** olarak kullanılıyor."
    sektor:
      eticaret: "'Trendyol Fiyatı', 'Hepsiburada Fiyatı', 'Piyasa Fiyati'."
      restoran: "'Satış Fiyatı', 'Alış Fiyatı', 'Nakit Satış', 'Vade'."
      siparis: "'PEŞİN FİYAT', 'PERAKENDE', 'ÇEK'."
  FiyatTurKodu:
    genel: "'Satis_Fiyati' / 'Alis_Fiyati'."
  BaslangicTarihi:
    genel: Geçerlilik başlangıcı.
  BitisTarihi:
    genel: Geçerlilik bitişi.
  KampanyaKodu:
    genel: Kampanya kodu.
  IsDefault:
    genel: Varsayılan fiyat.
  AutoCreated:
    genel: Takım ürün için otomatik oluşturulmuş fiyat (TAKIMURUN trigger'ı yazar/siler).
  DegismeZamani:
    genel: Son değişiklik zamanı (varsayılan GETDATE()).
  Upt_Flg:
    genel: "Aktarım bayrağı (1, 2; -1 görülüyor — doğrulanacak)."
  BARKODU:
    genel: Barkoda özel fiyat (seyrek).
---

## Fiyat nasıl çözülür

Uygulamalar fiyatı doğrudan bu tablodan değil **`FN$FiyatGetir(@stok, @cari, @birim, @fiyatGrubu, @olmayanBirimFiyatiniUret)`** ile alır. Öncelik sırası için [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md).

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_FIYAT_After_Update` | Stok bir takımın bileşeniyse TAKIMURUN fiyatlarını günceller; fiyat/zam/indirim değiştiyse `FIYAT_UPT`'e eski değeri yazar (fiyat geçmişi) |
| UPDATE | `__FIYAT_Update` | Stok web/pazar yerinde aktifse kanal başına `__AKTARIM` işi (fiyat güncelleme) |
| INSERT/UPDATE/DELETE | `__FIYAT_*_fiyatModuluicin` (Altıntabak, V2) | Cari WebCarisi ise `__AKTARIM`'a 'proticaret' (B2B) işi |
| DELETE | `TGR_FIYAT_InsteadOf_Delete` + `TGR_Fiyat_After_Delete` | Siler, `FIYAT_DEL`'e arşivler, rpr_DELETEDRECORDS |

## Fiyat geçmişi

`FIYAT_UPT` (değişiklik öncesi değerler) ve `FIYAT_DEL` (silinenler) birlikte bir fiyatın geçmişini verir.
