# __GG_KARGO

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GittiGidiyor kargo listesi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `id` 🔑 identity | int |  |  | – |  | – |  | – | – | – | – | – | – | – |
| 2 | `StokKart_ID` | int | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 3 | `CompanyName` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 4 | `city` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 5 | `cityid` | int | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 6 | `Price` | float | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG_KARGO.md`</small>
