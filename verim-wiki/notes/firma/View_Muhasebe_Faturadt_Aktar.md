---
ozet: Muhasebe fişi satırlarını kaynak fatura satırlarıyla eşleştirir (KDV'siz tutar, KDV oranı, stok kodu/adı, tevkifat kodu, borç/alacak miktarı) — muhasebe programına aktarım için.
durum: taslak
tanim_hash: 7779a7b95c
---

`MUHFISIDT` (BelgeIslemKodu LIKE 'FT_%') → `MUHFISI` → `FATURADT` (BelgeDT_FID) → `FATURA`. Türkçe kolon takma adları ('KDVSIZ TUTAR', 'KDV ORANI', 'STOK KODU', 'TEVKIFAT TUR KODU', 'BORC MIKTAR', 'ALACAK MIKTAR') döner.
