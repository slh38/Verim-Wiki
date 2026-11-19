---
ozet: FATURADT'ye tek satır ekleyen ince sarmalayıcı SP; satırın tüm kolonlarını parametre olarak alır.
durum: taslak
tanim_hash: 4280feb58e
---

FATURADT'nin kolonlarını parametre olarak alıp INSERT yapar. İş kuralı yok; stok, irsaliye ve bakiye etkileri `TGR_FaturaDT_After_Insert` trigger'ından gelir.
