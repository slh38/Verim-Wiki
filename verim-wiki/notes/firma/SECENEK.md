---
ozet: "Verim çekirdeğinin firma geneli seçenekleri; her DB'de tek satır (Secenek_ID = 1): varsayılan KDV, sistem dövizi, fatura KDV dahil/hariç, maliyet yöntemi, fiyat grupları, barkod üretimi, yedekleme, POS çalışma şekli, sipariş durumu, risk limiti."
durum: taslak
kolonlar:
  Secenek_ID:
    genel: Hep 1.
  KDVORANI:
    genel: "Varsayılan KDV oranı (V21/Altın/V2 10, V1/V8 20, V3 1)."
  SISTEMDOVIZI:
    genel: "'TL'."
  ALISFTRKDV:
    genel: "Alış faturası fiyat girişi: 'Kdv_Haric' (her yerde)."
  SATISFTRKDV:
    genel: "Satış faturası fiyat girişi: 'Kdv_Dahil' (V21, Altın, V1, V2) / 'Kdv_Haric' (V3, V8)."
    sektor:
      restoran: KDV dahil fiyat.
      eticaret: KDV dahil fiyat.
      siparis: KDV dahil fiyat.
      mezbaha: KDV hariç fiyat.
      toptan: KDV hariç fiyat.
  STOKKDVDURUMU:
    genel: "Stok kartı fiyatlarının KDV durumu (V1 dahil, diğerleri hariç)."
  SiparisKdvDurumu:
    genel: Sipariş fiyatı KDV durumu.
  MALIYETTURU:
    genel: "Maliyet yöntemi: 'Fifo' (V21, V3), 'Son Alış Fiyatı' (Altın, V2), 'Alışların Ortalaması' (V1)."
  FiyatGrubu_FID:
    genel: Varsayılan satış fiyat grubu.
  FiyatGrubu2_FID:
    genel: İkinci fiyat grubu.
  MaliyetFiyatGrubu_FID:
    genel: Maliyet için fiyat grubu.
  BARKODBASI:
    genel: "Otomatik barkod öneki (9 hane; firma GS1 numarası)."
  BARKODSAYACI:
    genel: Otomatik barkod sayacı.
  BARKODACIKLAMA:
    genel: "Etikette ne yazsın ('Stok Adı + Barkod')."
  YEDEKYERI:
    genel: "Yedek klasörü ('C:\\VerimSQLYedek', 'C:\\FornextYedek')."
  YEDEKSURESI:
    genel: Yedekleme aralığı.
  PosCalismaSekli:
    genel: "'Nakit' / 'Kredili' (V8): POS satışının varsayılan ödeme biçimi."
  SiparisDurumKodu:
    genel: "Yeni sipariş durumu ('SP_Bekliyor')."
  RISKLIMITI:
    genel: Faturada cari risk limiti kontrolü (V1).
  RISKLIMITISIPARIS:
    genel: Siparişte risk limiti kontrolü (V1).
  MASRAFCARILERI:
    genel: "Masraf carilerinin bakiyesi işlensin mi. Değişince TGR_SECENEK_After_Update tüm CRK_Masraf carilerin toplamını yeniden hesaplar."
  TEVK_PAYI:
    genel: Varsayılan tevkifat payı (2).
  TEVK_PAYDASI:
    genel: Varsayılan tevkifat paydası (3) → 2/3.
  FaturadaSiparisKuru:
    genel: Siparişten faturaya geçişte sipariş kurunu kullan.
  AlisFiyatiTipi:
    genel: "Alış fiyatı önerisi ('SonAlis')."
  WebSiparisSilme:
    genel: Web siparişleri silinebilir mi (V21).
  EFaturaNoAlani:
    genel: "e-Fatura numarasının yazıldığı alan ('BELGENO', V21)."
  TeraziMarkasi:
    genel: "Terazi markası ('Digi', V21)."
  MaksAlternatifStokSeviyesi:
    genel: Alternatif stok arama derinliği.
  DBGRID1:
    genel: Izgara renkleri (Delphi renk kodu); DBGRID2/3 benzer.
kaynaklar:
  - "TGR_SECENEK_After_Update"
  - "profil: 6 DB, tek satır"
---

## Not

`SECENEK` çekirdek ve firma geneli. 🟧 `__SECENEKLER` kullanıcı/terminal başına, 🟧 `__FIRMASECENEKLER` ise yerel firma ayarlarını tutuyor (TürkVet kullanıcısı, kulak numarası önekleri). **API için:** Fiyatın KDV dahil mi hariç mi girildiği (`SATISFTRKDV`) ve maliyet yöntemi (`MALIYETTURU`) buradan okunmalı; sektöre göre farklı.
