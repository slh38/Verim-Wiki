---
ozet: "🟧 Üretim emri (iş emri) başlığı: hangi reçeteyle hangi mamulden ne kadar üretilecek, ne kadarı gerçekleşti, hangi sipariş satırı için, hangi aşamada. Çekirdek URETIM tablosu hiçbir müşteride kullanılmıyor; üretim tamamen bu tabloyla yürüyor. Elitra 33.866, Brango 1.477, adım 160; mezbahada (V3) 'ParçaBağımsız' kesim emirleri."
durum: taslak
kolonlar:
  Uretim_ID:
    genel: Birincil anahtar.
  PARTINO:
    genel: "Parti/iş emri no. STOKFISIDT.OZELKOD2 ve LOKASYON'a taşınır."
    sektor:
      uretim: "Elitra: '10-5' (hafta-sıra; __TOPLUURETIM ve __URETIMPLANLAMA ile aynı parti); Brango: haftalık parti ('27-HAFTA')."
      mezbaha: "'ddMMyy-n' (GeraPOSWeb ParcaBagimsiz, günün sıra no'su); stok fişi lokasyonu 'PB-<PARTINO>-…'."
      eticaret: "adım: '31-12-2056' biçimi (bilinmiyor)."
  URETIMTARIHI:
    genel: Üretim (emir) tarihi; stok fişi satırlarının ISLEMTARIHI olur.
  OZELKOD:
    genel: "Sipariş bağlantısı: '<SiparisDT_ID>.<SATIR>' ('93199.0-0001'). SATIR '1…' ile başlıyorsa takım (SIPARISTAKIMDT) satırı. __UretimGirisCikisYap bu metni ayrıştırıp stok fişine SiparisDT_FID/SiparisTakimDT_FID yazar."
    sektor:
      eticaret: "adım: 'E375' gibi kodlar (fason işlerinde 'E…' önekiyle ayrı yol)."
      mezbaha: "'ParcaBagimsiz'."
  StokKart_FID:
    genel: Üretilecek mamul (STOKKART). Mezbaha parça bağımsız emirde boş.
  MAMULADI:
    genel: Mamul adı (kopya).
  MAMULKODU:
    genel: Mamul stok kodu (kopya).
  MAMULBARKODU:
    genel: "Mamul barkodu; Brango'da serbest metin ('PANİKBAR', 'KİLİTLİ')."
  URETIMMIKTARI:
    genel: Planlanan üretim miktarı.
  ONGORULENURT:
    genel: Öngörülen üretim (veride URETIMMIKTARI ile aynı).
  URETIMREFERANSI:
    genel: Üretim referans miktarı (veride URETIMMIKTARI ile aynı).
  GERCEKLESENURT:
    genel: "Gerçekleşen üretim; __UretimGirisCikisYap her bildirimde, fason çekilişinde __FASONDTCEKILENINSERT artırır. URETIMMIKTARI'na ulaşınca __URETIM_INSERT/UPDATE aşamaları __URETIMBITTI'ye yazar."
  ASAMADURUMU:
    genel: "Son durum: 'GCFIS' (giriş-çıkış fişi yazıldı) ya da son aşamanın adı ('ÜRETİM', 'KASA KAPLAMA')."
  SONASAMA:
    genel: Son aşama sırası.
  AsamaSira:
    genel: Şu anki aşama sırası (Elitra).
  GirisStokFisi_FID:
    genel: "Mamul girişi stok fişi (ST_UretimGiris); emir başına tek fiş, her bildirim yeni satır ekler."
  CikisStokFisi_FID:
    genel: "Hammadde çıkışı stok fişi (ST_UretimCikis); emir başına tek fiş."
  UretimRct_FID:
    genel: "Kullanılan reçete (__URETIMRCT); -1 = reçetesiz (mezbaha parça bağımsız)."
  RCTKODU:
    genel: Reçete kodu (kopya).
  RCTADI:
    genel: Reçete adı (kopya).
  RCTMIKTARI:
    genel: Reçetenin ürettiği miktar (veride 1).
  RCTCARPANI:
    genel: Reçete çarpanı (yalnız adım).
  BIRIMFIYATI:
    genel: Mamul birim maliyeti/fiyatı; giriş satırına yazılır.
  TOPLAM:
    genel: "KDV'siz toplam olarak adlandırılmış ama planlanan maliyetle tutmuyor (Brango 1.143 / 1.477, Elitra 33.447 / 33.857 emirde farklı). Planlanan maliyet = BIRIMFIYATI × URETIMMIKTARI = Σ __URETIMDT.TOPLAMFIYATI (docs/api/uretim.md)."
  KDV:
    genel: KDV tutarı.
  NETTUTAR:
    genel: KDV dahil toplam.
  Depolar_FID:
    genel: Üretim deposu (giriş ve çıkış aynı depo).
  Siparis_FID:
    genel: Sipariş başlığı.
  SiparisDT_FID:
    genel: "Sipariş satırı. Elitra'da 33.866 emrin 33.864'ü, Brango'da hepsi siparişe bağlı."
  SiparisStokAdi:
    genel: Siparişteki ürün adı (takım/köşe takımı açıklaması).
  HESAPADI:
    genel: Sipariş carisinin adı (kopya, maskeli).
  SIPARISNO:
    genel: Sipariş no ('ELT-013-00/01022').
  TESLIMTARIHI:
    genel: Teslim tarihi (Elitra %99).
  SevkAdres_FID:
    genel: Sevk adresi (Brango).
  ISLEMKODU:
    genel: "İşlem kodu değil, serbest etiket."
    sektor:
      uretim: "Elitra: siparişin türü ('TEŞHİR', 'MAĞAZA', 'STOK'); Brango: müşteri/proje adı (kişisel/ticari ad, örnek verilmez)."
  GRUBU:
    genel: "Mamul grubu ('KANEPE', 'KÖŞE TAKIMI', '01-KANAT')."
  DEGER1ISIM:
    genel: "Ölçü alanlarının başlıkları (DEGER1-4ISIM); değerler EN, BOY, YUKSEKLIK, AGIRLIK kolonlarında."
    sektor:
      uretim: "Brango (çelik kapı): 'Kanat_En', 'Kasa_En', 'Kapı_En'; diğerlerinde varsayılan 'En/Boy/Kalınlık/Ağırlık'."
  EN:
    genel: "Ölçü 1 (Brango: kapı/kanat eni, cm)."
  BOY:
    genel: Ölçü 2 (Brango boyu).
  Miktar2:
    genel: "İkinci miktar (Brango: örn. kanat sayısı); __UretimGirisCikisYap Miktar2/Miktar3 dolu gelirse ayrı giriş satırları yazar."
  Sure:
    genel: Tahmini üretim süresi (Brango %14).
  ACIKLAMA:
    genel: Açıklama.
  KdvDurumKodu:
    genel: "'Kdv_Haric' / 'Kdv_Dahil'."
