---
ozet: Ürün (ve kategori) resimleri — dosya adı ve klasör bilgisi; vitrin resmi, varyant (renk) resmi ve web yayın durumu.
durum: taslak
kolonlar:
  StokKart_FID:
    genel: Stok → STOKKART.
  StokKategori_FID:
    genel: Kategori resmi ise → STOKKATEGORI.
  KlasorAdi:
    genel: "Klasör ('Resim_1\\', 'Kategori\\'). Dosyanın kendisi veritabanında değil, dosya sisteminde/FTP'de."
  DosyaAdi:
    genel: Dosya adı.
  FileSize:
    genel: Boyut.
  VitrinResim:
    genel: Ana (vitrin) resim. Bir stokta tek olmalı — TGR_STOKRESIM_After_Update diğerlerini 0 yapar.
  WebteYayinla:
    genel: Web'de yayınla.
  BOYUT1_FID:
    genel: Varyant resmi (renk) → ALTSTOKBOYUT1.
  BOYUT2_FID:
    genel: Varyant resmi → ALTSTOKBOYUT2.
  EklenmeTarihi:
    genel: Eklenme tarihi.
---

Yan etkiler: INSTEAD OF INSERT ve AFTER DELETE trigger'ları `STOKKART.ResimSayisi`'nı yeniden sayar. Pazar yeri resim eşleşmesi `__STOKRESIM_PRODUCTIMAGES`.
