---
ozet: Yeni faturanın borç/alacak tutarlarını carinin bakiyesine ekler ve son işlem tarihini günceller.
durum: taslak
tanim_hash: 323dfa1b19
---

## Ne yapar

`inserted`'tan **tek satır** okur; `CariKart_FID` doluysa:

- `CARIKART.BORC += DOVIZBORC`, `ALACAK += DOVIZALACAK`, `TLBORC += TLBORC`, `TLALACAK += TLALACAK`
- `CARIKART.SONISLEMTRH = MAX(FATURA.TARIH)` (o carinin)

## Dikkat

- Çok satırlı INSERT'te sadece bir satırın tutarı cariye işlenir.
- Fatura önce boş tutarlarla eklenip sonra güncellenirse (GeraPOS SP'leri böyle yapar) bakiye farkını `TGR_Fatura_After_Update` uygular.
