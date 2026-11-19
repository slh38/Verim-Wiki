---
ozet: Depo sayım başlığı. Sayılan miktarlar DEPOSAYDT'dedir; sayım stoğu kendisi değiştirmez — fark bir ST_MalSayimi stok fişiyle stoğa aktarılır (StokFisi_FID).
durum: taslak
kolonlar:
  DepoSay_ID:
    genel: Birincil anahtar.
  SAYIMNO:
    genel: "Sayım numarası; SP$GetLastSeriNo('DEPOSAY','SAYIMNO') ile üretilir."
  TARIH:
    genel: Sayım tarihi.
  Depolar_FID:
    genel: Sayılan depo.
  DEPOADI:
    genel: Depo adı (kopya).
  StokFisi_FID:
    genel: "Sayım farkını stoğa işleyen stok fişi (ST_MalSayimi, 'Stok sayım fişidir'). V21'de %75 dolu; NULL = henüz stoğa aktarılmamış sayım. Aktarımı yapan kod veritabanında yok (masaüstü Verim)."
  MEVCUTEDERI:
    genel: Sayım anındaki mevcut değeri (toplam).
  SAYIMEDERI:
    genel: Sayılan miktar değeri (toplam).
  SATISEDERI:
    genel: Satış fiyatıyla değer (toplam).
  Sayilan:
    genel: Sayılan toplam miktar.
  SayilanAnaBirim:
    genel: Sayılan toplam (ana birimde).
  ACIKLAMA:
    genel: "Serbest açıklama (V21: 'NK sayımı', marka adı; V1: 'Hızlı stok sayım -')."
  KdvDurumKodu:
    genel: "'Kdv_Haric' (GeraPOSWeb sabit yazar)."
  OZELKOD:
    genel: Özel kod (GeraPOSWeb NULL yazar).
sorular:
  - "Sayımı stoğa aktaran (ST_MalSayimi fişi açıp StokFisi_FID'yi dolduran) işlem masaüstü Verim'de mi? Fark mı yazılıyor, yoksa sayılan miktar mı?"
kaynaklar:
  - "GeraPOSWeb: Pages/Joker/Depo/DepoSayim.razor (BtnKaydet_Click)"
  - TGR_DEPOSAY_After_Delete, __DepoSayimTekrarlanan
  - "profil: V21 210 sayım / 87.325 satır; V1 1 sayım"
---

## Ne işe yarar

Depo sayımı iki aşamalıdır:

1. **Sayım girişi:** DEPOSAY + DEPOSAYDT. GeraPOSWeb'in "Depo Sayım" ekranı barkod okutarak satır üretir (V21'deki satırların %97'si GeraPOSWeb biçiminde `SATIR = '0-00001'`).
2. **Stoğa aktarım:** Sayım bir `ST_MalSayimi` stok fişine dönüşür ve `StokFisi_FID` dolar. Bu adım veritabanında kodlanmamış (masaüstü uygulama). V21'de 210 sayımın 158'i aktarılmış.

🟧 `__DepoSayimTekrarlanan(@DepoSay_ID)`: sayımın kopyasını açar, aynı stoğun tekrar okutulmuş satırlarını `SUM(SAYILAN)` ile tek satırda birleştirir ve yeni ID'yi döndürür. Eski sayım silinmez.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| DELETE | `TGR_DEPOSAY_After_Delete` 🟦 | Sayımın satırlarını (DEPOSAYDT) siler — tek satır varsayar; açıklama yorumu FATURA trigger'ından kopya |

## Bilinen sorunlar

1. GeraPOSWeb satırları `AddAsync` ile **beklemeden** (await yok) yazıp sayfayı yeniliyor; ağ/sunucu hatasında satır kaybı fark edilmez.
2. Çok satırlı DELETE'te trigger yalnız bir sayımın satırlarını siler.
