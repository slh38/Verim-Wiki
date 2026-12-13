# Eşitlik testi: stokkart-1

- Zaman: 2026-12-12 23:54
- Sonuç: **EKSİK KANIT**
- Bilinçli/doğal farklar: 3

## Eksik kanıt

- vaka dosyası ya da API istek kaydı yok: günlük, tekrar ve adım kontrolü yapılmadı

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| `Verim_1.STOKKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- `Verim_1.TABLODEGKISI` 2417 `EKLEMESAATI`: her zaman
- `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