kaynaklar:
  - "__UretimGirisCikisYap, __UretimIcinCikisDTInsert, __URETIM_INSERT/UPDATE, __TGR_Uretim_InsteadOf_Delete, __FASONDTCEKILENINSERT, __FASONDELETE"
  - "_ref GeraPOSWeb: UretimsController (ParcaBagimsiz, UretimAsamaIlerlet → __UretimGirisCikisYapAltUretimli)"
  - "elitra_Verim_25 / brango_Verim_34 salt okuma sorguları: siparişe bağlı emir oranı, stok fişi olan emir sayısı, yetim kayıtlar"
  - "API doğrulaması 2026-11-19 (docs/api/uretim.md): GERCEKLESENURT = Σ ST_UretimGiris (%100); fiş ISLEMTARIHI = URETIMTARIHI"
sorular:
  - "adım'daki PARTINO '31-12-2056' ve OZELKOD 'E375' neyi kodluyor?"
  - "Brango'da 1.477 emrin yalnız 6'sının stok fişi var: üretim stok girişi başka yoldan mı (fatura/irsaliye) yapılıyor? [veri karşılaştırması]"
---

## Yaşam döngüsü

```mermaid
flowchart LR
  S[SIPARISDT] -->|sipariş satırına özel reçete kopyası| R[__URETIMRCT]
  R --> U[__URETIM<br>iş emri]
  U --> D[__URETIMDT<br>hammadde satırları]
  U --> A[__ASAMAURT<br>emrin aşamaları]
  A -->|aşama ilerlet: GeraPOSWeb / masaüstü| P[__UretimGirisCikisYap]
  P --> G[STOKFISI ST_UretimGiris<br>mamul girişi]
  P --> C[STOKFISI ST_UretimCikis<br>hammadde çıkışı]
  P --> H[__URETIMASAMA<br>aşama hareketi]
  P -->|GERCEKLESENURT| U
  U -->|tamamlandı| B[__URETIMBITTI]
```

Ayrıntı: [Üretim akışı](../../../akislar/uretim.md).

## Bilinen sorunlar

1. `__TGR_Uretim_InsteadOf_Delete` tek satır varsayıyor. Silinen emrin aşama hareketlerini (`__URETIMASAMA`) ve bitti kayıtlarını silmiyor: Elitra'da 183, Brango'da 24 yetim aşama hareketi var.
2. `__URETIM_INSERT/UPDATE` sevkiyat türünü `SELECT TOP 1 … FROM __SECENEKLER` ile, sırasız okuyor. Sonuç rastgele bir kullanıcının ayarı olabiliyor.
3. Elitra'nın 2026 veritabanında 2023'ten kalma emirler de var (en eski URETIMTARIHI 2023-08-02): açık emirler yıl devriyle taşınıyor gibi.
