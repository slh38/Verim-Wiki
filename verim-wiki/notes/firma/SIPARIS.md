---
ozet: Sipariş ve teklif başlığı — alınan/verilen sipariş, alınan/verilen teklif ve tedarik talebi; satırları SIPARISDT'de, durumu satırların karşılanma durumundan otomatik hesaplanır.
durum: taslak
kolonlar:
  Siparis_ID:
    genel: Birincil anahtar.
  ISLEMKODU:
    genel: "Belge türü (VerimSQL.ISLEMKODU): SP_AlinanSiparis, SP_VerilenSiparis, SP_AlinanTeklif, SP_VerilenTeklif, SP_Tedarik (tedarik talebi)."
  ISLEMTIPI:
    genel: "Türün metni ('Alınan Sipariş', 'Verilen Teklif'…)."
  DURUMKODU:
    genel: "Durum kodu: SP_OnayBekliyor (web/mobilden gelen), SP_Bekliyor, SP_Hazirlaniyor, SP_Hazir, SP_KismiSiparis, SP_SiparisEdildi, SP_Karsilandi, SP_Tamamlandi, SP_IptalEdildi, SP_Uretiliyor, SP_UretimPlanlaniyor, SP_SevkOnayi, SP_KismiSevkOnayi; toptanda (V8) sözlükte olmayan 'SP_Onaylandi' de var. Satırlardan trigger/SP ile hesaplanır."
  DURUMU:
    genel: "Durumun metni ('Hazır', 'Bekliyor'…). **DURUMKODU ile senkron değil** — e-ticarette SP_Karsilandi olan 618 siparişte DURUMU 'Bekliyor'. Programatik işlemde DURUMKODU kullanın."
  SIPARISNO:
    genel: Sipariş numarası.
    sektor:
      eticaret: "Pazar yeri önekli: 'TRD141786' (Trendyol), HB, TCMX…"
      toptan: "16 haneli / 'TRK…' (ihracat)."
  TARIH:
    genel: Sipariş tarihi.
  TESLIMTARIHI:
    genel: Teslim (termin) tarihi.
    sektor:
      eticaret: "Gerçek teslim hedefi değil: e-ticaret entegrasyonu siparişi otomatik olarak aynı günün akşamına (ör. 20:59) kapanış zamanı olarak yazıyor (proje sahibi, 2026-11-19). Açık siparişte bu tarihin geçmesi = gününde kapanmayan sipariş."
      uretim: Satır bazında termin tarihi (Elitra %99 dolu); gecikme hesabında kullanılır.
  CariKart_FID:
    genel: Cari → CARIKART.
  HESAPKODU:
    genel: Cari kodu (kopya). E-ticarette kanal carisi ('TRENDYOL00001', 'TICIMAX00001').
  HESAPADI:
    genel: Cari adı (kopya).
  SevkAdres_FID:
    genel: Teslimat adresi → ADRES.
  FaturaAdres_FID:
    genel: Fatura adresi → ADRES.
  Plasiyer_FID:
    genel: Satış temsilcisi → PLASIYER.
  OZELKOD:
    genel: Özel kod.
    sektor:
      eticaret: Pazar yeri kısa kodu (TRD, HB, TCMX).
      mezbaha: "Hayvan ön listesinde aracın plakası (__Hayvan_Onliste_HayvanSiparisYaz). Ön liste faturaya aktarılınca sipariş silinir."
  OzelKod_FID:
    genel: Özel kod → OZELLIST (Siparis_OzelKod_FID).
  OZELKOD3:
    genel: Özel kod 3.
    sektor:
      eticaret: "'IHRACAT' — yurt dışı siparişi."
  ACIKLAMA:
    genel: Açıklama.
    sektor:
      eticaret: Pazar yeri sipariş numarası (10–12 hane).
      siparis: "'Bayi mobil sipariş', 'WEB TEST…'."
      toptan: "Konteyner/ölçü notları ('CONT NO: …', 'ÖZEL ÖLÇÜ…')."
  ACIKLAMA2:
    genel: Açıklama 2.
    sektor:
      eticaret: Paket numarası / alıcı adı.
      toptan: "Teklif ödeme şartları ('*FİYATIMIZ 45 GÜN…', '*FİYATIMIZ NAKİT…')."
      mezbaha: "Hayvan ön listesinde rapor no (muhtemelen veteriner sağlık raporu); müstahsil makbuzuna (FATURA.ACIKLAMA2) ve kesim fişlerine (STOKFISI.ACIKLAMA2) taşınır."
  ACIKLAMA3:
    genel: Açıklama 3 — kaynak etiketi.
    sektor:
      eticaret: Kargo takip numarası (14–16 hane).
      siparis: "'Webden gelen sipariş', 'Webden gelen teklif', 'Mobilden gelen sipariş' (GeraPOSWeb)."
      toptan: "Teklif şartları ('*TEKLİF GEÇERLİLİK…', '*TERMİN 4 İŞ GÜNÜ…')."
      mezbaha: "Hayvan ön listesinde alt müşteri adı; ID'si SevkAdres_FID'e yazılır (GeraPOSWeb ADRES.UNVAN ile okur)."
  URTGRUBU:
    genel: Üretim grubu (çekirdek anlam).
    sektor:
      eticaret: "**Kargo firması**: 'Trendyol Express Mar', 'hepsiJET', 'Aras Kargo Marketp'… (%100 dolu). Kolon varchar(20) olduğu için firma adları 20 karakterde kesiliyor."
  URTOZELKODU:
    genel: Üretim özel kodu.
  TeklifDurumu:
    genel: Teklif kabul/sonuç işareti.
    sektor:
      toptan: "%52 dolu — teklif kabul edildi."
  ONAY:
    genel: "Onay ('+')."
  Rota:
    genel: Sevkiyat rotası.
    sektor:
      siparis: "Sayısal değer ('3') — muhtemelen vardiya/rota ID (doğrulanacak)."
  TOPLAM:
    genel: KDV hariç toplam.
  ARATOPLAM:
    genel: Ara toplam.
  KDV:
    genel: KDV toplamı.
  INDIRIM:
    genel: İndirim.
  NETBORC:
    genel: Alınan siparişte müşteri borcu (bilgi amaçlı; cari bakiyeyi ETKİLEMEZ — sipariş trigger'ı cariye yazmaz).
  NETALACAK:
    genel: Verilen siparişte tedarikçi alacağı (bilgi amaçlı).
  PARABIRIMI:
    genel: Para birimi (toptanda $, £, €).
  ISLEMKURU:
    genel: Kur.
  GC_Tipi:
    genel: 1 giriş (verilen sipariş/teklif) / 2 çıkış (alınan sipariş).
  Depolar_FID:
    genel: Depo.
  Sube_FID:
    genel: Şube (e-ticarette pazar yeri kanalı).
  Fatura_FID:
    genel: Siparişten kesilen fatura.
  WebSiparis_ID:
    genel: Web sitesindeki sipariş ID'si.
  WebSiparisNo:
    genel: Web sipariş no.
  Siparis_UUID:
    genel: İç benzersiz kimlik.
  SiparisDT_Sayisi:
    genel: Satır sayısı.
  SevkEdilebilir:
    genel: Sevkiyat ekranlarında listelenir.
  SiparisOnayi:
    genel: Sipariş onaylandı.
sorular:
  - "[veri karşılaştırması] Sipariş firmasında (V1) SIPARIS.Rota = '3' neyi gösteriyor?"
kaynaklar:
  - "proje sahibi (2026-11-19): e-ticarette TESLIMTARIHI otomatik akşam kapanış zamanı"
  - TGR_SiparisDT_After_Insert/Update/Delete, TGR_Siparis_After_Update, SP$SiparisDTKalanToplamlari, SP$SiparisFisDurumunuYaz
  - __SiparisWebIslemleri
  - VerimSQL.ISLEMKODU (SP_*)
---

## Ne işe yarar

Sipariş/teklif başlığı. Satırlar [SIPARISDT](SIPARISDT.md). **Sipariş stok ve cari bakiyesini değiştirmez**; stok etkisi rezerv (`STOKKART.REZERVMIKAR` ← alınan sipariş) ve beklenen (`STOKKART.BEKLENENSIPARIS` ← verilen sipariş) üzerindendir. Fiziksel hareket, siparişten irsaliye/fatura kesilince FATURADT (`SiparisDT_FID`) ile olur.

## Durum makinesi

```mermaid
stateDiagram-v2
  [*] --> SP_OnayBekliyor: web/mobil
  [*] --> SP_Bekliyor: masaüstü
  SP_OnayBekliyor --> SP_Bekliyor: onay
  SP_Bekliyor --> SP_Hazirlaniyor: sevkiyat onayı
  SP_Bekliyor --> SP_Hazir: rezerv tamam (__REZERVSTOK)
  SP_Hazirlaniyor --> SP_Hazir
  SP_Hazir --> SP_Karsilandi: tümü faturalandı/irsaliyelendi (KALAN = 0)
  SP_Bekliyor --> SP_Karsilandi
  SP_Karsilandi --> SP_Bekliyor: karşılayan satır silinirse
  SP_Bekliyor --> SP_IptalEdildi
  SP_Karsilandi --> SP_Tamamlandi: elle kapatma
```

Tedarik talepleri (`SP_Tedarik`) için: SP_Bekliyor → SP_KismiSiparis → SP_SiparisEdildi → SP_Karsilandi.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_Siparis_After_Update` | Upt_Flg; iptale geçişte satırlar uygun değilse eski duruma geri döndürür |
| DELETE | `TGR_Siparis_InsteadOf_Delete` → `TGR_Siparis_After_Delete` | Önce satırları siler; SIPARIS_DEL'e arşivler |
| DELETE | `__SIPARIS_Delete` | Tedarik talebiyse tedarik planını (__TEDARIKPLAN, __SiparisDT_Tedarik) ve bağlı verilen siparişleri temizler |
