---
ozet: "Fatura (satır) başına KDV muafiyet/istisna kodu ve sebebi; e-Fatura XML'inde TaxExemptionReasonCode/Reason olarak gönderilir. V21'de 5.064 satır (neredeyse hepsi 301 'Mal ihracatı', 4.098 satış faturası), V8'de 31; diğerlerinde boş. GeraPOSWeb (🟧 UyumSoft fatura oluşturucu) okur."
durum: taslak
kolonlar:
  KdvMuafiyeti_ID:
    genel: Birincil anahtar.
  Fatura_FID:
    genel: Fatura. V21'de 5.063 FT_Satis + 1 FT_AlisIade.
  FaturaDT_FID:
    genel: "Fatura satırı. GeraPOSWeb önce satır eşleşmesini, yoksa fatura düzeyindeki kaydı kullanır."
  KdvMuafiyetKodu:
    genel: "GİB istisna kodu. V21: 301 (5.046 satır, 11/1-a mal ihracatı), 230 (16, külçe altın), 231 (1); V8: 351 'İstisna olmayan diğer' (%74 dolu)."
    sektor:
      eticaret: "301 = mikro ihracat (yurt dışı pazar yeri siparişleri); satırların KDV'si 0 (5.046'nın 5.040'ı)."
  KdvMuafiyetSebebi:
    genel: "Kodun metni ('11/1 - a Mal ihracatı'); e-Faturaya olduğu gibi yazılır."
kaynaklar:
  - "_ref GeraPOSWeb: UyumSoftInvoiceBuilder.MuafiyetBilgisiniUygula / FaturaMuafiyetiniUygula (EfaturaHazirlikModel.KdvMuafiyetleri)"
  - "V21'de salt okuma sorgusu: kod × fatura sayısı × tarih (2026-01-02 … 2026-11-11) × FATURADT.KDV"
---

## Not

Veritabanında bu tabloya yazan nesne yok; satırları masaüstü uygulama ya da fatura oluşturan entegrasyon yazıyor. GeraPOSWeb e-Fatura hazırlarken satırın muafiyetini kullanıyor. `EFaturaTuru = 'IHRACAT'` ise kodu her durumda 301, `EFaturaTipi = 'IHRACKAYITLI'` ise 701 olarak eziyor. Bkz. [e-Fatura](../../../akislar/efatura.md).

V21'deki 301 kayıtları yurt dışı pazar yeri satışlarına (mikro ihracat) ait görünüyor.
