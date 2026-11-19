# BARKOD

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok barkodları — bir stoğun birden fazla barkodu olabilir; barkod birim ve (varyantlı üründe) renk/beden boyutuna bağlıdır, tartılı ürün barkodu da burada tanımlanır.

## Açıklama

## Yan etkiler

`TRG_BARKOD_After_Insert_Update`: Barkod değerinde TAB / satır sonu karakteri varsa ilk boşluğa kadar kırpar (okuyucudan gelen kirli veriyi temizler). `Context_Info 0x55555` ile atlanır.

## Barkoddan ürün bulma

```sql
SELECT B.StokKart_FID, B.BIRIMI, B.BOYUT1_FID, B.BOYUT2_FID, S.STOKADI
FROM BARKOD B INNER JOIN STOKKART S ON S.StokKart_ID = B.StokKart_FID
WHERE B.BARKODU = @barkod;
```

Varyantlı üründe `__BarkodAltStokEslesmesiKontrol` barkod–varyant tutarlılığını kontrol eder. Barkoda özel fiyat: `__BARKODFIYAT` / `__BarkodFiyatOlustur`.

**Not:** BARKODU üzerinde benzersizlik kısıtı yok; aynı barkod iki stokta olabilir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Barkod_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `StokKart_FID` | int | ✓ | Stok → STOKKART.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `ACIKLAMA` | varchar(50) | ✓ | Açıklama.<br>**eticaret:** Varyant adı ('Beden-4yaş').<br>**mezbaha:** 'Otomatik üretildi.' | **61.6** | · | 2.9 | · | 18.8 | **50.0** | 0.1 | **50.4** | **71.4** | **99.7** | **98.1** |
| 4 | `TURU` | varchar(20) | ✓ | 'EAN', 'EAN13', '-'. | **99.5** | **100.0** | **99.6** | **100.0** | **68.8** | **100.0** | 0.3 | **99.8** | **100.0** | **100.0** | 41.2 |
| 5 | `BARKODU` | varchar(50) | ✓ | Barkod değeri (EAN-13, EAN-8, iç kod). Sonundaki TAB/CR/LF karakterleri trigger tarafından kırpılır. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **100.0** | **100.0** | **99.5** |
| 6 | `BIRIMI` | varchar(10) | ✓ | Barkodun birimi (Adet, Koli, Teneke…) — koli barkodu ile adet barkodu ayrı tutulur. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **57.1** | **100.0** | 45.1 |
| 7 | `FIYATTANIMI` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | 1.3 | · | **96.9** | · |
| 8 | `DEPARTMANID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 9 | `CARPAN` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 10 | `EN` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | 28.6 | **66.8** | 39.2 |
| 11 | `BOY` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | 28.6 | **66.8** | 39.2 |
| 12 | `YUKSEKLIK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | **66.8** | 1.1 |
| 13 | `AGIRLIK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | **85.3** | · |
| 14 | `URETIMFIRESI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | **98.4** | · |
| 15 | `CARPANFIRESI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | **98.4** | · |
| 16 | `BOYUT1_FID` | int | ✓ | Varyant 1. boyut (renk) → ALTSTOKBOYUT1. | **59.3** | · | 1.3 | · | · | · | · | · | · | · | · |
| 17 | `BOYUT2_FID` | int | ✓ | Varyant 2. boyut (beden) → ALTSTOKBOYUT2. | **59.3** | · | 1.3 | · | · | · | · | · | · | · | · |
| 18 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 19 | `TARTILI` | bit | ✓ | Tartılı ürün barkodu (terazi etiketi).<br>**mezbaha:** %62 — teraziden basılan ağırlıklı etiket barkodları. | · | · | · | · | **62.5** | · | · | 0.1 | · | · | · |
| 20 | `GRUPADI` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 21 | `SECIM` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 22 | `Grubu_FID` | int | ✓ | Barkod grubu → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 23 | `DegismeZamani` | datetime | ✓ | Son değişiklik. | 30.7 | · | 5.4 | · | **68.8** | **50.0** | 0.1 | 48.8 | **57.1** | · | · |
| 24 | `SatirVerNo` | timestamp | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `TartiTuru` | varchar(10) | ✓ | 'Terazi'. | · | · | · | · | **62.5** | · | 0.1 | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `Grubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md).`Barkod_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BARKOD"] -->|StokKart_FID| n1["STOKKART"]
    n0["BARKOD"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    n0["BARKOD"] -->|Grubu_FID| n3["OZELLIST"]
    n4["TOPLUBARKODYAZ"] -->|Barkod_FID| n0["BARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TRG_BARKOD_After_Insert_Update](../triggerlar/TRG_BARKOD_After_Insert_Update.md) | INSERT,UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md), [TRG_BARKOD_After_Insert_Update](../triggerlar/TRG_BARKOD_After_Insert_Update.md), [__StokSil](../prosedurler/__StokSil.md)

**Okuyanlar (21):** [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md), [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md), [View_BARKOD](../viewler/View_BARKOD.md), [View_STOKKART](../viewler/View_STOKKART.md), [__AKAKCE](../viewler/__AKAKCE.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md), [__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md), [__ProductSizes](../viewler/__ProductSizes.md), [__ProductUnits](../viewler/__ProductUnits.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BARKOD | CLUSTERED | ✓ | ✓ | Barkod_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Barkod_ID |  |
| PK__BARKOD__8A62CFB31A14E395 | CLUSTERED | ✓ | ✓ | Barkod_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Barkod_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `4` · max `441301` |
    | Rest·Altın | 100.0% | 1 | min `4` · max `4` |
    | Sip·V1 | 100.0% | 239 | min `2864` · max `5103` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 16 | min `46` · max `61` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 1570 | min `5` · max `1626` |
    | eTic·DBMob | 100.0% | 4512 | min `4` · max `17493` |
    | Ürt·Elitra | 100.0% | 7 | min `1` · max `7` |
    | Ürt·Zelmira | 100.0% | 319 | min `1` · max `397` |
    | Ürt·Brango | 100.0% | 1345 | min `2` · max `1353` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2092 | min `4` · max `301965` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 231 | min `1969` · max `5442` |
    | Rest·V2 | 100.0% | 2 | min `2` · max `1165` |
    | Mezb·V3 | 100.0% | 13 | min `1032` · max `5104` |
    | Topt·V8 | 100.0% | 2 | min `12751` · max `13966` |
    | eTic·Adım | 100.0% | 408 | min `3` · max `1346` |
    | eTic·DBMob | 100.0% | 2311 | min `16` · max `8811` |
    | Ürt·Elitra | 100.0% | 5 | min `101` · max `14365` |
    | Ürt·Zelmira | 100.0% | 121 | min `1` · max `818` |
    | Ürt·Brango | 100.0% | 143 | min `2` · max `13775` |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 61.6% | 173 | `Beden-4yaş` (206); `Beden-10yaş` (109); `Beden-8yaş` (108); `Beden-6yaş` (108); `Beden-3yaş` (99); `Beden-18ay` (99); `Beden-2yaş` (98); `Otomatik üretildi...` (73) |
    | Sip·V1 | 2.9% | 4 | `Otomatik üretildi...` (4); `Pembe - 36` (1); `Kırmızı - 34` (1); `Kırmızı - 32` (1) |
    | Mezb·V3 | 18.8% | 1 | `Otomatik üretildi...` (3) |
    | Topt·V8 | 50.0% | 1 | `Otomatik üretildi...` (1) |
    | eTic·Adım | 0.1% | 2 | `GRİ` (1); `ANTRASİT` (1) |
    | eTic·DBMob | 50.4% | 26 | `HB` (1005); `TRD` (393); `hb` (365); `PAZARAMA` (206); `trd` (182); `pazarama` (63); `N11` (26); `Otomatik üretildi...` (11) |
    | Ürt·Elitra | 71.4% | 5 | `(125*250) CM` (1); `(170*220) CM` (1); `BAKLAVA` (1); `MAX ( FAYTEXT )` (1); `HOLLAND` (1) |
    | Ürt·Zelmira | 99.7% | 51 | `HIRDAVAT-AYAK` (52); `BAŞLIK` (45); `TRAVES` (33); `ALT-ÜST` (32); `KAPAK` (25); `YAN` (24); `KORKULUK` (10); `KOMODİN` (9) |
    | Ürt·Brango | 98.1% | 1224 | `MENFEZ+KİLİT` (4); `KİLİTLİ` (4); `PANİKBAR+KOL` (3); `PANİKBAR+AÇMA KOL` (3); `PANİKBAR` (3); `PANİKBARLI` (3); `MENFEZLİ` (3); `BRG-1605` (3) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 2 | `-` (4991); `EAN` (6) |
    | Rest·Altın | 100.0% | 1 | `-` (1) |
    | Sip·V1 | 99.6% | 2 | `EAN` (213); `-` (25) |
    | Rest·V2 | 100.0% | 1 | `-` (2) |
    | Mezb·V3 | 68.8% | 2 | `EAN13` (6); `-` (5) |
    | Topt·V8 | 100.0% | 1 | `-` (2) |
    | eTic·Adım | 0.3% | 1 | `-` (4) |
    | eTic·DBMob | 99.8% | 3 | `-` (4501); `TERAZI` (2); `EAN` (2) |
    | Ürt·Elitra | 100.0% | 1 | `-` (7) |
    | Ürt·Zelmira | 100.0% | 1 | `-` (319) |
    | Ürt·Brango | 41.2% | 1 | `-` (554) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4987 | `[13 hane]` (4570); `[12 hane]` (125); `[8 hane]` (63); `[14 hane]` (21); `[15 hane]` (10); `[13 haneli numara]` (7); `MKKCMN[9 hane]` (5); `[11 hane]` (5) |
    | Rest·Altın | 100.0% | 1 | `[13 hane]` (1) |
    | Sip·V1 | 100.0% | 238 | `[13 hane]` (8); `[11 hane]` (2); `113` (1); `112` (1); `testBarkod123` (1); `20` (1); `111` (1); `100` (1) |
    | Rest·V2 | 100.0% | 2 | `22134` (1); `[13 hane]` (1) |
    | Mezb·V3 | 100.0% | 16 | `[7 hane]` (10); `[13 hane]` (6) |
    | Topt·V8 | 100.0% | 2 | `[13 hane]` (2) |
    | eTic·Adım | 99.9% | 1569 | `[13 hane]` (155); `HBCV[10 hane]` (26); `[8 hane]` (8); `[16 hane]` (6); `[14 hane]` (5); `[15 hane]` (5); `HBCV[9 hane]J` (4); `[24 hane]` (3) |
    | eTic·DBMob | 100.0% | 4511 | `[13 hane]` (2494); `[12 hane]` (57); `[14 hane]` (27); `[15 hane]` (18); `[11 hane]` (10); `TYB[9 hane]D[12 hane]` (10); `[9 hane]` (9); `[10 hane]` (9) |
    | Ürt·Elitra | 100.0% | 7 | `[13 hane]` (3); `(125*250) CM` (1); `(170*220) CM` (1); `MAX ( FAYTEXT )` (1); `HOLLAND` (1) |
    | Ürt·Zelmira | 100.0% | 319 | `[13 hane]` (288); `[7 hane]` (3); `[8 hane]` (2); `[9 hane]` (2); `000669` (1); `000668` (1); `000667` (1); `000666` (1) |
    | Ürt·Brango | 99.5% | 1242 | `MENFEZ+KİLİT` (4); `KİLİTLİ` (4); `PANİKBAR+KOL` (3); `PANİKBAR+AÇMA KOL` (3); `PANİKBAR` (3); `PANİKBARLI` (3); `MENFEZLİ` (3); `BRG-1605` (3) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Adet` (4993); `Adetdet` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (1) |
    | Sip·V1 | 100.0% | 6 | `ADET` (234); `Teneke` (1); `KG` (1); `string` (1); `PALET` (1); `KOLİ` (1) |
    | Rest·V2 | 100.0% | 1 | `Adet` (2) |
    | Mezb·V3 | 100.0% | 4 | `Kg` (11); `Adet` (3); `Koli` (1); `Kutu` (1) |
    | Topt·V8 | 100.0% | 2 | `Kg` (1); `Adet` (1) |
    | eTic·Adım | 100.0% | 3 | `Adet` (1049); `Takım` (519); `Metre` (2) |
    | eTic·DBMob | 100.0% | 2 | `ADET` (4508); `EA` (4) |
    | Ürt·Elitra | 57.1% | 2 | `ADET` (3); `TAKIM` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (319) |
    | Ürt·Brango | 45.1% | 4 | `Adet` (420); `ADET(UNIT)` (137); `Kg` (40); `Takım` (9) |

