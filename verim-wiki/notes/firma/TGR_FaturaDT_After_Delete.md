---
ozet: Silinen fatura satırının stok, sipariş, tedarik, İndirim-Masraf-Hizmet ve konsinye etkilerini geri alır; satırı FATURADT_DEL'e arşivler.
durum: taslak
tanim_hash: c2de2ef574
---

## Ne yapar

1. Satış satırıysa son satış fiyatını hesaplar (`FN$SonSatisFiyati`).
2. `SP$SiparisDurumuAyarla_SiparisSatirinaGore` (SiparisDT_FID) ve `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore` (SiparisDT_FID2).
3. INDMASHIZ bakiyesinden satır değerini düşer.
4. STOKKART GIREN/CIKAN ve ilgili toplamlardan düşer.
5. `FATURADT_DEL`'e satırın kopyasını yazar.
6. Konsinye karşılama satırıysa ana satırın kalanını yeniden hesaplar.
7. `rpr_DELETEDRECORDS`'a (ID, 'FATURADT') yazar.
