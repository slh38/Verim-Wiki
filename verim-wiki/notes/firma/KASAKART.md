---
ozet: "Kasa kartı — kasa kodu/adı, dövizi, toplam giren/çıkan (KASAISLEM trigger'ı artımlı tutar) ve bakiye (hesaplanan)."
durum: taslak
kolonlar:
  KasaKart_ID:
    genel: Birincil anahtar.
  KASAKODU:
    genel: Kasa kodu ('K01', '00001').
  KASAADI:
    genel: "Kasa adı ('MERKEZ KASA', 'NAKİT', 'USD KASA'). Mezbahada plasiyer adını taşıyan kasa var (maskeli)."
    sektor:
      restoran: "'NAKİT' — tek nakit kasası."
      eticaret: "Mağaza bazlı nakit kasaları ('… NAKİT SATIŞ')."
  PARABIRIMI:
    genel: "Kasa dövizi. Farklı dövizli KASAISLEM kasa toplamına yazılmaz."
  GIREN:
    genel: "Toplam giriş — KASAISLEM.BORC toplamı (trigger)."
  CIKAN:
    genel: "Toplam çıkış — KASAISLEM.ALACAK toplamı (trigger)."
  BAKIYE:
    genel: "HESAPLANAN: GIREN − CIKAN."
  ACIKLAMA:
    genel: Açıklama.
  IslemKodu:
    genel: "'Kasa' (V21)."
  MUHASEBEKODU:
    genel: Muhasebe hesap kodu.
  HesapPlani_FID:
    genel: Hesap planı (V1).
  OzelKod_FID:
    genel: Özel kod.
  DurumKodu:
    genel: Aktif / Pasif.
sorular:
  - "Restoranda (Altın) kasa hiç boşaltılmamış: GIREN 17,2 milyon, CIKAN 0. Gün sonu kasa devri/bankaya yatırma sisteme girilmiyor mu?"
kaynaklar:
  - TGR_KASAKART_InsteadOf_Update, TGR_KASAISLEM_After_Insert, View_KasaBakiyeleri, __KasaKartSil
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_KASAKART_InsteadOf_Update` 🟦 | Döviz değiştiyse GIREN/CIKAN'ı View_KasaBakiyeleri'nden **yeni dövizdeki** hareketlerle yeniden hesaplar; değişmediyse gelen GIREN/CIKAN'ı yazar (NULL gelirse 0) |

🟧 `__KasaKartSil`: kasa taksit planı, plasiyer, hareket, fiş, çek bordrosu veya banka işleminde kullanılıyorsa silmeye izin vermez.

## Bilinen sorunlar

1. UPDATE'te uygulama GIREN/CIKAN'ı NULL gönderirse toplam 0'a düşer (instead-of trigger gelen değeri yazar).
2. Bakiye kasa dövizi dışındaki hareketleri içermez.
