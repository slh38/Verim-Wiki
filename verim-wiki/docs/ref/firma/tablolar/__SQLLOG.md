# __SQLLOG

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Yerel prosedürlerin adım adım metin günlüğü (sorgu adı, mesaj, zaman). Neredeyse tamamı __FaturaIslemleri'nden: her POS satışı birkaç satır yazıyor. Altın'da 7.584.648 satır (2023-02 → 2026-11, günde yaklaşık 5.500), V21'de 263.153.

## Açıklama

## Not

İşlem takibi için yararlı ama temizlenmiyor. Altın'da tablo, satış tablolarından çok daha büyük. Günlükler aynı transaction içinde yazıldığı için hata olunca geri alınıyor; yani yalnız başarılı işlemlerin izi kalıyor, hatalar `__SQLHATALARI`'nda. Web prosedürlerinin yazdığı XML, müşteri bilgisi de içerebilir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  | Birincil anahtar. |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `SorguAdi` | nvarchar(75) | ✓ | Yazan prosedür (__FaturaIslemleri; Altın'da ayrıca __FaturaWebType / __FaturaDetayWebType 45'er, V21'de __HizliUretim 195). |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Loglar` | nvarchar(max) | ✓ | Mesaj ('Vardiya bilgisi alindi. Vardiya ID: …', 'Irsaliye guncellendi. Irsaliye ID: …', 'Havale kaydedildi…'); web prosedürlerinde gelen tablo parametrelerinin XML'i. |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `TarihSaat` | datetime | ✓ | Kayıt zamanı (varsayılan değerle dolar). |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SQLLOG | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 269.644 | 2026-01-01 09:09:02 |
| Rest·Altın | restoran | 7.584.648 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 128 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 48 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 154 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 534 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SQLLOG.md`</small>
