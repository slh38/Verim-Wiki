---
ozet: "Silinen kayıt günlüğü: tablo adı, silinen kaydın ID'si, silinme zamanı. Çekirdek silme trigger'ları yazar (FATURA, FATURADT, FIYAT, DEKONTISL, BANKAISLEM, CARIKART…). Muhtemelen masaüstü/şube senkronunun silmeleri karşı tarafa yansıtması için. Altın 24.172, V21 22.437, V1 21.526."
durum: taslak
kolonlar:
  rpr_DELETEDRECORDS_ID:
    genel: Birincil anahtar.
  DeletedRecord_ID:
    genel: "Silinen kaydın ID'si. %40-60 satırda boş (V1 %94, V3 %97 dolu): bazı trigger'lar ID yazmıyor."
  TableNameOfDeletedRecord:
    genel: "Tablo adı (FIYAT, FATURADT, FATURA, DEKONTISL, BANKAISLEM, STOKKARTETIKETDEGE…)."
  DeletedDatetime:
    genel: "Silinme zamanı (V3'te %35 dolu)."
kaynaklar:
  - "Yazanlar: TGR_*_After_Delete (BANKAISLEM, CARIKART, CEKBORDRO, FATURA, FATURADT, FIYAT…)"
  - "profil: 6 DB"
---

## Not

Silinen kaydın içeriği burada değil, tabloya özel `_DEL` arşivlerinde (`FATURA_DEL`, `FATURADT_DEL`, `KASAISLEM_DEL`…) tutuluyor. Kim sildi bilgisi yalnız `SILINEN` ve 🟧 `__SILINENKAYITLAR`'da var, o da yalnız bazı belge türlerinde.

**API için:** Artımlı senkron (ör. "son çekimden beri silinenler") için bu tablo kullanılabilir. `DeletedRecord_ID` boş satırlar yüzünden tek başına yeterli değil.
