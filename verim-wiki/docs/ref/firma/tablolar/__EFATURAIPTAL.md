# __EFATURAIPTAL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İptal edilen e-faturaların/e-arşivlerin UUID listesi (V21'de 71).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UUID` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 71 | `A51EBB22-E3D6-42C9-A7D0-EF618DA6CE58` (1); `11AA06EB-3BF3-431D-A4EF-9FA3A97069B0` (1); `F66692C2-9FD8-4CF3-8009-E7F9112B3FF6` (1); `10dca7cc-3452-47a1-ad11-c2b9ff4c6f47` (1); `aa6f626c-9c8a-40e8-acea-f4341a90fb32` (1); `1618a61f-e830-4015-ac3c-99fdea214cc5` (1); `05fcaf5c-bf1d-45e8-904d-1d4a0bbaec57` (1); `453886f7-46d6-37ef-a33d-0600e4b65c5c` (1) |
    | eTic·Adım | 100.0% | 30 | `[7 hane]c-d2aa-43fa-a653-cce7e859b382` (1); `C99051C8-6C2D-4DF7-81DC-C951056C6A96` (1); `ab7614e2-cf23-4cea-9140-793364ec8c4e` (1); `57B55FF7-07BC-4C8B-B664-CA6A44C7B339` (1); `a5601dcf-b939-4e82-857a-aeaf2cd24e1f` (1); `d58c1180-59c2-477f-9076-4c[8 hane]ca` (1); `e4880c01-3efd-41da-9ae8-5472a705916a` (1); `5b9cd23f-1df0-4d81-be48-400141a8054b` (1) |
    | eTic·DBMob | 100.0% | 847 | `FCD5C8CE-AA70-4180-BB36-[11 hane]D` (1); `89E767DF-75B1-4BAC-9D24-2FD8E9971A4D` (1); `8B48139A-2104-4CD6-BC67-5A[9 hane]C` (1); `728C4784-B41F-4626-9F7C-CB72AB95244E` (1); `9E3A302C-55AE-455F-8358-2B70F3CF53EB` (1); `ec718e7b-1c7a-4f46-a01d-f2e433a84a61` (1); `005056AA-18B9-1EDE-AAF1-DC569721AACA` (1); `f6b492c3-c117-40da-a799-cc639e599316` (1) |
    | Ürt·Brango | 100.0% | 16 | `0B88635D-E929-42E4-B081-194B464219F1` (1); `E5446BED-0C5F-4C69-86A5-3CCE0B9212C2` (1); `20568E45-7FE1-4189-AC29-DEDABB9477E6` (1); `B205DB6E-A360-4424-AD41-56EC1FA1C31B` (1); `C43614A8-CC28-4997-9777-EB5C156DD3A3` (1); `BE58B23A-612C-4CFB-BEE5-F25E7739B93C` (1); `B533034B-7C96-470B-AD43-C1A35EE21F7C` (1); `E017CA1D-4DBD-442A-9951-E9B67D84AF51` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 71 | 2026-01-01 09:08:42 |
| Rest·Altın | restoran | 0 | 2023-01-16 11:49:39 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 30 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 847 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 16 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EFATURAIPTAL.md`</small>
