---
ozet: Stok barkodları — bir stoğun birden fazla barkodu olabilir; barkod birim ve (varyantlı üründe) renk/beden boyutuna bağlıdır, tartılı ürün barkodu da burada tanımlanır.
durum: taslak
kolonlar:
  Barkod_ID:
    genel: Birincil anahtar.
  StokKart_FID:
    genel: Stok → STOKKART.
  BARKODU:
    genel: Barkod değeri (EAN-13, EAN-8, iç kod). Sonundaki TAB/CR/LF karakterleri trigger tarafından kırpılır.
  TURU:
    genel: "'EAN', 'EAN13', '-'."
  BIRIMI:
    genel: Barkodun birimi (Adet, Koli, Teneke…) — koli barkodu ile adet barkodu ayrı tutulur.
  BOYUT1_FID:
    genel: Varyant 1. boyut (renk) → ALTSTOKBOYUT1.
  BOYUT2_FID:
    genel: Varyant 2. boyut (beden) → ALTSTOKBOYUT2.
  ACIKLAMA:
    genel: Açıklama.
    sektor:
      eticaret: "Varyant adı ('Beden-4yaş')."
      mezbaha: "'Otomatik üretildi.'"
  TARTILI:
    genel: Tartılı ürün barkodu (terazi etiketi).
    sektor:
      mezbaha: "%62 — teraziden basılan ağırlıklı etiket barkodları."
  TartiTuru:
    genel: "'Terazi'."
  DegismeZamani:
    genel: Son değişiklik.
  Grubu_FID:
    genel: Barkod grubu → OZELLIST.
---

## Yan etkiler

`TRG_BARKOD_After_Insert_Update`: Barkod değerinde TAB / satır sonu karakteri varsa ilk boşluğa kadar kırpar (okuyucudan gelen kirli veriyi temizler). `Context_Info 0x55555` ile atlanır.

## Barkoddan ürün bulma

```sql
SELECT B.StokKart_FID, B.BIRIMI, B.BOYUT1_FID, B.BOYUT2_FID, S.STOKADI
FROM BARKOD B INNER JOIN STOKKART S ON S.StokKart_ID = B.StokKart_FID
WHERE B.BARKODU = @barkod;
```

Varyantlı üründe `__BarkodAltStokEslesmesiKontrol` barkod–varyant tutarlılığını kontrol eder. Barkoda özel fiyat: `__BARKODFIYAT` / `__BarkodFiyatOlustur`.

**Not:** BARKODU üzerinde benzersizlik kısıtı yok; aynı barkod iki stokta olabilir.