??? abstract "FIYATTANIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 1.3% | 1 | `FIYATA` (57) |
    | Ürt·Zelmira | 96.9% | 18 | `BEYAZ` (77); `BEYAZ-MEŞE` (68); `MEŞE-BEYAZ` (35); `MEŞE-GRİ` (23); `BEYAZ-GRİ` (23); `AYTAŞI` (20); `MEŞE` (19); `NAGANO` (14) |

??? abstract "CARPAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 0.0% | 1 | `2` (1) |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 28.6% | 2 | `125` (1); `170` (1) |
    | Ürt·Zelmira | 66.8% | 59 | `15` (45); `51` (14); `46.5` (7); `62` (7); `49` (6); `94` (6); `55` (6); `41` (5) |
    | Ürt·Brango | 39.2% | 158 | `87.5` (53); `86.5` (38); `91.5` (31); `90.5` (29); `87` (16); `89` (15); `-1` (14); `34` (7) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 28.6% | 2 | `250` (1); `220` (1) |
    | Ürt·Zelmira | 66.8% | 65 | `15` (45); `123` (8); `202` (8); `127` (8); `164` (5); `167` (5); `139` (5); `134.5` (5) |
    | Ürt·Brango | 39.2% | 105 | `195` (39); `197` (36); `196` (35); `206` (28); `198` (21); `208` (18); `201` (18); `220` (16) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 66.8% | 31 | `15` (47); `12` (21); `8.5` (17); `10` (16); `7.5` (14); `7` (12); `5` (11); `8` (8) |
    | Ürt·Brango | 1.1% | 14 | `1` (2); `2` (1); `1.8` (1); `1.5` (1); `1.3` (1); `0.9` (1); `3` (1); `2.4` (1) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 85.3% | 49 | `2` (56); `30` (19); `35` (17); `40` (15); `25` (13); `27` (13); `45` (10); `50` (9) |

