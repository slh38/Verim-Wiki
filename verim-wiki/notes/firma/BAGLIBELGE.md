---
ozet: Bir karta (cari, stok, belge) bağlanan dış belge/dosya kaydı — belge adı, açıklama ve barkod.
durum: taslak
---

Kolonlar: `KartTuru` (bağlı kartın türü), `BagliKart_FID` (o karttaki ID), `BelgeAdi`, `Aciklama`, `Barkodu`. Polimorfik bağlantı (KartTuru + ID). GeraPOSWeb'de `BagliBelgesController` var. Neredeyse kullanılmıyor.
