**1 K, 3 Y, 2 O bulgu.** En önemli sorun, siparişin depo yetkisinin denetlenmemesi. Ayrıca yuvarlanmış `KALAN` üzerinden yapılan kontrol, bazı birim dönüşümlerinde hatalı sonuç veriyor.

Satır numaraları ekteki kod üzerinden sayıldı. **F** = `FaturaYazmaKomutlari.cs`, **S** = `SiparisYazmaKomutlari.cs`.

| No | Kod satırı | Bulgu |
|---|---|---|
| **K1** | F:102, 313–343; S:401–403 | **Depo yetkisi aşılabiliyor.** Yalnız faturanın deposu denetleniyor. Kullanıcı, yetkisiz olduğu depodaki siparişi kendi yetkili deposundan faturalandırarak kapatabilir. Sipariş başlığı ve bağlı satırların depo yetkisi de denetlenmeli, aksi durumda 403. |
| **Y1** | F:344–346; `SP$SiparisDurumuAyarla…` | **Yuvarlama hatalı ret ve fazla karşılamaya neden oluyor.** 1 KUTU = 3 Adet, sipariş 1 KUTU. İlk fatura 2 Adet ise `KARSILANAN=0,666667`, kalan ana miktar `0,999999` olur. Son 1 Adet yanlışlıkla 409 alır. İlk fatura 1 Adet ise bu kez `2,000001` Adet kabul edilir. |
| **Y2** | F:325–346, 298–299; SP9 | **ERP ile eşzamanlı fazla faturalandırma mümkün.** ERP `FATURADT` kaydını tamamlayıp ayrı oturumdaki SP'yi henüz çağırmamışken API eski `KALAN` değerini okuyabilir. API sipariş kilidi bu aralığı kapatmaz. |
| **Y3** | F:325–343; `TGR_SiparisDT_After_Update` | **Kapalı veya onay bekleyen satır faturalandırılabiliyor.** `SP_Tamamlandi` ve `SP_OnayBekliyor` durumlarında pozitif `KALAN` varsa kontrol geçiyor. Trigger bu satırları rezerv/beklenen toplamlarından dışlıyor. Tam karşılamada durum da `SP_Karsilandi` ile ezilebilir. |
| **O1** | F:135, 187, 325–337, 389; S:367–369, 393–395 | **Dövizli sipariş bağı denetlenmiyor.** Cari ve stok kartı TL olsa bile dövizli sipariş TL faturaya bağlanabiliyor. Siparişin para birimi ve kur alanları okunmuyor. Dövizli faturalandırma izlenene kadar 400 önerilir. |
| **O2** | F:220–228, 249–251; `SP$SiparisDurumuAyarla…` | **Ek miktarlar ve tedarik bağı aktarılmıyor.** `Miktar2/3` daima 0, `SiparisDT_FID2` yazılmıyor. Bu alanları kullanan siparişlerde ana miktar kapanırken ek miktarlar açık kalabilir ve bağlı tedarik karşılaması eksik hesaplanabilir. |

**Y1 ve Y2 için ortak düzeltme:** Kilit altında SP'nin topladığı mevcut `FATURADT` ana miktarlarını doğrudan kullanmak.

```text
İzin verilen ana miktar =
    (MIKTARI − COALESCE(DevirKarsilanan, 0)) × REFCARP
    − Σ(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0))
```

### Diğer denetim sonuçları

| Konu | Sonuç |
|---|---|
| Bağ ve miktar | Yön, teklif, cari, stok, iptal, pozitif çarpan ve aynı satırın toplamı doğru. `KALAN` devri zaten içeriyor. Kesirli çarpanın kendisi sorun oluşturmuyor. |
| Kilit sırası | F:133, 382–387, 322–337; S:361–396 uyumlu. API'nin iptal/düzenleme/silme uçlarıyla doğrudan ters kilit sırası saptamadım. |
| KDV dahil sipariş | F:120, 411. Fatura kendi KDV seçeneğini ve istek fiyatını kullanıyor. Miktar hesabı doğru. Sipariş fiyatının otomatik aktarımı yok. ERP karşılığı izlenmemiş. |
| Fatura silme/düzenleme | Mevcut POST için ek hata yok. Faturalı sipariş işlemleri S:390–391, 407 ile engelleniyor. Fatura silme açıldığında SP7'deki geri açılma ve çekirdekteki global `DELETE IRSALIYE` ayrıca doğrulanmalı. |
| `''` / `0` başlatma | F:176, 196–197, 246–251. Başlık fatura düzeyinde, detay satır düzeyinde uygulanmış. Mevcut izlerle uyumlu. Karma faturada ERP davranışı kanıtlanmamış. |

### Vakaya eklenecek öncelikli yollar

| Öncelik | Senaryo |
|---|---|
| K | Yetkili fatura deposu + yetkisiz sipariş deposu → 403. |
| Y | 1 KUTU = 3 Adet, önce 2 sonra 1 Adet ile kapanış. |
| Y | Aynı siparişe eşzamanlı iki fatura ve fatura ile eşzamanlı iptal/düzenleme/silme. |
| Y | İptal edilmiş satır, dönüştürülmemiş teklif, `SP_Tamamlandi`, `SP_OnayBekliyor`. |
| O | Devirli sipariş, aynı satıra iki geçerli fatura satırı, birden fazla sipariş başlığı, karma fatura, KDV dahil ve dövizli sipariş. |

Denetim statik olarak yapıldı. `siparisfatura-1` raporundaki eşitlik sonucunu esas aldım. Canlı SQL veya eşzamanlı işlem testi çalıştırmadım.