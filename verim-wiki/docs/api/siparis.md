# Sipariş modülü (API + rapor)

> Durum: **ilk sürüm teslim**, 2026-11-19 (API + ekranlar + SQL karşılaştırması). Kaynak: tıpış tıpış `Verim_21`, Adım (e-ticaret), Elitra, Brango (üretim); iş akışı [Sipariş ve sevkiyat](../akislar/siparis.md). Yalnız `SELECT`.
>
> Yazma reçeteleri (ERP izinden, yazma API'si): [yazma-siparis](yazma-siparis.md); kanıt standardı: [yazma doğrulama](yazma-dogrulama.md).

## 1. Veri turu

| | tıpış tıpış | Adım | Elitra | Brango |
|---|---|---|---|---|
| Alınan sipariş | 57.486 | 17.322 | 1.796 (454 dövizli) | 1.091 (169 dövizli) |
| Verilen sipariş | – | – | 687 | – |
| Açık (başlık) | 17 Bekliyor | 2 | 271 (Onaylandı, Bekliyor…) | 610 (Bekliyor 324, Onaylandı 285) |
| İptal | 804 (%1,4) | 847 (%4,9) | 1 | 4 |
| Kanal (`OZELKOD`) | TRD 41 bin, HB 15 bin, TCMX, N11, PZRM, IDEFIX | TRD 15 bin, HB, N11, EPTT | – | – |
| Kargo (`URTGRUBU`) | Trendyol Express, hepsiJET, Aras | PTT, Sürat, Horoz | – | – |
| Siparişten faturaya | ort. 0,7 gün | 2,6 gün | 29 gün | 44 gün |
| Teslim tarihi (satır) | %0,5 dolu | %0 | %99 | %1 |

- **Tür** `ISLEMKODU`: `SP_AlinanSiparis`, `SP_VerilenSiparis`, `SP_AlinanTeklif`, `SP_VerilenTeklif`, `SP_Tedarik`.
- **Durum** yalnız `DURUMKODU` (başlıkta ve satırda; `DURUMU` metni senkron değil). Kapalı durumlar: `SP_Karsilandi`, `SP_Tamamlandi`, `SP_IptalEdildi`. Açık durumlar: `SP_Bekliyor`, `SP_OnayBekliyor`, `SP_Onaylandi`, `SP_Planlaniyor`, `SP_Uretiliyor`, `SP_Hazir`, `SP_Hazirlaniyor`.
- **Miktar**: `KALAN = MIKTARI − KARSILANAN` bütün kaynaklarda (birkaç istisna). Fazla teslimde `KALAN` eksi olabilir.
- **Tutar**: başlıkta `ARATOPLAM` (KDV hariç), `KDV`, `NETBORC` (alınanda genel toplam) = ARATOPLAM + KDV (4 kaynakta da %100). TL karşılığı `TLBORC` / `TLALACAK`.
- **Siparişten faturaya**: fatura/irsaliye satırı `FATURADT.SiparisDT_FID` ile sipariş satırına bağlanır.
- **Rezerv**: `STOKKART.REZERVMIKAR` trigger'la tutuluyor, ama açık sipariş toplamıyla birkaç kartta farklı (tıpış tıpış 9/22). Stok modülündeki "satılabilir" zaten doğrudan sipariş satırlarından hesaplanıyor.
- **Yetki**: tür bazında `{ISLEMKODU}Izleme` (`SP_AlinanSiparisIzleme`, `SP_VerilenSiparisIzleme`, `SP_AlinanTeklifIzleme`…).
- **Kişisel veri**: e-ticarette `ACIKLAMA2` alıcı adı / paket no taşıyor → dönmez. `ACIKLAMA` (pazar yeri sipariş no) ve `ACIKLAMA3` (kargo takip no) döner.

## 2. Raporlar

| # | Rapor | Uç |
|---|---|---|
| 1 | **Sipariş listesi**: tarih, no, tür, cari, kanal, kargo, durum, teslim, satır/miktar/karşılanan/kalan, ara toplam, KDV, genel toplam. Süzgeç: dönem, tür, durum (açık/kapalı/kod), kanal, kargo, cari, ara (sipariş no, pazar yeri no, kargo takip no) | `GET /rapor/siparis` |
| 2 | **Sipariş detayı**: başlık, satırlar (stok, varyant, miktar, karşılanan, kalan, durum, teslim, fiyat, tutar), bağlı faturalar | `GET /rapor/siparis/{id}` |
| 3 | **Sipariş özeti**: duruma göre adet/tutar; aylık sipariş, iptal ve faturalanan; kanala göre sipariş, iptal oranı ve ortalama faturalama süresi; kargo firmaları | `GET /rapor/siparis/ozet` |
| 4 | **Açık siparişler (bekleyenler)**: açık satırlar (stok, cari, sipariş/teslim tarihi, gecikme günü, kalan miktar ve tutar) ve stok bazında açık sipariş toplamı. Üretim ve satın alma planı için | `GET /rapor/siparis/acik` |

## 3. Kontrol planı

- Liste toplamları ↔ SQL (adet, ara toplam, KDV, genel toplam).
- Açık satır kalanları ↔ stok modülündeki "mevcut − satılabilir" farkı (aynı açık sipariş kuralı).
- Faturalanan sipariş ↔ `FATURADT.SiparisDT_FID` bağlantısı.

## 4. Teslim (2026-11-19)

**API** (`api/src/VerimApi/Moduller/Siparis/`): `GET /rapor/siparis`, `/rapor/siparis/{id}`, `/ozet`, `/acik`. Yetki tür bazında (`{ISLEMKODU}Izleme`).

**Ekranlar** (`api/web`): **Sipariş Raporları**, üç görünüm:

- **Sipariş listesi:** tür, durum (açık/kapalı/kod), kanal süzgeçleri; arama sipariş no, pazar yeri no, kargo takip no ya da cari ile; ilk fatura tarihi; toplamlar.
- **Özet:** sipariş/açık/iptal/faturalama süresi kartları, aylık sipariş ve iptal grafiği, kanal tablosu (iptal oranı, faturalama süresi), durum ve kargo dağılımı.
- **Açık siparişler:** stok bazında bekleyen miktar, mevcut ve eksik; açık satırlar teslim tarihine göre, gecikme günüyle.

Ayrıca **sipariş detayı** (kalemler, karşılanan/kalan, bağlı faturalar → fatura detayına geçiş) ve cari kartından o carinin siparişlerine bağlantı eklendi.

**SQL ile karşılaştırma** (yerel `Verim_21`):

| Kontrol | Sonuç |
|---|---|
| Liste toplamları (alınan, 2026) ↔ SQL | Birebir: 56.896 sipariş, ara 42.514.418,49, KDV 5.351.702,35, genel 47.866.120,85 TL |
| Durum süzgeçleri ↔ SQL | Açık 17, iptal 803, karşılandı 55.650: aynı |
| Açık siparişler ↔ stok modülü (mevcut − satılabilir), 13 stok | Fark yok |
| Karşılanan ↔ bağlı fatura satırı miktarı, 61.104 satır | Fark yok (1 satır faturalı ama karşılanan 0) |
| 100 karşılanmış sipariş: detayda bağlı fatura ve miktar | 100/100 tutarlı |
| Kanal adet ve iptalleri ↔ SQL | Birebir |
| Süre | Liste 0,4 sn, detay 0,04 sn, özet 0,4 sn, açık siparişler 0,14 sn |

Bu karşılaştırmada düzeltilenler:

1. **Zaman aşımı:** Özet 30 saniyede zaman aşımına düşüyordu (504, kayıt numaralı). Faturalama süresi her sipariş için `FATURADT`'de ayrı aranıyordu; `FATURADT.SiparisDT_FID` indekssiz. Bütün siparişler için tek toplu sorguya çevrildi → 0,4 sn. Liste de aynı yönteme geçti.
2. **Gereksiz alan:** Detayda okunan, anlamı belirsiz bir alan kaldırıldı.

**Teslim tarihi (proje sahibi, 2026-11-19):** e-ticarette `TESLIMTARIHI` gerçek teslim hedefi değil; entegrasyon siparişi otomatik olarak aynı günün akşamına (ör. 20:59) kapanış zamanı yazıyor. Açık siparişlerdeki "gecikme" e-ticarette **gününde kapanmayan sipariş** demektir. Üretim müşterilerinde (Elitra) satırdaki teslim tarihi gerçek termindir.
