---
ozet: "Cari dekont satırları — borç/alacak dekontu, cari virman, açılış (devir) kartı. Kasa/banka olmadan cariye doğrudan borç/alacak yazar (aynı yönde: BORC → CARIKART.BORC). Toplu virmanlar DEKONTFISI başlığında gruplanır."
durum: taslak
kolonlar:
  DekontIsl_ID:
    genel: Birincil anahtar.
  ISLEMKODU:
    genel: "CR_AcilisKarti (yıl açılışı/devir), CR_BorcDekontu, CR_AlacakDekontu, CR_VirmanBorc / CR_VirmanAlacak (cariler arası virman)."
  ISLEMTIPI:
    genel: "Tür metni — V21'de yalnız %2 dolu (dekontların çoğunu tür metni yazmayan bir uygulama/aktarım yazmış). ISLEMKODU kullanın."
  CariKart_FID:
    genel: Cari (%100).
  HESAPKODU:
    genel: Cari kodu.
  HESAPADI:
    genel: Cari adı (maskeli).
  BORC:
    genel: "Cariye borç — CARIKART.BORC aynı yönde artar."
  ALACAK:
    genel: Cariye alacak — CARIKART.ALACAK artar.
  TLBORC:
    genel: TL borç.
  TLALACAK:
    genel: TL alacak.
  DOVIZBORC:
    genel: Cari dövizinde borç.
  DOVIZALACAK:
    genel: Cari dövizinde alacak.
  PARABIRIMI:
    genel: İşlem dövizi.
  ISLEMKURU:
    genel: İşlem kuru.
  CARIKURU:
    genel: Cari kuru.
  DekontFisi_FID:
    genel: "Toplu dekont/virman fişi → DEKONTFISI."
  SERINO:
    genel: "Seri no ('00001', 'CRAD00000/00182')."
  ACIKLAMA:
    genel: Açıklama.
    sektor:
      eticaret: "'iş bank hv geldi' (havale düzeltmesi), 'HEDİYE ÇEKİ TANIMLAMA' (hediye çeki tutarı cariye alacak yazılıyor), 'DÜZELTME'."
      toptan: "'Önceki Dönemden Devir', muhasebe/avukat ücreti."
  DONEMNO:
    genel: Dönem.
  Upt_Flg:
    genel: "Güncelleme bayrağı (1 → 2 değişti; trigger yönetir)."
sorular:
  - "V21'de 1 Ocak 2026'da tek bir 770.00017 hesabına 6,34 milyon borç ve 8.461 müşteri carisine (120…) alacak virmanı var (tek DEKONTFISI). Küçük müşteri bakiyelerinin yıl başında gidere yazılması mı?"
kaynaklar:
  - TGR_DekontIsl_After_Insert, TGR_DEKONTISL_After_Update, TGR_DEKONTISL_After_Delete
  - "V21 sorgusu: ISLEMKODU dağılımı (CR_AcilisKarti 12.309, CR_VirmanAlacak 8.461, CR_AlacakDekontu 219, CR_BorcDekontu 206, CR_VirmanBorc 1)"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_DekontIsl_After_Insert` 🟦 | CARIKART BORC/ALACAK/TLBORC/TLALACAK += satırın değerleri (aynı yön) |
| UPDATE | `TGR_DEKONTISL_After_Update` 🟦 | Upt_Flg yönetimi; cari değiştiyse eskiden düşer yeniye ekler, değişmediyse farkı yazar |
| DELETE | `TGR_DEKONTISL_After_Delete` 🟦 | Cariden düşer |

## Bilinen sorunlar

1. UPDATE'te cari NULL'dan değere ya da değerden NULL'a değişirse `<>` karşılaştırması NULL döner; değerden NULL'a geçişte eski carinin bakiyesi düşülmez.
2. Tek satır varsayan trigger'lar.

## Yazma (ERP izi, 2026-12-19)

Dekont ve virmanda programın yazdığı kolonlar, sıra ve silme: [Cari dekont ve virman](../../../api/yazma-cari-dekont.md). Virmanın açıklaması yalnız `DEKONTFISI.ACIKLAMA`'dadır; satırda boş.
