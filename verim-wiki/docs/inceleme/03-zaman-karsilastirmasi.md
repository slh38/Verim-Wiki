# Zaman karşılaştırması: bir restoran günü (Altıntabak, 12 → 13 Kasım 2026)

!!! info "Yöntem"
    Aynı müşterinin iki tam yedeği yerelde iki ayrı veritabanı olarak duruyor: `altin_Verim_1_20261112` (12 Kasım 17:01) ve `Verim_1-altın` (13 Kasım 17:00). `tools/compare_snapshots.py` iki veritabanını birincil anahtarla sunucu tarafında eşleştirir ve yalnız `SELECT` çalıştırır. Tablo başına yeni, silinen ve değişen satır sayısını, değişen satırlarda da hangi kolonun değiştiğini (maskeli örnek geçişlerle) `data/compare/altin-20261112-20261113.json` dosyasına yazar.

    ```
    .venv/Scripts/python.exe -I tools/compare_snapshots.py <eski_db> <yeni_db> <ad>
    ```

## Bir günde ne değişti

| Tablo | Yeni | Değişen | Ne oldu |
|---|---|---|---|
| `FATURA` / `IRSALIYE` | 78 / 78 | 4 / 4 | Açılan adisyonlar ve her birinin irsaliyesi. Değişenler: önceki gün açık kalan 4 adisyonun kapatılması |
| `FATURADT` | 356 | 7 | Adisyon satırları; 2 iade, 5 satırda `ANABIRIMFIYAT` sonradan doldu |
| `KASAISLEM` / `BANKAISLEM` | 24 / 52 | — | Nakit ve kartlı tahsilatlar |
| `TABLODEGKISI` | 552 | 31 | Ekleyen izleri; 31 kayıtta "son değiştiren" garsondan (16, 17) kasiyere (2) geçti |
| `TMP` | 358 | — | Belge sayacı (`__FaturaIslemleri` her belgede satır ekliyor) |
| `__SQLLOG` | 3.274 | — | Adım günlüğü |
| `__FATURASTOKDETAYI` | 31 | — | Satır seçenekleri |
| `__VARDIYA` | 1 | 1 | Önceki vardiya 21:02'de kapandı, yenisi 05:35'te açıldı |
| `__MASALAR` | — | 17 | Masa açılış zamanı |
| `__SECENEKLER` | — | 20 | `PAVOTS` bütün satırlarda +207 |
| `CARIKART` | — | 5 | Veresiye müşterilerin borcu ve son işlem tarihi |
| `STOKKART` | — | 3 | Çıkan, mevcut ve son hareket; bir üründe satış fiyatı 350 → 230 |
| `KASAKART`, `BANKAKART` | — | 1, 2 | Giriş ve borç toplamları (trigger) |
| `rpr_DELETEDRECORDS` | 12 | — | Silinen 1 adisyon ve 2 satır (`FATURA_DEL`, `FATURADT_DEL`) |
| `__APILogs` | 32 | — | GeraPOSWeb açılış uyarıları |

Yeni ya da silinmiş tablo veya kolon yok.

## Doğrulanan davranışlar

1. **Adisyon kapatma:** `KAPATMA` '-' → 'Nakit' / 'Pos Kart'. Aynı anda `Plasiyer_FID` kapatan kullanıcının plasiyerine değişiyor (12, 15 → 13). Bunların üçünde `ACIKLAMA3/4` 'AdisyonFisi' işareti temizlendi. Ancak bütün yıl boyunca 6.892 adisyonda işaret kalmış; işaret her kapatma yolunda silinmiyor.
2. **e-Belge numarası:** e-Arşiv gönderilen adisyonda `FATURANO` 'FTS…' iç serisinden GİB numarasına değişti. Aynı anda `EFaturaNO`, `UUID` ve `EFaturaAltDurumu` doldu. Kasım faturalarının 715/1.222'sinde `FATURANO = EFaturaNO`.
3. **İade:** Satır silinmiyor, güncelleniyor:
   - `IND = 100`, tutar 0;
   - `ACIKLAMA` + ' (İADE)';
   - `LOKASYON = 'İmha Et'`, `EKALAN2 = 'Iade'`, `EKACIKLAMA = 'Iade - İmha Et - '`;
   - fatura toplamları trigger'la düşüyor.
4. **Pavo sıra numarası:** `__SECENEKLER.PAVOTS` 20 kullanıcı satırının hepsinde aynı miktar arttı. Sayaç ortak; her Pavo isteğinden sonra bütün satırlara yazılıyor.
5. **Vardiya:** Gün sonu kapanıyor, sabah yenisi açılıyor (`__VARDIYA`). Kasa devri yine yok; `KASAKART` yalnız giriş alıyor.
6. **Stok:** Restoranda stok girişi yapılmadığı için satılan ürünlerin `MEVCUT` değeri eksiye büyüyor (−5.378 → −5.485).
7. **Değiştiren izi:** Garsonun açtığı adisyonu kasiyer kapattığında `TABLODEGKISI.DE_KULLANICI_ID` kasiyer oluyor.

## Açık sorulara etkisi

Notlardaki `[veri karşılaştırması]` sorularının çoğu mezbaha, sipariş (V1) ve e-ticaret (V21) verisine ait; bu restoran karşılaştırması onları kapatmıyor. Kapatmak için:
- **tipistipis (V21):** 12 → 14 Kasım. Fark yedeği hazır, ama yerel `Verim_21`'in yerinde güncellenmesi gerekiyor (bkz. disk kısıtı).
- **Mezbaha:** Aynı müşteriden iki tam yedek gerekiyor.
- **Üretim:** Elitra ve brango için iki farklı günün yedeği gerekiyor (Brango'da üretim stok girişi sorusu).

## Araç sınırları

- **Büyük tablolar:** 3 milyon satırı aşanlarda (`__SQLLOG`) yalnız yeni anahtar sayısı çıkarılır.
- **Anahtarsız tablolar:** Birincil anahtarı olmayan tablolarda (`*_DEL`) yalnız satır sayısı karşılaştırılır.
- **Atlanan tipler:** `text`/`ntext`/`image`/`xml` kolonlar karşılaştırılmaz.
- **Maskeli örnekler:** Örnek değerler profil kurallarıyla maskelenir; kimlik bilgisi kolonlarında değer yazılmaz.
