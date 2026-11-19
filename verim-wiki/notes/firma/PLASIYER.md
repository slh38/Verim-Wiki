---
ozet: Satış temsilcileri / garsonlar / satıcılar — belgelerde Plasiyer_FID ile, satırlarda kısa adıyla (OZELKOD3) izlenir.
durum: taslak
kolonlar:
  Plasiyer_ID:
    genel: Birincil anahtar.
  KISAADI:
    genel: Kısa ad — FATURADT.OZELKOD3'e ve View_FATURA.SATICI'ya yazılır.
    sektor:
      restoran: Garson / şef adı (BUSE ŞEF, MUSA MÜDÜR).
  ADISOYADI:
    genel: Ad soyad.
  DurumKodu:
    genel: Aktif/Pasif.
---

Kullanıcının varsayılan plasiyeri `VerimSQL.KULLANICIVARSAYILAN.Plasiyer_FID`'dedir (GeraPOS web satışında kullanılır). Prim oranları `PLASORANI` (stok grubu/özel kod bazında; kullanılmıyor).
