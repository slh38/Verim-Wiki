---
ozet: "Çek / senet kartı — bir çekin tüm hayatı (portföyde, tahsilde, ciro edildi, iade, kendi çekimiz). Kartı program bordro kaydında açar (giriş ya da kendi çekimiz); her bordro hareketinde (CEKBORDRODT) DURUMKODU, devir hesabı güncellenir."
durum: taslak
kolonlar:
  CekKart_ID:
    genel: Birincil anahtar.
  TURKODU:
    genel: "CK_MusteriCeki (alınan) / CK_KendiCekimiz (verilen)."
  DURUMKODU:
    genel: "Güncel durum: Portfoyde, Tahsilde, CiroEdildi, IadeVerildi, KendiCekimiz (V8'de hepsi görülüyor)."
  ISLEMKODU:
    genel: "Kartı açan bordro işlemi (sonraki hareketlerde değişmez): CK_CekGiris, CK_CekCikisCH (cari hesaba ciro), CK_CekCikisBT (bankaya tahsile), CK_IadeAlinanCek, CK_IadeVerilenCek."
  CEKNO:
    genel: Çek numarası.
  TARIH:
    genel: "Vade tarihi (bordro trigger'ı '… vade tarihli belge' açıklamasında bunu kullanır)."
  TANZIMTARIHI:
    genel: Düzenlenme tarihi.
  BORC:
    genel: "Kendi çekimizde tutar (V21 %100)."
  ALACAK:
    genel: Müşteri çekinde tutar.
  BORCLUADI:
    genel: "Keşideci / borçlu (kişisel veri; maskeli). V21'de kendi çeklerinde banka adı yazılmış."
  BANKAADI:
    genel: Çekin bankası.
  SUBESI:
    genel: Banka şubesi.
  BANKAHESAPNO:
    genel: Çek hesap no (maskeli).
  ODEMEYERI:
    genel: Ödeme yeri (şehir).
  TCNO:
    genel: Keşideci kimlik no (maskeli; V8'de seyrek).
  CariKart_FID:
    genel: Çeki aldığımız / verdiğimiz cari.
  HESAPKODU:
    genel: Cari kodu.
  HESAPADI:
    genel: Cari adı (maskeli).
  DEVIRHESAPKODU:
    genel: "Son devredilen hesap (ciro edilen cari, tahsile verilen banka, kasa)."
  DEVIRHESAPADI:
    genel: Son devir hesabının adı (maskeli).
  DEVIRHESAPNO:
    genel: Son devir hesabının ID'si.
  DEVIRTARIHI:
    genel: Son devir tarihi.
  DEVIR:
    genel: "Önceki dönemden devreden çek (V21 %70, V8 %78)."
  BankaKart_FID:
    genel: "Kendi çekimizin banka hesabı."
  SERINO:
    genel: "Kart seri no. Program ISLEMKODU içinde SERINO'ya göre metin sıralayıp sonuncuyu bir artırır; 9'dan sonra hep 10 önerir (tekrarlı numaralar)."
  ACIKLAMA:
    genel: Açıklama.
    sektor:
      mezbaha: "'<çek no> NL ÇEK; <n>' biçimi."
  DONEMI:
    genel: "Ay adı ('Ocak')."
  DONEMNO:
    genel: Dönem.
  TMP_Serino:
    genel: "Formun geçici negatif numarası; trigger yeni kartı bununla bulur. Eski kartlarda aynı numara tekrarlanıyor (çakışma riski)."
  AnimsaTarih:
    genel: Hatırlatma tarihi.
  AnimsaSaat:
    genel: Hatırlatma saati.
kaynaklar:
  - TGR_CEKBORDRODT_After_Insert/Update/Delete, TGR_CekKart_After_Update/Delete, View_CEKKART, View_CariRiskToplamlari
  - "profil: V21 468, V1 1, V3 15, V8 1.397 çek"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_CekKart_After_Update` 🟦 | Eski hâli `CEKKART_upt` geçmiş tablosuna |
| DELETE | `TGR_CekKart_After_Delete` 🟦 | `CEKKART_DEL` arşivine |

Durum değişiklikleri bordrolarla yapılır; bkz. [CEKBORDRO](CEKBORDRO.md) ve [Finans](../../../akislar/finans.md). Vadesi gelmemiş müşteri çekleri cari riske girer (`View_CariRiskToplamlari`).