??? abstract "URETIMFIRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 98.4% | 6 | `1` (117); `2` (107); `3` (64); `4` (22); `6` (2); `5` (2) |

??? abstract "CARPANFIRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 98.4% | 5 | `3` (125); `2` (90); `4` (77); `6` (12); `1` (10) |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.3% | 56 | min `6` · max `26574` |
    | Sip·V1 | 1.3% | 2 | min `1` · max `2` |

??? abstract "BOYUT2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.3% | 257 | min `5` · max `30299` |
    | Sip·V1 | 1.3% | 3 | min `1` · max `3` |

??? abstract "TARTILI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 62.5% | 1 | `1` (10) |
    | eTic·DBMob | 0.1% | 1 | `1` (3) |

??? abstract "DegismeZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.7% | 1354 | min `2015-03-24T15:52:18` · max `2026-11-18T13:48:43` |
    | Sip·V1 | 5.4% | 13 | min `2025-08-21T11:32:42` · max `2026-08-11T16:31:28` |
    | Mezb·V3 | 68.8% | 11 | min `2026-07-24T10:12:55` · max `2026-10-22T13:23:41` |
    | Topt·V8 | 50.0% | 1 | min `2026-03-26T11:41:23` · max `2026-03-26T11:41:23` |
    | eTic·Adım | 0.1% | 2 | min `2026-07-17T16:52:57` · max `2026-07-17T16:53:07` |
    | eTic·DBMob | 48.8% | 2200 | min `2023-03-16T20:27:32` · max `2026-11-12T18:24:59` |
    | Ürt·Elitra | 57.1% | 4 | min `2019-11-16T16:26:15` · max `2023-04-29T10:44:07` |

??? abstract "TartiTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 62.5% | 1 | `Terazi` (10) |
    | eTic·Adım | 0.1% | 1 | `Terazi` (1) |
    | eTic·DBMob | 0.0% | 1 | `Terazi` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 94.893 | 2026-10-20 07:34:55 |
| Rest·Altın | restoran | 1 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 239 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 2 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 16 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 2 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 1.570 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 4.512 | 2026-06-25 12:05:50 |
| Ürt·Elitra | uretim | 7 | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | 319 | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | 1.345 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BARKOD.md`</small>
