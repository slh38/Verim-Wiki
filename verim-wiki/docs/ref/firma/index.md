# Firma Veritabanı (Verim_N)

| Bölüm | Adet | 🟦 Verim çekirdek | 🟧 Yerel geliştirme (`__`) |
|---|---:|---:|---:|
| [Tablolar](tablolar/index.md) | 509 | 296 | 213 |
| [View'lar](viewler/index.md) | 136 | 97 | 39 |
| [Stored Procedure'ler](prosedurler/index.md) | 194 | 65 | 129 |
| [Trigger'lar](triggerlar/index.md) | 228 | 154 | 74 |
| [Fonksiyonlar](fonksiyonlar/index.md) | 106 | 86 | 20 |
| [Modüller](moduller/index.md) | | | |

Köken ayrımı ve çekirdek tablolara kancalanan `__` nesneleri: **[Köken haritası](koken.md)**

## Kaynak veritabanları

| Kısa ad | Sunucu | DB | Sektör | Müşteri | SQL sürümü | Çıkarım |
|---|---|---|---|---|---|---|
| eTic·V21 | local | Verim_21 | eticaret | TıpışTıpış — e-ticaret + GeraPOS hızlı satış | 17.0.1000.7 (170) | 2026-11-18 18:09:14 |
| Rest·Altın | local | Verim_1-altın | restoran | Altıntabak restoran | 17.0.1000.7 (120) | 2026-11-16 14:25:03 |
| Sip·V1 | test | Verim_1 | siparis | SÜSLER TEST — çok kullanıcılı, sipariş/sevkiyat | 12.0.6024.0 (120) | 2026-11-16 14:25:05 |
| Rest·V2 | test | Verim_2 | restoran | Test Firma 2 — restoran | 12.0.6024.0 (120) | 2026-11-16 14:25:11 |
| Mezb·V3 | test | Verim_3 | mezbaha | MEZBAHA test | 12.0.6024.0 (120) | 2026-11-16 14:25:16 |
| Topt·V8 | test | Verim_8 | toptan | TURKA — üretim/toptan, e-belge | 12.0.6024.0 (120) | 2026-11-16 14:25:21 |
| eTic·Adım | local | adim_Verim_2 | eticaret | adım reklam — e-ticaret (2026, Firma 2; Kasım 2026 yedeği) | 17.0.1000.7 (120) | 2026-11-17 17:56:12 |
| eTic·DBMob | local | dbmobilya_Verim_4 | eticaret | db mobilya — mobilya satış + e-ticaret senkronu (2026, Firma 4) | 17.0.1000.7 (120) | 2026-11-17 17:56:18 |
| Ürt·Elitra | local | elitra_Verim_25 | uretim | elitra mobilya üretim (2026, Firma 25; __URETIM yoğun) | 17.0.1000.7 (120) | 2026-11-17 17:56:24 |
| Ürt·Zelmira | local | zelmira_Verim_9 | uretim | zelmira mobilya üretim (2026, Firma 9; __ nesnesi yok, saf çekirdek) | 17.0.1000.7 (120) | 2026-11-17 17:56:30 |
| Ürt·Brango | local | brango_Verim_34 | uretim | brango çelik kapı (2026, Firma 34) | 17.0.1000.7 (140) | 2026-11-17 17:56:34 |

- [Sektöre göre farklı kullanılan kolonlar](sektor-kolonlari.md)
- [Veritabanları arası sürüm farkları](surum-farklari.md)
