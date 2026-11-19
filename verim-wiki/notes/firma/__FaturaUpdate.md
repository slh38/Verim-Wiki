---
ozet: FATURA başlığının bütün kolonlarını parametrelerle güncelleyen ince sarmalayıcı SP (FATURANO korunur).
durum: taslak
tanim_hash: 0dd405302b
---

- `@FaturaID` + FATURA kolonları.
- `FATURANO` parametreden değil, mevcut kayıttan okunur: numara değiştirilemez.
- Tüm kolonları üzerine yazar; NULL gönderilen alanlar NULL olur.
- Yan etkiler: `TGR_Fatura_After_Update` (cari bakiye farkı, irsaliye eşitleme).
