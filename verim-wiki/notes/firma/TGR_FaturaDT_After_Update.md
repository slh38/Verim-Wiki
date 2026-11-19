---
ozet: Fatura satırı güncellenince sipariş durumunu, irsaliye-fatura bağını, stok kartı toplamlarını, son alış/satış fiyatlarını, alt stok ve konsinye karşılamalarını yeniden hesaplar.
durum: taslak
tanim_hash: 4ff7a9888d
---

## Ne yapar

`Context_Info = 0x55555` ise atlanır. Tek satır varsayar.

1. `SiparisDT_FID` doluysa `SP$SiparisDurumuAyarla_SiparisSatirinaGore` çağrılır.
2. Satır irsaliyeden geliyorsa (`IS_IRSALIYEDEN=1`): Fatura_FID doluysa `IRSALIYE.Fatura_FID = …, DRM = 'F'`; NULL ise `Fatura_FID = NULL, DRM = ''`.
3. **STOKKART** (konsinye satırı değilse):
    - Stok kartı değiştiyse: eski karttan düşer, yeni karta ekler.
    - Konsinye/emanet miktarı değiştiyse: farkı uygular.
    - Giren/çıkan/maliyet/fiyat değiştiyse: farkı uygular.
    - Satışta `SATISFIYATI` ve `SonHareketTarihi` = `FN$SonSatisFiyati`; alışta `ALISFIYATI = FN$SonAlisMaliyeti`; `Upt_Flg = 2`.
4. INDMASHIZ bakiyesinde eski değeri düşüp yenisini ekler.
5. Stok alt stok (varyant) şablonluysa `ALTSTOK`'ta BIRIMI, REFCARP, LOKASYON, Depolar_FID'yi eşitler.
6. `SiparisDT_FID2` doluysa `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`.
7. Konsinye karşılama (`KonsinyeFaturaDT_FID`): ana satırın GIREN/CIKAN ve `KRS_KONSINYE`'sini yeniden hesaplar, STOKKART konsinye toplamlarını günceller; konsinye irsaliyesinin `DRM`'sini (kapalı 'F' / açık NULL) ayarlar.

## Dikkat

- Stok değişiminde `GirenMiktarToplam/CikanMiktarToplam` yeni karta **eski** miktarlar eklenerek yazılıyor (kodda `@deletedGirenMiktar` kullanılmış) — bu toplamlar kart değişiminde hatalı olabilir.
- `TGR_FaturaDT_InsteadOf_Update` bulunan kurulumlarda bu trigger, instead-of trigger'ın yaptığı iç UPDATE ile tetiklenir.
