# __KOCTASSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Koçtaş pazar yeri bağlantı ayarları (API key açık metin). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Aktif` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `ApiKey` | varchar(250) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `CariMuhasebeKodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `KargoKoduGetir` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `HesapKoduBaslangic` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `MagazaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___KOCTASSECENEKLER | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-02-03 14:50:28 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:31:07 |
| Sip·V1 | siparis | 0 | 2026-02-03 09:30:38 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:12 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:11:02 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-02-05 09:05:06 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:10:16 |
| Ürt·Elitra | uretim | 0 | 2026-02-20 14:39:29 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KOCTASSECENEKLER.md`</small>
