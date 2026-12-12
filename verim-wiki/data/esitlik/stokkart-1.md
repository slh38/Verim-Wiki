# Eşitlik testi: stokkart-1

- Zaman: 2026-12-12 23:07
- Sonuç: **ERP = API (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 3

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| `Verim_1.STOKKART` | ✅ | +1 -0 ~0 | |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 | |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 | bilinçli fark |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- `Verim_1.TABLODEGKISI` 2417 `EKLEMESAATI`: her zaman
- `Verim_1.rpr_DELETEDRECORDS` eklenen satır 1496 yalnız ERP tarafında: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
