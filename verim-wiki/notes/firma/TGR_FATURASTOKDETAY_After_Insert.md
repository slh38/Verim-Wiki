---
ozet: FATURASTOKDETAY'a FaturaDT_FID'siz eklenen kayıtları FaturaDT_UUID üzerinden ilgili fatura satırına bağlar.
durum: taslak
tanim_hash: 5a42eae759
---

Eklenen kayıtta `FaturaDT_FID` NULL ise `FATURADT.FaturaDT_UUID = FATURASTOKDETAY.FaturaDT_UUID` eşleşmesiyle `FaturaDT_FID` ve `Fatura_FID`'yi doldurur. Satır ID'si henüz bilinmeden (UUID ile) detay yazılabilmesini sağlar. Çok satırlı INSERT'i doğru işler.
