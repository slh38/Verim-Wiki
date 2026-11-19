---
ozet: "🟧 Trendyol mağaza bağlantı ayarları (satıcı ID, API kullanıcı/şifre, varsayılan kargo, iade/sevk adresi, cari hesap kodu öneki). Diğer pazar yerlerinin __XXSECENEKLER tabloları aynı kalıptadır. API kimlik bilgileri açık metin tutulur."
durum: taslak
kolonlar:
  Aktif:
    genel: Mağaza aktif.
  SupplierId:
    genel: Trendyol satıcı ID'si.
  UserName:
    genel: "Trendyol **API anahtarı** (kolon adı kullanıcı adı ama değer API key biçiminde). Gizli bilgi."
  Password:
    genel: "Trendyol **API secret** — açık metin. Gizli bilgi; profil okunmaz."
  VarsayilanKargo:
    genel: Varsayılan kargo firması.
  IadeAdresi:
    genel: Trendyol iade adresi ID'si.
  SevkAdresi:
    genel: Trendyol sevk adresi ID'si.
  KisaAd:
    genel: Mağaza kısa adı (sipariş/fatura önekinde, muhtemelen).
  KargoKoduGetir:
    genel: Kargo takip kodunu çek.
  TYHesapKoduBaslangic:
    genel: "Pazar yeri carilerinin hesap kodu öneki — gelen sipariş için açılan/kullanılan cari ('TRENDYOL00001' gibi)."
  CariMuhasebeKodu:
    genel: Cari muhasebe kodu (boş).
  MagazaAdi:
    genel: Mağaza adı (boş).
sorular:
  - "V21'de 2 Trendyol mağazası tanımlı; hangisi aktif, ürün eşleştirmesi (__TY_STOK) mağaza ayırmadığına göre ikisi aynı ürünleri mi satıyor?"
kaynaklar:
  - "profil: V21 2 satır (değerler maskeli)"
---

## Aynı kalıptaki ayar tabloları

`__HBSECENEKLER`, `__N11SECENEKLER`, `__AMAZONSECENEKLER`, `__PAZARAMASECENEKLER`, `__IDEFIXSECENEKLER`, `__CICEKSEPETISECENEKLER`, `__EPTTSECENEKLER`, `__GGSECENEKLER`, `__MODANISASECENEKLER`, `__SEFAMERVESECENEKLER`, `__KOCTASSECENEKLER`, `__TICIMAXSECENEKLER`, `__WOOSECENEKLER`, `__AKAKCESECENEKLER`, `__ODUYOSECENEKLER`, `__ETICARETSECENEKLER`. Ortak alanlar: aktiflik, API kimliği, kargo kodu çekme, **cari hesap kodu öneki** (`…HesapKoduBaslangic`), cari muhasebe kodu, mağaza adı.

## Güvenlik

- Tüm pazar yeri API anahtarları/şifreleri **açık metin** saklanıyor; veritabanı yedeğini alan herkes mağaza hesaplarına erişebilir. `__ETICARETSECENEKLER` ayrıca site veritabanı bağlantı bilgisi, FTP ve e-posta şifresi tutuyor.
- Wiki profilleri bu tablolarda değer örneği tutmaz (`tools/profile_columns.py` → `is_credential`).
- API tasarımında kimlik bilgileri veritabanı dışında (şifreli yapılandırma / gizli kasa) tutulmalı.
