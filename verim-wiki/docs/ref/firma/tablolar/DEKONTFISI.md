# DEKONTFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Toplu dekont/virman fişi başlığı (toplam borç = toplam alacak). V1'de 272 fiş ('FİŞ…' seri; maaş/prim dağıtımı açıklamaları), V21'de 1 fiş (1 Ocak toplu virman, 6,34 milyon).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DekontFisi_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `ISLEMTIPI` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 3 | `SERINO` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `TARIH` | datetime | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `BELGENO` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 6 | `OZELKOD` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 7 | `BORC` | decimal(18,6) | ✓ |  | **100.0** |  | **98.2** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `ALACAK` | decimal(18,6) | ✓ |  | **100.0** |  | **97.8** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 10 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | 0.1 | · | 0.9 |
| 11 | `SATIRTUTARI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 12 | `SATIRACIKLAMASI` | varchar(100) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  | · |  | 12.9 |  | · | · | 0.2 | · | 2.3 | 0.6 | **99.1** |
| 14 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 15 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 16 | `SATICIADI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 17 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | 15.4 |  | · | · | · | · | · | · | · |
| 18 | `CARIDOVIZI` | varchar(5) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 19 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 20 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [DEKONTISL](../tablolar/DEKONTISL.md).`DekontFisi_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`DekontFisi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEKONTFISI"] -->|Plasiyer_FID| n1["PLASIYER"]
    n0["DEKONTFISI"] -->|OzelKod_FID| n2["OZELLIST"]
    n0["DEKONTFISI"] -->|Sube_FID| n3["SUBE"]
    n4["DEKONTISL"] -->|DekontFisi_FID| n0["DEKONTFISI"]
    n5["DEKONTISL_DEL"] -->|DekontFisi_FID| n0["DEKONTFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_DEKONTFISI_After_Delete](../triggerlar/TGR_DEKONTFISI_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEKONTFISI | CLUSTERED | ✓ | ✓ | DekontFisi_ID |  |
| primary key | NONCLUSTERED |  | ✓ | DekontFisi_ID |  |
| PK__VIRDEV__8A62CFB350FB042B | CLUSTERED | ✓ | ✓ | DekontFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DekontFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 272 | min `1` · max `295` |
    | Mezb·V3 | 100.0% | 6 | min `16` · max `21` |
    | Topt·V8 | 100.0% | 6 | min `2` · max `7` |
    | eTic·Adım | 100.0% | 1467 | min `1` · max `1500` |
    | eTic·DBMob | 100.0% | 16 | min `1` · max `16` |
    | Ürt·Elitra | 100.0% | 751 | min `1` · max `756` |
    | Ürt·Zelmira | 100.0% | 505 | min `1` · max `2506` |
    | Ürt·Brango | 100.0% | 115 | min `1` · max `118` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `00001` (1) |
    | Sip·V1 | 100.0% | 256 | `FİŞ00001` (3); `FİŞ00248` (2); `FİŞ00247` (2); `FİŞ00010` (2); `FİŞ00009` (2); `FİŞ00044` (2); `FİŞ00030` (2); `FİŞ00029` (2) |
    | Mezb·V3 | 100.0% | 1 | `00001` (6) |
    | Topt·V8 | 100.0% | 6 | `00007` (1); `00006` (1); `00005` (1); `00004` (1); `00003` (1); `00002` (1) |
    | eTic·Adım | 100.0% | 1467 | `FİS[7 hane]/01480` (1); `FİS[7 hane]/01479` (1); `FİS[7 hane]/01478` (1); `FİS[7 hane]/01477` (1); `FİS[7 hane]/01476` (1); `FİS[7 hane]/01475` (1); `FİS[7 hane]/01474` (1); `FİS[7 hane]/01473` (1) |
    | eTic·DBMob | 100.0% | 16 | `MFİS000000/00016` (1); `MFİS000000/00015` (1); `MFİS000000/00014` (1); `MFİS000000/00013` (1); `MFİS000000/00012` (1); `MFİS000000/00011` (1); `MFİS000000/00010` (1); `MFİS000000/00009` (1) |
    | Ürt·Elitra | 100.0% | 751 | `ELT-013-00/00715` (1); `ELT-013-00/00714` (1); `ELT-013-00/00713` (1); `ELT-013-00/00712` (1); `ELT-013-00/00711` (1); `ELT-013-00/00710` (1); `ELT-013-00/00709` (1); `ELT-013-00/00708` (1) |
    | Ürt·Zelmira | 100.0% | 505 | `00507` (1); `00506` (1); `00505` (1); `00504` (1); `00503` (1); `00502` (1); `00501` (1); `00500` (1) |
    | Ürt·Brango | 100.0% | 114 | `FİS[7 hane]/00004` (2); `FİS[7 hane]/00116` (1); `FİS[7 hane]/00115` (1); `FİS[7 hane]/00114` (1); `FİS[7 hane]/00113` (1); `FİS[7 hane]/00112` (1); `FİS[7 hane]/00111` (1); `FİS[7 hane]/00110` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `2026-01-01T00:00:00` · max `2026-01-01T00:00:00` |
    | Sip·V1 | 100.0% | 72 | min `2024-12-31T00:00:00` · max `2025-05-07T00:00:00` |
    | Mezb·V3 | 100.0% | 3 | min `2026-11-09T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 6 | min `2024-04-03T00:00:00` · max `2024-11-21T00:00:00` |
    | eTic·Adım | 100.0% | 225 | min `2026-01-10T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 6 | min `2026-03-11T00:00:00` · max `2026-10-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 254 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Zelmira | 100.0% | 227 | min `2026-01-02T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Brango | 100.0% | 65 | min `2026-01-01T00:00:00` · max `2026-11-05T00:00:00` |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `6343138.4573` (1) |
    | Sip·V1 | 98.2% | 238 | `500000` (11); `1500000` (6); `100000` (4); `1000000` (3); `21000` (2); `16000` (2); `50000` (2); `15000` (2) |
    | Mezb·V3 | 100.0% | 4 | `1500` (2); `2` (2); `10` (1); `11` (1) |
    | Topt·V8 | 100.0% | 6 | `1000` (1); `2000` (1); `10560` (1); `3847.98` (1); `2533.6` (1); `6966` (1) |
    | eTic·Adım | 100.0% | 731 | `20000` (60); `10000` (57); `50000` (56); `100000` (38); `30000` (37); `15000` (29); `40000` (28); `2000` (23) |
    | eTic·DBMob | 100.0% | 16 | `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1); `191421` (1); `372840.88` (1); `742972.62` (1); `768066.72` (1) |
    | Ürt·Elitra | 100.0% | 233 | `50000` (56); `40000` (45); `60000` (31); `30000` (29); `20000` (25); `70000` (23); `100000` (22); `65000` (18) |
    | Ürt·Zelmira | 100.0% | 148 | `30000` (21); `25000` (20); `15000` (17); `20000` (16); `10000` (14); `50000` (14); `45000` (13); `40000` (12) |
    | Ürt·Brango | 100.0% | 69 | `28815` (22); `15815` (8); `13000` (8); `60000` (4); `50000` (4); `10000` (4); `26000` (2); `18000` (2) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `6343138.4573` (1) |
    | Sip·V1 | 97.8% | 238 | `500000` (11); `1500000` (6); `100000` (4); `1000000` (3); `21000` (2); `16000` (2); `15000` (2); `1203300` (2) |
    | Mezb·V3 | 100.0% | 4 | `1500` (2); `2` (2); `10` (1); `11` (1) |
    | Topt·V8 | 100.0% | 6 | `1000` (1); `2000` (1); `10560` (1); `3847.98` (1); `2533.6` (1); `6966` (1) |
    | eTic·Adım | 100.0% | 731 | `20000` (60); `10000` (57); `50000` (56); `100000` (38); `30000` (37); `15000` (29); `40000` (28); `2000` (23) |
    | eTic·DBMob | 100.0% | 16 | `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1); `191421` (1); `372840.88` (1); `742972.62` (1); `768066.72` (1) |
    | Ürt·Elitra | 100.0% | 233 | `50000` (56); `40000` (45); `60000` (31); `30000` (29); `20000` (25); `70000` (23); `100000` (22); `65000` (18) |
    | Ürt·Zelmira | 100.0% | 148 | `30000` (21); `25000` (20); `15000` (17); `20000` (16); `10000` (14); `50000` (14); `45000` (13); `40000` (12) |
    | Ürt·Brango | 100.0% | 69 | `28815` (22); `15815` (8); `13000` (8); `60000` (4); `50000` (4); `10000` (4); `26000` (2); `18000` (2) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 100.0% | 1 | `TL` (272) |
    | Mezb·V3 | 100.0% | 1 | `TL` (6) |
    | Topt·V8 | 100.0% | 1 | `TL` (6) |
    | eTic·Adım | 100.0% | 1 | `TL` (1467) |
    | eTic·DBMob | 100.0% | 1 | `TL` (16) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (750); `$` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (505) |
    | Ürt·Brango | 100.0% | 2 | `TL` (114); `€` (1) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `45.6353` (1) |
    | Ürt·Brango | 0.9% | 1 | `52.187355` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 12.9% | 28 | `MURAT BEY BİLGİSİNDE` (8); `SAFRANO NİSAN BES ÖDEMESİ` (1); `NİSAN SAFRANO MESAİ` (1); `NİSAN SAFRANO DEVAMSIZLIK` (1); `NİSAN SAFRANO MAAŞ` (1); `NİSAN KAYSERİ MESAİ` (1); `NİSAN KAYSERİ DEVAMSIZLIK` (1); `NİSAN KAYSERİ MAAŞ` (1) |
    | eTic·Adım | 0.2% | 3 | `NORMALDE 05.11.2026 ÇEKİLDİ KART` (1); `1016 K.KART` (1); `8681 K.KARTLA YAOILAN ÖDEME` (1) |
    | Ürt·Elitra | 2.3% | 16 | `iade` (2); `30.10.26 İŞLEM İPTALİ` (1); `38R0675 KOLTUK SİGORTA` (1); `34RBP720 OSMAN ÇANTAOĞLU SİGORTA` (1); `toplam 94.000 tl olacak 14.000tl elden getircek` (1); `iptal edildi` (1); `38 ru 009 sigorta` (1); `38 ds 399 sigorta` (1) |
    | Ürt·Zelmira | 0.6% | 2 | `ACAR 36 ÇEKTİRDİ 25 ZEKİ ÇOCUKTAN 11 ACARDAN DÜŞÜLDÜ` (2); `YÜCELLER` (1) |
    | Ürt·Brango | 99.1% | 83 | `HESAPLAR ARASI VİRMAN` (8); `BANKA MAAŞ VİRMANI` (5); `GAMZE HA. BİL. HESAPLAR BİRLEŞTİRİLDİ` (4); `EYLÜL AYI BANKA MAAŞ VİRMANI` (3); `AĞUSTOS AYI BANKA MAAŞ VİRMANI` (3); `AĞUSTOS AYI BANKA AVANS VİRMANI` (3); `TEMMUZ AYI BANKA MAAŞ VİRMANI` (3); `HAZİRAN AYI BANKA MAAŞ VİRMANI` (3) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `CR_CariVirmanIslemi` (1) |
    | Sip·V1 | 100.0% | 3 | `CR_CariVirmanIslemi` (261); `CR_BorcDekontu` (6); `CR_AlacakDekontu` (5) |
    | Mezb·V3 | 100.0% | 1 | `CR_CariVirmanIslemi` (6) |
    | Topt·V8 | 100.0% | 1 | `CR_CariVirmanIslemi` (6) |
    | eTic·Adım | 100.0% | 1 | `CR_CariVirmanIslemi` (1467) |
    | eTic·DBMob | 100.0% | 1 | `CR_CariVirmanIslemi` (16) |
    | Ürt·Elitra | 100.0% | 1 | `CR_CariVirmanIslemi` (751) |
    | Ürt·Zelmira | 100.0% | 1 | `CR_CariVirmanIslemi` (505) |
    | Ürt·Brango | 100.0% | 2 | `CR_CariVirmanIslemi` (114); `CR_AcilisKarti` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 15.4% | 2 | min `266` · max `267` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 272 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 6 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 6 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 1.467 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 16 | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | 751 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 505 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 115 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEKONTFISI.md`</small>
