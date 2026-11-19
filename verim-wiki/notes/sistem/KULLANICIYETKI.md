---
ozet: "Kullanıcı × firma × yetki satırı (YETKISABLONU'ndaki her yetki için bir satır, Yetki bit). Yerel 78.767, test 28.246 satır. Yeni yetkiler şablondan eklenirken herkese VERİLMİŞ (Yetki = 1) olarak ekleniyor."
durum: taslak
kolonlar:
  KullaniciYetki_ID:
    genel: Birincil anahtar.
  YetkiSirasi:
    genel: "Yetkinin ağaçtaki yeri ('96.13.07'); YETKISABLONU anahtarı."
  YetkiKodu:
    genel: "Yetki adı ('Siparis Iptal', 'KurGirebilir', 'Kasa İşlem')."
  YetkiGrubu:
    genel: Üst grup sırası.
  Kullanici_FID:
    genel: KULLANICI.
  KullaniciGrubu_FID:
    genel: Kullanıcı grubu (boş; KULLANICIGRUBU kullanılmıyor).
  Firma_FID:
    genel: Firma (mali yıl); her yeni yıl firması için yetkiler yeniden çoğaltılır.
  Yetki:
    genel: "1 = izinli. Yerelde %89, testte %97 satırda 1."
kaynaklar:
  - "SP$YetkiGuncelle, __KullaniciYetkileriniDuzenle, __COKLAMISYETKITEMIZLE"
  - "profil: yerel 78.767, test 28.246"
---

## Yazanlar

| Prosedür | Ne yapar |
|---|---|
| `SP$YetkiGuncelle` 🟦 | Her kullanıcı × yetkisi olan firma için şablonda olup kullanıcıda olmayan yetkileri **`'True'`** ile ekler (üç iç içe imleç) |
| `__KullaniciYetkileriniDuzenle` 🟧 | Tek kullanıcı × firma için aynı işi yapar, yine `Yetki = 1` |
| `__COKLAMISYETKITEMIZLE` 🟧 | Aynı yetkinin çift kayıtlarını temizler |

## Bilinen sorunlar (düzeltme önerisi)

1. **Yeni yetki varsayılan olarak açık:** Program güncellemesiyle eklenen her yetki tüm kullanıcılara verilmiş olarak ekleniyor; kısıtlı kullanıcılar yeni ekranlara otomatik erişiyor.
2. `__COKLAMISYETKITEMIZLE` her grup için yalnız en büyük ID'li satırı siliyor. Üç kopyalı yetkide bir çift kalır; tekrar çalıştırmak gerekiyor.
3. Satır sayısı kullanıcı × firma(yıl) × ~730 yetki olarak büyüyor.
