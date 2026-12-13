**0 K, 2 Y, 2 O** — Ekteki kod ve trigger tanımları üzerinden statik denetim.

Satır numaraları `SiparisYazmaKomutlari.cs` dosyasına aittir.

| No | Satır | Bulgu |
|---|---|---|
| **Y1** | 325–333, 371–380 | Faturasız, `MIKTARI = 0` satır `Bagli` denetiminden geçebilir. `TGR_SiparisDT_After_Update`, `KALAN = 0` olduğunda iptali `SP_Karsilandi` ile ezer. API sonucu yeniden okumadan 200 döner. Bütün satırlar böyleyse tekrar iptal, düzenleme ve silme engeli de kaybolur. |
| **Y2** | 330–331 | SP11'deki `SPSEVKIYATPLANIDT INSERT … SELECT` eksik. Sevkiyat planı bağlı mevcut ERP siparişlerinde programın oluşturacağı kayıtlar API'de oluşmaz. |
| **O1** | 320–321 | Başlık ile satırlar arasındaki `UPDATE URETIM` eksik. Bağlı üretim emrinin cari adı veya sipariş numarası önceden farklıysa ERP eşitler, API eski değeri bırakır. |
| **O2** | 312–313, 358–366 | Teklif kontrolü `Kilitle` sonrasında. Sipariş değiştirme yetkisi olup teklif değiştirme yetkisi olmayan kullanıcı, teklif iptalinde kararlaştırılan 400 yerine 403 alır. |

**Döviz ve indirim:** 317–326'da `STOKDOVIZEDERI` doğrudan `MIKTARI × BIRIMFIYAT` ile yazılıyor, `DVZBIRIMFIYAT` kullanılmıyor. `INDIRIM`, `INDTL` ve ek vergi tutarları korunuyor. Dövizli ve indirimli ERP iptal izi olmadığından bunları kesin program farkı olarak saymadım.

**Diğer kontroller:** JOIN'li tek satır UPDATE, izlenen kolonlar, değiştirme yetkisi ve günlük çağrılarında hata saptamadım. Normal iptal sonrasında düzenleme ve silme 409, dönüştürme 400 verir. `BEKLENENSIPARIS = -10` çekirdek trigger davranışıdır.

`iptal-1` özellikle sıfır miktarlı, çok satırlı, üretim/sevkiyat bağlantılı, dövizli ve indirimli siparişleri kapsamıyor. Bu denetimde eşitlik koşusunu yeniden çalıştırmadım.