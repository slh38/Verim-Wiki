# Verim ERP Veritabanı Wiki

Bu wiki, **Verim ERP** veritabanlarının en ince ayrıntısına kadar belgelendiği yerdir. Hem insanlar hem de yapay zeka ajanları için yazılmıştır. Rapor API'si, entegrasyon API'si, POS (Pavo/GeraPOS), pazar yeri ve e-Fatura entegrasyonlarının temeli bu bilgi olacak.

## Hızlı erişim

| Ne arıyorsunuz? | Nereye bakmalı |
|---|---|
| Bir tablonun kolonları, ilişkileri, hangi SP'nin yazdığı | [Firma DB → Tablolar](ref/firma/tablolar/index.md) |
| Bir SP'nin ne yaptığı, parametreleri, yazdığı tablolar | [Stored Procedure'ler](ref/firma/prosedurler/index.md) |
| Bir view'ın amacı | [View'lar](ref/firma/viewler/index.md) |
| Fatura, sipariş, mezbaha gibi iş alanları | [Modüller](ref/firma/moduller/index.md) |
| OZELKOD3 / ACIKLAMA gibi kolonların sektöre göre anlamı | [Sektöre göre kolonlar](ref/firma/sektor-kolonlari.md) |
| Müşteri veritabanları arasındaki sürüm farkları | [Sürüm farkları](ref/firma/surum-farklari.md) |
| Kullanıcı, firma, yetki tabloları | [VerimSQL](ref/sistem/index.md) |
| Uçtan uca iş akışları | [İş Akışları](akislar/index.md) |
| Ne kadarı belgelendi, ne değişti | [Durum](ref/durum.md) |

Arama kutusu (sağ üst) tüm tablo, kolon, SP ve açıklamalarda arar.

## İki katman

1. **Otomatik katman** (`docs/ref/`): Kolonlar, tipler, doluluk oranları, değer örnekleri, ilişkiler, okuma/yazma bağımlılıkları ve SQL tanımları. Scriptlerle veritabanlarından üretilir; **elle düzenlenmez**.
2. **Bilgi katmanı** (`notes/`): Nesnenin ne işe yaradığı, kolonların sektöre göre anlamı, iş kuralları ve yan etkiler. İnsan ya da yapay zeka tarafından yazılır ve otomatik sayfalara birleştirilir.

Belge durumu simgeleri: ⬜ açıklama yok · ✏️ taslak · 🔍 incelendi · ✅ onaylandı
