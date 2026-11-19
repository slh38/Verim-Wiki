---
ozet: "POS tahsilatının taksit satırları — taksit başına tutar, gün ve bankaya yatma (hesaba geçme) tarihi. Başlık POSTAHSIL. V1'de 132.920 satır var ama başlık tablosu boş: başlıkların toplu silinmesinden kalan yetim satırlar."
durum: taslak
kolonlar:
  PosTahsilDT_ID:
    genel: Birincil anahtar.
  PosTahsil_FID:
    genel: "Başlık → POSTAHSIL. V1'de yalnız %51 dolu ve başlıkların hiçbiri artık yok."
  BankaKart_FID:
    genel: POS hesabı.
  TARIH:
    genel: Tahsilat tarihi.
  TUTAR:
    genel: Taksit tutarı.
  NETBORC:
    genel: Net tutar (yuvarlanmış).
  GUN:
    genel: "Hesaba geçme gün sayısı (POSPLAN'dan)."
  YATMATARIHI:
    genel: Bankaya yatma / hesaba geçme tarihi.
  TAKSITSAYISI:
    genel: Taksit sayısı.
  HESABAGECME:
    genel: Hesaba geçti bayrağı (V1 %45).
  BankaIslem_FID:
    genel: Hesaba geçince açılan banka kaydı (V1 %45).
  CariKart_FID:
    genel: Cari.
  CARIKODU:
    genel: Cari kodu.
  CARIADI:
    genel: Cari adı (maskeli).
  BANKAHESAPADI:
    genel: POS hesap adı (maskeli).
  ISLEMKODU:
    genel: "'BN_PosTahsil'."
  PARABIRIMI:
    genel: Döviz.
sorular:
  - "V1'de POSTAHSIL başlıklarının tamamı (14.412) silinmiş ama 132.920 taksit satırı duruyor. Toplu silme hangi işlemle yapıldı (dönem sonu temizlik mi)? Satırlar raporlarda hâlâ kullanılıyor mu?"
kaynaklar:
  - TGR_POSTAHSIL_After_Delete, TGR_POSTAHSILDT_After_Delete
  - "katalog: V1 POSTAHSIL 0, POSTAHSIL_DEL 14.412, POSTAHSILDT 132.920, POSTAHSILDT_DEL 1.189"
---

## Bilinen sorun: yetim satırlar

`TGR_POSTAHSIL_After_Delete` başlık ID'sini `SELECT @id = PosTahsil_ID FROM deleted` ile **tek değişkene** alıp `DELETE POSTAHSILDT WHERE PosTahsil_FID = @id` yapar. Çok satırlı silmede yalnız bir başlığın satırları silinir; cari bakiye ve taksit geri alma da yalnız o başlık için yapılır.

V1'deki iz bununla tutarlı: 14.412 başlık arşivlenmiş (POSTAHSIL_DEL), satır arşivi yalnız 1.189, kalan 132.920 satır yetim. Aynı toplu silmede **cari bakiyelerin de geri alınmamış olma ihtimali** yüksek; cari bakiyeleri bu müşteride hareketlerden yeniden hesaplanarak doğrulanmalı.
