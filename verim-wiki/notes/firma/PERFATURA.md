---
ozet: Periyodik (tekrarlayan) fatura şablonu — belirli bir cariye belirli aralıklarla kesilecek faturanın planı (kira, abonelik, bakım ücreti vb.).
durum: taslak
kolonlar:
  PLANISMI:
    genel: Plan adı.
  CariKart_FID:
    genel: Fatura kesilecek cari → CARIKART.
  CALISMASEKLI:
    genel: Çalışma şekli (otomatik/manuel).
  PERIYODU:
    genel: Periyot birimi (gün/hafta/ay/yıl).
  PERIYODSAYISI:
    genel: Kaç periyotta bir kesileceği.
  GUNU:
    genel: Kesim günü.
  BASLANGIC:
    genel: Başlangıç tarihi.
  TUTARI:
    genel: Fatura tutarı.
  SONOLUSTURMA:
    genel: Son fatura oluşturma tarihi.
  SONRAKIOLUS:
    genel: Bir sonraki oluşturma tarihi.
  ADEDI:
    genel: Toplam kesilecek adet.
  KesilenAdet:
    genel: Şimdiye kadar kesilen adet.
  Grubu_FID:
    genel: Periyodik grup → OZELLIST.
---

Satırları [PERFATURADT](PERFATURADT.md)'de. Neredeyse hiç kullanılmıyor (sadece V1 test DB'sinde 1 kayıt).

**Dikkat:** `FATURA.PerFatura_FID` kolonu adına rağmen restoranda **masa ID'si** için kullanılıyor; PERFATURA ile ilişkilendirme yapılırken sektöre bakılmalı.
