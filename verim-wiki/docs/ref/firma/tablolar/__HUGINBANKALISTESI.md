# __HUGINBANKALISTESI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Hugin yazarkasa POS'unun banka kodu listesi (48 banka) ve Verim BANKAKART eşleşmesi (__GeraPOSHuginBankaEsitle doldurur).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Bank_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – | **100.0** |
| 2 | `BankaKodu` | varchar(5) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – | **100.0** |
| 3 | `BankaAdi` | varchar(150) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – | **100.0** |
| 4 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | · | · | · | · |  |  |  |  |  | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__HUGINBANKALISTESI"] -->|BankaKart_FID| n1["BANKAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__GeraPOSHuginBankaEsitle](../prosedurler/__GeraPOSHuginBankaEsitle.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___HuginBankaListesi | CLUSTERED | ✓ | ✓ | Bank_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Bank_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 48 | min `1` · max `48` |
    | Rest·Altın | 100.0% | 48 | min `1` · max `48` |
    | Sip·V1 | 100.0% | 48 | min `1` · max `48` |
    | Rest·V2 | 100.0% | 48 | min `1` · max `48` |
    | Ürt·Brango | 100.0% | 48 | min `1` · max `48` |

??? abstract "BankaKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 48 | `0099` (1); `0098` (1); `0096` (1); `0092` (1); `0091` (1); `0088` (1); `0087` (1); `0071` (1) |
    | Rest·Altın | 100.0% | 48 | `0099` (1); `0098` (1); `0096` (1); `0092` (1); `0091` (1); `0088` (1); `0087` (1); `0071` (1) |
    | Sip·V1 | 100.0% | 48 | `0099` (1); `0098` (1); `0096` (1); `0092` (1); `0091` (1); `0088` (1); `0087` (1); `0071` (1) |
    | Rest·V2 | 100.0% | 48 | `0099` (1); `0098` (1); `0096` (1); `0092` (1); `0091` (1); `0088` (1); `0087` (1); `0071` (1) |
    | Ürt·Brango | 100.0% | 48 | `0099` (1); `0098` (1); `0096` (1); `0092` (1); `0091` (1); `0088` (1); `0087` (1); `0071` (1) |

??? abstract "BankaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 48 | `ING BANK A.?.` (1); `JP MORGAN CHASE BANK NA MERK COL.OH` (1); `TURKISHBANK` (1); `CITIBANK A.?.` (1); `ARAP T?RK BANKASI A.?.` (1); `ABN AMRO BANK N.V.` (1); `BANCO DI ROMA` (1); `FORTIS BANK A.?.` (1) |
    | Rest·Altın | 100.0% | 48 | `ING BANK A.?.` (1); `JP MORGAN CHASE BANK NA MERK COL.OH` (1); `TURKISHBANK` (1); `CITIBANK A.?.` (1); `ARAP T?RK BANKASI A.?.` (1); `ABN AMRO BANK N.V.` (1); `BANCO DI ROMA` (1); `FORTIS BANK A.?.` (1) |
    | Sip·V1 | 100.0% | 48 | `ING BANK A.?.` (1); `JP MORGAN CHASE BANK NA MERK COL.OH` (1); `TURKISHBANK` (1); `CITIBANK A.?.` (1); `ARAP T?RK BANKASI A.?.` (1); `ABN AMRO BANK N.V.` (1); `BANCO DI ROMA` (1); `FORTIS BANK A.?.` (1) |
    | Rest·V2 | 100.0% | 48 | `ING BANK A.?.` (1); `JP MORGAN CHASE BANK NA MERK COL.OH` (1); `TURKISHBANK` (1); `CITIBANK A.?.` (1); `ARAP T?RK BANKASI A.?.` (1); `ABN AMRO BANK N.V.` (1); `BANCO DI ROMA` (1); `FORTIS BANK A.?.` (1) |
    | Ürt·Brango | 100.0% | 48 | `ING BANK A.?.` (1); `JP MORGAN CHASE BANK NA MERK COL.OH` (1); `TURKISHBANK` (1); `CITIBANK A.?.` (1); `ARAP T?RK BANKASI A.?.` (1); `ABN AMRO BANK N.V.` (1); `BANCO DI ROMA` (1); `FORTIS BANK A.?.` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 48 | 2026-01-01 09:08:50 |
| Rest·Altın | restoran | 48 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 48 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 48 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:26 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 48 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HUGINBANKALISTESI.md`</small>
