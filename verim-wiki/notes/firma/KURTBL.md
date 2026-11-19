---
ozet: "Günlük döviz kurları (USD, EUR, GBP) — tarih başına serbest kur ve Merkez Bankası kuru. Kur boş (NULL) eklenirse trigger kaydı siler. Döviz dönüşümleri (FN$KurBilgisi, __ToTL, __ToDoviz) buradan okur."
durum: taslak
kolonlar:
  KurTbl_ID:
    genel: Birincil anahtar.
  TARIH:
    genel: Kur tarihi.
  DOVIZTURU:
    genel: "Döviz simgesi: '$', '€', '£' (PARABIRIMI kolonlarındaki değerlerle aynı)."
  KISAAD:
    genel: "ISO kodu: USD, EUR, GBP."
  ACIKLAMA:
    genel: "Döviz adı ('ABD DOLARI'; Altın'da 'INGILIZ STERLINI' / 'İNGİLİZ STERLİNİ' iki yazım)."
  SERBESTKURU:
    genel: "Serbest piyasa kuru. NULL eklenirse TGR_KURTBL_After_Insert satırı siler."
  MRKZBANKASIKURU:
    genel: Merkez Bankası kuru (veride serbest kurla aynı).
  BIRIMI:
    genel: Birim (1).
kaynaklar:
  - TGR_KURTBL_After_Insert, FN$KurBilgisi, FN$KurBilgisi3, __ToTL, __ToDoviz
  - "profil: V21 924, Altın 72, V1 468, V2 18, V3 63, V8 1.083 satır"
---

## Not

Kurlar firma veritabanında tutulur (VerimSQL'de de `MRKZKURU` var). Kayıt sayısı firmaya göre çok farklı: kur günlük çekilmiyor, işlem yapılan günlerde alınıyor olabilir. Döviz dönüşümünde tarihten önceki en yakın kuru kullanın.
