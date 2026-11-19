---
ozet: TGR_FaturaDT_After_Insert'in SP sürümü — trigger atlanarak (Context_Info) toplu yazılmış bir fatura satırı için irsaliye bağlama, stok, sipariş ve alt stok güncellemelerini sonradan yapar.
durum: taslak
tanim_hash: bd854ef3c6
---

Parametre: `@FaturaDT_ID`. Trigger'daki mantığın aynısını tek satır için çalıştırır; ek olarak `SP$SiparisDurumuAyarla_SiparisSatirinaGore`, `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`, `SP$AltStokToplamlariniHesapla`, son alış/satış fiyatı fonksiyonlarını çağırır.

Kullanım senaryosu: Toplu aktarım/senkron sırasında `Context_Info 0x55555` ile trigger'lar kapatılır, kayıtlar yazılır, sonra her satır için bu SP çağrılır.
