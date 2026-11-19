---
ozet: İptal edilmiş faturayı geri açar — carisini HESAPKODU'ndan bulup bağlar ve işlem tipine göre satır giriş/çıkış miktarlarını yeniden doldurur.
durum: taslak
tanim_hash: 66be70f228
---

Parametreler: `@Fatura_ID`, `@EklenmeSaati`, `@Kullanici_ID`.

- İşlem tipine göre satırlarda `GIRENMIKTAR = MIKTARI` (alış, satış iadesi) ya da `CIKANMIKTAR = MIKTARI` (satış, alış iadesi) yapılır. **REFCARP uygulanmaz** — birimi ana birimden farklı satırlarda stok miktarı yanlış olur.
- `CariKart_FID` = `CARIKART.HESAPKODU = FATURA.HESAPKODU` olan kart; `IPTAL = NULL`.
- `TABLODEGKISI`'ne `'FATURASILINENIPTAL'` kaydı; `SP$FisStokToplamlari`.
- Silinmiş kasa/banka tahsilatları geri gelmez.
