---
ozet: Hiyerarşik stok kategori ağacı (web kategorisi / POS menü grubu); STOKKART.StokKategori_FID, StokKategori2_FID, StokKategori3_FID buraya bakar.
durum: taslak
kolonlar:
  StokKategori_ID:
    genel: Birincil anahtar.
  StokKategori_FID:
    genel: Üst kategori → STOKKATEGORI (kendine referans). Ağaç en fazla 5 seviye (FN$KategoriAgaci).
  KategoriAdi:
    genel: Kategori adı.
    sektor:
      restoran: POS ekranındaki menü grubu (Menüler, Kahvaltı, Çorbalar…).
  Basamak:
    genel: Seviye (1 = kök).
  AnahtarKelime:
    genel: Web anahtar kelimeleri (e-ticaret); POS kullanan kurulumlarda kategori butonu rengi.
    sektor:
      restoran: "**POS kategori butonu rengi**, 'R;G;B' biçiminde ('0;102;102' = koyu camgöbeği). Proje sahibi: 'muhtemelen renk'."
      siparis: "Aynı renk biçimi (POS/mobil ekranı)."
      toptan: "Aynı renk biçimi ('0;0;0')."
  Etkinmi:
    genel: Aktif mi.
  WebteYayinla:
    genel: Web'de yayınla.
  TiklanmaSayisi:
    genel: Web tıklanma sayısı.
  Upt_Flg:
    genel: Aktarım bayrağı.
---

Yan etkiler: INSERT/UPDATE'te `__KATEGORI_Insert` / `__KATEGORI_Update` → `__AKTARIM` (Oncelik 2, 'ticimax' ve 'woo').

Kategori yolu ('Ana.Alt.AltAlt'): `FN$KategoriAgaci(@id)`, `FN$StokKategorisi(@stok)`, `View_StokKategorisi`, `FN$StoklarKategoriListesi()`.
