**Sonuç: 0 K, 1 Y, 4 O.** Paylaşılan kod, SQL tanımları ve `stokfis-1` üzerinden statik denetim yapıldı.

### Y — Yüksek

- **Y1 — Birim maliyeti ana birim fiyatından sapıyor.** `StokFisKomutlari.cs:37–41,135,139`. `3 Adet × 1,005 TL` girişinde `TOPLAM=3,02`, `ANABIRIMFIYAT=1,005`, `BIRIMMALIYET=1,006666` oluyor. Yuvarlanmış toplamdan maliyet hesaplanması, reçetedeki eşitliği bozuyor ve trigger üzerinden `ALISFIYATI`'na yansıyabiliyor. Kesirli fiyatla ERP izi alınmalı.

### O — Orta

- **O1 — Seri numarasında Web öneki.** `BelgeSerisi.cs:26–39`. `SP$GetLastSeriNo`, Web içeren önekte işlem kodu ayrımını kaldırıyor. API her durumda işlem koduyla süzüyor ve `web%` kayıtlarını dışlıyor. Web serisi kullanan firmada numaralandırma farklılaşır.
- **O2 — Ana miktar taşması.** `StokFisKomutlari.cs:57–60,78–81,105`. Altı ondalık denetleniyor ancak büyüklük denetlenmiyor. Fiyatsız `2.000.000 × 1.000.000` çarpanlı satır doğrulamadan geçer, trigger'ın `decimal(18,6)` alanına sığmaz.
- **O3 — Eksik şema bağımlılığı.** `StokFisKomutlari.cs:26–30`. Reçete §6'daki 🟧 `__REZERVSTOK` → `SIPARISDT` zincirinin güncellediği `ALTSTOKSIPARIS` listede yok. Çekirdek trigger'ın maliyet okuduğu `View_STOKHAREKETLERI_KISA` da bildirilmemiş.
- **O4 — Açıkça girilen sıfır fiyat yetkisiz kabul ediliyor.** `StokFisKomutlari.cs:63–65`. `birimFiyat: 0` gönderildiğinde fiyat yetkisi aranmıyor. Belirtilen «fiyat girilirse yetki» kuralıyla farklı. Alanın gönderilmesi esas alınacaksa `HasValue` kullanılmalı.

### Vakanın kapsamadığı yollar

Fiyatsız giriş (`ANABIRIMFIYAT=NULL` kararı §12 ile uyumlu), KUTU çıkışı, kesirli fiyat ve KDV yuvarlaması, yalnız fiyat yetkisi eksik kullanıcı, çıkış yetkisi reddi, eşzamanlı seri üretimi, aynı kartın farklı fiyatlarla tekrarı ve pazar yeri zinciri.

**Diğer kontroller:** Başlık yönleri, satır kolonları, depo kontrolü ve kartların artan kimlikle kilitlenmesinde somut hata görmedim. `CONTEXT_INFO` sıfırlamasını ortak transaction kodu verilmediğinden doğrulayamadım. Yerel dosya erişimi engellendi, GitHub erişimi de 404 döndürdü.