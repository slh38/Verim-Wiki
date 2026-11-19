# 04 — Genel kontrol: SQL inceleme yapısı (API öncesi)

> Tarih: 2026-11-18. Amaç: API'ye geçmeden önce belgelemede eksik ya da atlanan yer var mı, repo GitHub'a gönderilmeye hazır mı.

## Kapsam

| Kontrol | Sonuç |
|---|---|
| Notu olan nesne | Firma 1173/1173, VerimSQL 112/112 ([Durum](../ref/durum.md)) |
| Not dosyası doğrulaması (`check_notes.py`) | 0 hata |
| Ayrıntılı not dosyası | 139 (küçük nesneler 20 toplu dosyada) |
| Kaynağı (`kaynaklar:`) yazılmış ayrıntılı not | 61/139 — diğerleri SQL tanımına dayanıyor ama kaynak satırı yok |
| Durum | Hepsi `taslak`; `onaylandi` yalnız proje sahibince verilir |
| Açık soru | 36 (10'u iki yedek karşılaştırması bekliyor) |
| İş akışı sayfası | 16 akış sayfası, her modülün sayfası var |
| Site derlemesi | Uyarısız |

## Kaynakların güncelliği

| Kaynak | Durum |
|---|---|
| tıpış tıpış `Verim_21` (2026) | **18 Kasım 2026** — şema ve profil yeniden çıkarıldı; şemada değişiklik yok, yalnız veri |
| tıpış tıpış `VerimSQL` | ⚠️ **Nisan 2026** yedeği. Kullanıcı ve yetkiler eski olabilir; [giriş/yetki tasarımı](../api/yetki.md) için güncel yedek gerekli |
| tıpış tıpış `Verim_20` (2025) | Yerelde `tipis_Verim_20` olarak açık; wiki kaynağı değil (karar: önce yalnız 2026) |
| Altın, adım, brango, elitra, zelmira, db mobilya | 12–17 Kasım yedekleri |
| Test sunucusu (V1, V2, V3, V8) | İlk çıkarım; bu PC'de parola tanımlı olmadığı için yenilenemiyor |

## 12 → 18 Kasım karşılaştırmasının kapattığı sorular

- `STOKKART.OZELKOD3` biçimi: `'R;G;B'` (bütün kaynaklarda `'255;255;255'`).
- `STOKKART.FIYATA`–`FIYATH` kullanımda (6 günde 1.500–2.800 kartta değişti); hangi fiyat listesine karşılık geldiği açık.
- `CARIKART.CiltNo` 6 günde hiç değişmedi; soru açık kalıyor.

## Stok modülü için önceden bilinmesi gerekenler

- `FIYAT` satırları silinip yeniden yazılıyor (6 günde 2.841 silme, 107 ekleme). Fiyat ID'si kalıcı değil; API eşlemesi stok + fiyat türüyle yapılmalı.
- `STOKKART` miktar kolonları (`MEVCUT`, `GIREN`, `CIKAN`…) trigger'larla güncelleniyor; 6 günde 859 kartta `MEVCUT` değişti. Rapor bu kolonlardan hızlı okunabilir, ama depo bazlı miktar için hareket tablolarına bakmak gerekir (stok modülü planında doğrulanacak).
- 3.439 kart toplu olarak 'Aktif' → 'Pasif' çekildi; listelerde `DurumKodu` süzgeci zorunlu.

## GitHub'a göndermeye hazırlık

| Kontrol | Sonuç |
|---|---|
| Çalışma ağacında parola/anahtar | Yok (`sources.json` parolayı ortam değişkeninden okuyor) |
| Çalışma ağacında TC no / e-posta | Yok |
| IP adresleri | Yalnız yerel ağ adresleri (192.168.1.x) |
| `_ref/` (GeraPOSWeb, canlı parolalar) | `.gitignore`'da, repoda yok |
| Boyut | 1.582 dosya, `.git` 54 MB; en büyük dosya 9 MB (GitHub sınırı 100 MB) |
| **Git geçmişi** | ⚠️ Eski commit'lerde maskesiz pazar yeri API anahtarı, entegrasyon kullanıcıları, SMTP değeri ve kişi adları var. **Geçmiş olduğu gibi gönderilmemeli.** |

**Öneri:** GitHub'a geçmişsiz, tek commit'lik temiz bir dal gönderilir (bugünkü temiz hâl). Eski geçmiş yalnız bu bilgisayarda kalır. Depo **private** açılmalı.

## Eksikler / yapılacaklar

1. Güncel tıpış tıpış `VerimSQL` yedeği (yetki tasarımı için).
2. Stok modülü öncesi: ilk yedeklerdeki stok tablolarının yeniden kontrolü (sıradaki adım).
3. Kaynağı yazılmamış 78 ayrıntılı notun kaynak satırı (öncelik: stok modülündeki notlar).
4. Notların proje sahibince gözden geçirilmesi: API'de kullanılacak her tablo için en az `incelendi`.
