---
ozet: FATURADT satırının tüm kolonlarını parametrelerle güncelleyen SP; değiştiren kullanıcıyı TABLODEGKISI'ne yazar.
durum: taslak
tanim_hash: b33c2e45df
---

- `@KullaniciID`, `@faturaDTID` + FATURADT kolonları.
- `FATURANO` faturadan okunur.
- `TABLODEGKISI`'nde DE_KULLANICI_ID / DE_KULLANICIADI / DEGISMETARIHI güncellenir.
- Yan etkiler: `TGR_FaturaDT_InsteadOf_Update` (varsa) ve `TGR_FaturaDT_After_Update`. Instead-of trigger'ı olan kurulumlarda bazı kolonlar güncellenmez (bkz. FATURADT notu).
