---
ozet: Süreye bağlı ek ücret — açık adisyonlardaki satırlar __STOKTETIKLEME'de tanımlı süreyi aşınca satır fiyatına ek ücret ekler (ör. oturum/saatlik ücretli ürünler) ve fatura toplamlarını yeniden hesaplar.
durum: taslak
tanim_hash: 4c35c04483
---

Periyodik çalıştırılmak üzere yazılmış (zamanlayıcıdan/POS'tan çağrılıyor olmalı; DB içinde çağıranı yok).

1. Açık adisyonların (`KAPATMA = '-'` ve `ACIKLAMA4 = 'AdisyonFisi'`) `__STOKTETIKLEME`'de tanımlı stoklara ait satırlarını alır.
2. `DATEDIFF(MINUTE, FATURADT.SEVKTARIHI, GETDATE()) > Sure` ise ve masa "kullanımda değilse" (bkz. sorun):
    - `TekSeferMi = 1` ve daha önce uygulanmamışsa (`BIRIMFIYAT = ANABIRIMFIYAT`): birim fiyata `Miktar × BirimFiyat` ek ücret ekler, satırın tutar/KDV alanlarını ve `SEVKTARIHI`'ni günceller, `__FATURASTOKDETAYI`'na 'Tek Seferlik İlave oturum ücreti' kaydı yazar.
    - Değilse her periyotta tekrar ekler.
3. Fatura başlığı toplamlarını satırlardan yeniden hesaplar.

## Sorunlar

- `__MASALAR.Kullanimda` hiçbir yerde set edilmediği için masa kontrolü anlamsız.
- `SEVKTARIHI` çekirdekte sevk tarihi; burada **satırın sipariş zamanı** olarak kullanılıyor (sektörel yeniden kullanım).
- KDV, toplam tutarın içinden değil üstüne hesaplanıyor; KDV dahil fiyatlarda tutarsız olabilir.
