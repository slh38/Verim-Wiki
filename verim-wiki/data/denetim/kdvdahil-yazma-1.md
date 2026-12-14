**0 K · 1 Y · 2 O** — F10 ve SP14 örnekleri bağımsız hesapla doğrulandı. Kesirli tutarlarda iki hesap farkı ve bir test açığı bulundu.

| No | Kod satırı | Bulgu |
|---|---|---|
| **Y1** | `FaturaYazmaKomutlari.cs:153–158,167–183` | Satışta `Borc` da alışın yuvarlanmamış hesabından yazılıyor. İki satır 120,06 TL dahil, %20 KDV, %10 indirimde `NETBORC` ve kasa tahsilatı **216,12**, `Borc` **216,11** oluyor. Hariç 100,05 TL ile de aynı fark oluşuyor. F9’daki borç eşitliği bozuluyor. Kesirli satışta ERP izi gerekli. |
| **O1** | `FaturaYazmaKomutlari.cs:58,153–156,183` | `INDIRIM` satır başına dört haneye yuvarlanmış indirimlerden, `Alacak` tam hassasiyetli zincirden hesaplanıyor. 200 satır × 1,01 TL, KDV %0, İND %10+%5 örneğinde `INDIRIM` **29,28**, toplam üzerinden hesap **29,29**. Her iki KDV yolunda geçerli. ERP’nin bu hassasiyetteki davranışı doğrulanmalı. |
| **O2** | `SiparisYazmaKomutlari.cs:213–217`, `kdvdahil.yaml:57–69` | Düzenleme ret testi iki satırlı siparişin yalnız ilk satırını gönderiyor. KDV dahil koruması kaldırılsa bile eksik satır kontrolünden 400 alarak geçer. İki satır da gönderilmeli. |

**Uyumlu bulunanlar:** KDV %0, F10 zincirleme indirim ve `ALTIND`, dört haneli çift sayıya yuvarlama, satış maliyeti ve kârın `SATIRTUTARI` üzerinden hesabı, `SEVIYE` ve `TOPLAMMALIYET`. Dönüştürme KDV durumunu koruyor, iptal tutarları sıfırlıyor, silme yeniden hesaplamıyor.

**Kapsam dışı kalanlar:** Firma varsayılanı dahilken alanın atlanması ve açıkça `false` gönderilmesi, dahil nakit satış, dahil teklif ve dönüşümü, iptal/silme, yarım kuruşlu matrah ve çok satırlı KDV yuvarlaması. Örneğin iki ayrı 99,99 TL dahil, %20 KDV satırında fatura neti 200,00 TL, sipariş neti 199,99 TL çıkıyor. ERP karşılığı izlenmediği için bunu hata olarak sınıflandırmadım.

Denetim verilen kod ve reçeteler üzerinden yapıldı. Yerel dosya erişimi engellendiğinden `faturayuvarlama` raporunu ayrıca inceleyemedim.