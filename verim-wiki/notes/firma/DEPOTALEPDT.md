---
ozet: Depo talep satırları — stok başına talep, onay ve gerçekleşen miktar. Gerceklesen, transfer fişi satırı (STOKFISIDT.DepoTalepDT_FID) yazılınca stok fişi trigger'ı tarafından güncellenir; değişiklik başlığa trigger'la yansır.
durum: taslak
kolonlar:
  DepoTalepDT_ID:
    genel: "Birincil anahtar. STOKFISIDT.DepoTalepDT_FID buraya bakar."
  DepoTalep_FID:
    genel: Başlık → DEPOTALEP.
  CikanDepolar_FID:
    genel: Çıkan depo (başlıktan).
  GirenDepolar_FID:
    genel: Giren depo (başlıktan).
  StokKart_FID:
    genel: Stok.
  Kodu:
    genel: Stok kodu (kopya).
  Aciklama:
    genel: Stok adı (kopya).
  Birimi:
    genel: Birim ('ADET', 'Adet', 'Kg').
  TalepMiktari:
    genel: Talep edilen miktar.
  OnayMiktari:
    genel: Onaylanan miktar (V8 %47, V1 %17).
  Gerceklesen:
    genel: "Transfer edilen miktar — TGR_STOKFISIDT_After_Insert/Update/Delete bağlı STOKFISIDT satırlarından yeniden hesaplar."
  DepoTalep_UUID:
    genel: Başlığın UUID'si (kopya).
kaynaklar:
  - TGR_DEPOTALEPDT_After_Insert, TGR_DEPOTALEPDT_After_Update
  - TGR_STOKFISIDT_After_Insert, TGR_STOKFISIDT_After_Update, TGR_STOKFISIDT_After_Delete
  - "GeraPOSWeb: DepoTalepDtController (yalnız CRUD)"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_DEPOTALEPDT_After_Insert` 🟦 | DEPOTALEP Talep/Onay/Gerçekleşen toplamlarına ekler |
| UPDATE | `TGR_DEPOTALEPDT_After_Update` 🟦 | Farkı başlığa yansıtır |
| DELETE | — | **Trigger yok** → başlık toplamı güncellenmez |
