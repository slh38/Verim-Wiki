# __EFATURAESLESTIR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Gelen e-faturadaki ürün adı ↔ Verim stok kartı eşleştirme hafızası (bir kez eşleştirilen ad bir sonraki aktarımda otomatik eşlenir). V21'de 438.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |
| 2 | `STOKADI` | nvarchar(100) | ✓ |  | **100.0** | **100.0** |  |  |  |  | **100.0** | **99.8** |  | – | **100.0** |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__EFATURAESLESTIR"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___EFATURAESLESTİR | CLUSTERED | ✓ | ✓ | ID |  |
| PK___EFATURAESLEST0R | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 438 | min `1` · max `439` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 833 | min `1` · max `839` |
    | eTic·DBMob | 100.0% | 436 | min `1` · max `437` |
    | Ürt·Brango | 100.0% | 2836 | min `1` · max `5852` |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 435 | `BERGAMA 4 KAPILI DOLAP BEYAZ` (2); `[8 hane] - SMA OPTIPRO PROBIYOTİK-1 12x400g YENİ` (2); `DE-10 DOĞAL ELYAZA BEŞİK KREM FRANSIZ DANTELLİ  SET İLE` (2); `Soğuk Buhar Üfleyici - ULS[13 hane] RAM MOBİLYA ÇOCUK GE…` (2); `LÜKS OYUNCAKLI HOPPALA (Turkuaz)` (2); `WMA500 Dijital Bebek Telsizi G.DIŞI ONARIM BEDELİ - ULT20250…` (1); `600.02.001 - Teknik Servis Bedeli` (1); `UNO KART OYUNLARI (STANDLI)` (1) |
    | Rest·Altın | 100.0% | 2 | `Alıcı Ödemeli Hizmet Geliri-BTK''ya Tabi` (1); `Posta Hizmet Geliri` (1) |
    | eTic·Adım | 100.0% | 813 | `ORACAL 3640 P.BEYAZ BASKI FOLYOSU 105X50 - 2 RULO` (5); `UNİFOL 3982 PARLAK ŞEFFAF BASKI FOLYOSU 105X50 - 1 RULO` (5); `ORACAL 641 49P KRAL MAVİ KESİM FOLYOSU 126X50 - 1 RULO` (3); `UNİFOL 3982 PARLAK ŞEFFAF BASKI FOLYOSU 126X50 - 1 RULO` (3); `1 1/2 SU HORTUMU` (2); `HRD İP M8 - BAYRAK IPI ISKOTA HALAT M8` (2); `SÜNGER 59*56*9 CM.` (2); `M 10 ÇELİK SOMUN BEYAZ` (2) |
    | eTic·DBMob | 99.8% | 419 | `EB-P4520XUEGWW - Samsung EB-P4520X 20.000 mAh Powerbank- Bey…` (7); `[15 hane];CKS075XBLA;SAMSUNG GALAXY A07 LTE 4/128GB Sİ…` (3); `Xiaomi Redmi Note 14 8/256 GB Midnight Black` (3); `[15 hane];CKS075XPUR;SAMSUNG GALAXY A07 LTE 4/128GB MO…` (2); `[15 hane];CKS075XGRN;SAMSUNG GALAXY A07 LTE 4/128GB YE…` (2); `Xiaomi Redmi Note 14 Pro 8/256 GB Ocean Blue` (2); `SAMSUNG GALAXY A16 8GB 256GB SIYAH (A165F)` (2); `[12 hane] - XIAOMI REDMI NOTE 13 PRO 12/512 GB FOREST GRE…` (2) |
    | Ürt·Brango | 100.0% | 2824 | `153.01.303 - MONOBLOK ÇELİK KAPI KİLİDİ (SET)` (3); `[24 hane] - LACCO PERMANENT MARKÖR-YUV. UÇ KE…` (2); `GALVANİZ KAPLAMA` (2); `BEST SIVI GRES TECHNİCAL LU 1000 - BEST SIVI GRES TECHNİCAL …` (2); `U-152 PLASTİK ÇEMBER MAKİNASI (BÜYÜK) - U-152 PLASTİK ÇEMBER…` (2); `R.B.0001 - REGÜLATÖR BONESİ` (2); `MHTRAYNE2536 - LAYNER PUL 25X36` (2); `ŞALTER` (2) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 396 | min `82` · max `290514` |
    | Rest·Altın | 100.0% | 2 | min `4` · max `5` |
    | eTic·Adım | 100.0% | 221 | min `4` · max `1337` |
    | eTic·DBMob | 100.0% | 405 | min `4` · max `8648` |
    | Ürt·Brango | 100.0% | 2822 | min `1` · max `15867` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 438 | 2026-01-01 09:08:42 |
| Rest·Altın | restoran | 2 | 2023-01-16 11:49:19 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 833 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 436 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 2.836 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EFATURAESLESTIR.md`</small>
