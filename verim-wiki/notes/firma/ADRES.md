---
ozet: Carilerin sevk ve fatura adresleri (bir cariye birden çok adres); FATURA/SIPARIS'teki SevkAdres_FID ve FaturaAdres_FID buraya bakar.
durum: taslak
kolonlar:
  Adres_ID:
    genel: Birincil anahtar.
  CariKart_FID:
    genel: Cari → CARIKART.
  ADRESTURU:
    genel: "'Sevk_Adresi' (varsayılan) / 'Fatura_Adresi'."
  ADRESADI:
    genel: Adres başlığı.
    sektor:
      restoran: Telefon numarası (paket servis müşterisi) — adres adı olarak telefon yazılıyor.
  UNVAN:
    genel: Adresteki ünvan / alıcı adı.
  ILGILIA:
    genel: İlgili kişi.
  ILGILIB:
    genel: İkinci ilgili kişi.
  ADRES:
    genel: Açık adres (200).
  ADRES2:
    genel: Adres devamı.
  ILI:
    genel: İl.
  ILCESI:
    genel: İlçe.
  ULKESI:
    genel: Ülke.
  POSTAKODU:
    genel: Posta kodu.
  KapiNo:
    genel: Kapı no.
  BinaNo:
    genel: Bina no.
  TELEFONU:
    genel: Telefon.
  VERGIDAIRESI:
    genel: Vergi dairesi (fatura adresi için).
  VERGINUMARASI:
    genel: Vergi / TC no.
  EFaturaPK:
    genel: e-Fatura posta kutusu.
  VARSAYILAN:
    genel: Varsayılan adres ('0'/'1').
  Upt_Flg:
    genel: Aktarım bayrağı (TGR_ADRES_After_Update yönetir).
---

**Not:** `SevkAdres_FID` adındaki kolonlar `SEVKADRES` tablosuna değil bu tabloya bakar (SQL kodlarındaki JOIN'lerden doğrulandı).

E-ticarette 592.000 kayıt — her pazar yeri siparişi için teslimat ve fatura adresi ayrı satır olarak açılıyor. Kişisel veri yoğun tablo.

Yan etkiler: `TGR_ADRES_After_Update` sadece Upt_Flg geçişini yönetir. Cari silinince `TGR_CARIKART_After_Delete` adresleri siler.
