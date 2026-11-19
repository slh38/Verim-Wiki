# TAKIMURUN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Takım (set/paket) ürün bileşenleri — bir takım stoğunun hangi alt stoklardan, hangi miktarda ve birim fiyatla oluştuğu.

## Açıklama

## Yan etkiler

- `TGR_TAKIMURUN_After_InsertUpdate` (tüm DB'ler) ve **aynı içerikli** `TGR_TAKIMURUN_After_Insert&Update` (Altıntabak, V2): takım stoğu için `FIYAT`'a `AutoCreated = 1` toplam fiyat satırı açar/günceller, `STOKKART.TakimUrun = 1` yapar. **Altıntabak ve V2'de iki trigger birlikte var** — aynı işi iki kez yapıyor olabilir.
- `TGR_TAKIMURUN_InsteadOf_Update`: UPDATE'i satır satır uygular.
- `TGR_TAKIMURUN_After_Delete`: AutoCreated fiyatı siler.

Takım fiyatı: `FN$TakimUrunFiyatHesapla(@stok)`; bileşen listesi: `__TakimStoklariniGetir`. Faturada takım satırının bileşen çıkışları `__FATURATAKIMDT` / STOKFISI'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TakimUrun_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 2 | `StokKart_FID` | int | ✓ | Bileşen stoğu → STOKKART.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 3 | `StokKart2_FID` | int | ✓ | Takım (üst) stok → STOKKART. Trigger bu stoğun TakimUrun bitini 1 yapar.<br>→ [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 4 | `StokKodu` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 5 | `StokAdi` | varchar(75) | ✓ |  |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 6 | `Miktar` | decimal(18,6) |  | Takımdaki bileşen miktarı. |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 7 | `Birimi` | varchar(10) |  | Birim. |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 8 | `EnAzMiktar` | decimal(18,6) | ✓ |  |  |  | · |  |  |  | **100.0** |  | **94.4** | **100.0** |  |
| 9 | `EnCokMiktar` | decimal(18,6) | ✓ |  |  |  | · |  |  |  | · |  | · | · |  |
| 10 | `RefCarpan` | decimal(18,6) | ✓ | Ana birim çarpanı. |  |  | **100.0** |  |  |  | · |  | 5.8 | · |  |
| 11 | `BirimFiyat` | decimal(18,6) | ✓ | Bileşenin takım içindeki birim fiyatı (FIYAT değişince TGR_FIYAT_After_Update günceller). |  |  | **100.0** |  |  |  | · |  | 0.6 | · |  |
| 12 | `ToplamFiyat` | decimal(18,6) | ✓ | Miktar × BirimFiyat. |  |  | **100.0** |  |  |  | · |  | 0.6 | · |  |
| 13 | `BirimTanim_FID` | int |  | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 14 | `BirimTanimDT_FID` | int |  | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 15 | `IndirimsizBirimFiyat` | decimal(18,6) | ✓ |  |  |  | · |  |  |  | · |  | · | · |  |
| 16 | `Upt_Flg` | smallint | ✓ |  |  |  | **100.0** |  |  |  | · |  | 5.6 | · |  |
| 17 | `FiyatGrubu_FID` | int | ✓ | Fiyat grubu.<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  | · |  | 0.2 | · |  |
| 18 | `KdvDurumKodu` | varchar(20) | ✓ |  |  |  | · |  |  |  | · |  | 0.6 | · |  |
| 19 | `ParaBirimi` | varchar(5) | ✓ |  |  |  | · |  |  |  | · |  | 0.6 | · |  |
| 20 | `BOYUT1_FID` | int | ✓ |  |  |  | · |  |  |  | · | – | – | – |  |
| 21 | `BOYUT2_FID` | int | ✓ |  |  |  | · |  |  |  | · | – | – | – |  |
| 22 | `BoyutAdresi` | varchar(20) | ✓ |  |  |  | · |  |  |  | · | – | – | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKart2_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TAKIMURUN"] -->|StokKart_FID| n1["STOKKART"]
    n0["TAKIMURUN"] -->|StokKart2_FID| n1["STOKKART"]
    n0["TAKIMURUN"] -->|BirimTanim_FID| n2["BIRIMTANIM"]
    n0["TAKIMURUN"] -->|BirimTanimDT_FID| n3["BIRIMTANIMDT"]
    n0["TAKIMURUN"] -->|FiyatGrubu_FID| n4["FIYATGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_TAKIMURUN_After_Delete](../triggerlar/TGR_TAKIMURUN_After_Delete.md) | DELETE |  |
| [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md) | INSERT,UPDATE |  |
| [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md) | INSERT,UPDATE |  |
| [TGR_TAKIMURUN_InsteadOf_Update](../triggerlar/TGR_TAKIMURUN_InsteadOf_Update.md) | UPDATE | ✓ |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (5):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [TGR_FIYAT_After_Update](../triggerlar/TGR_FIYAT_After_Update.md), [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md), [TGR_TAKIMURUN_InsteadOf_Update](../triggerlar/TGR_TAKIMURUN_InsteadOf_Update.md), [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md)

**Okuyanlar (10):** [FN$TakimUrunFiyatHesapla](../fonksiyonlar/FN$TakimUrunFiyatHesapla.md), [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md), [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__HB](../viewler/__HB.md), [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md), [__PZRM](../viewler/__PZRM.md), [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__TY](../viewler/__TY.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TAKIMURUN | CLUSTERED | ✓ | ✓ | TakimUrun_ID |  |
| PK_PAKETURUN | CLUSTERED | ✓ | ✓ | TakimUrun_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TakimUrun_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 4287 | min `10` · max `5149` |
    | Ürt·Elitra | 100.0% | 2539 | min `1` · max `8030` |
    | Ürt·Zelmira | 100.0% | 191 | min `1` · max `191` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `2864` · max `3407` |
    | eTic·Adım | 100.0% | 228 | min `115` · max `1195` |
    | Ürt·Elitra | 100.0% | 543 | min `12` · max `17061` |
    | Ürt·Zelmira | 100.0% | 191 | min `369` · max `1052` |

??? abstract "StokKart2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `4417` · max `4417` |
    | eTic·Adım | 100.0% | 492 | min `3` · max `1190` |
    | Ürt·Elitra | 100.0% | 861 | min `13` · max `17136` |
    | Ürt·Zelmira | 100.0% | 65 | min `217` · max `828` |

??? abstract "StokKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `SYB014` (1); `SYA018` (1); `SYC016` (1) |
    | eTic·Adım | 100.0% | 228 | `151.04.001` (386); `150.03.028` (228); `150.10.007` (228); `150.03.027` (228); `150.11.001` (120); `150.11.002` (108); `151.07.004` (106); `151.05.003` (106) |
    | Ürt·Elitra | 100.0% | 543 | `S-005073` (81); `S-005077` (70); `S-005070` (52); `S-005208` (50); `S-005071` (37); `S-005075` (37); `S-005076` (29); `S-005338` (27) |
    | Ürt·Zelmira | 100.0% | 191 | `152.002.1.200` (1); `152.002.1.199` (1); `152.002.1.196` (1); `152.002.1.195` (1); `152.002.1.198` (1); `152.002.1.197` (1); `152.002.1.176` (1); `152.002.1.175` (1) |

??? abstract "StokAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `100X200 BİONİGHT BAŞLIK-STRONG AÇIK GRİ` (1); `100X200 KİNG ROYAL SOLİT BAZA-RUBON AÇIK GRİ` (1); `100X200 KİNG ROYAL YATAK-RUBON KREM` (1) |
    | eTic·Adım | 100.0% | 225 | `KOL KLAPA    AHŞAP` (386); `ŞERİT.` (228); `ASPİRİN NAYLON 105CM.` (228); `ŞERİT KANCASI` (228); `120*65 KARTON` (120); `175*65 KARTON` (108); `SAFİR-İNCİ TEKLİ OTURUM    SİYAH` (106); `SAFİR KOL  SİYAH` (106) |
    | Ürt·Elitra | 100.0% | 554 | `MONZA KÖŞE KÖŞE` (81); `MONZA KOLSUZ TEKLİ` (70); `MONZA KOLSUZ 2'Lİ` (52); `MONZA TEK KOLLU TEKLİ(OTURUNCA SAĞ)` (50); `MONZA TEK KOLLU 2'Lİ (OTURUNCA SOL)` (37); `MONZA SEHPA` (37); `MONZA TEK KOLLU TEKLİ(OTURUNCA SOL)` (29); `MONZA TEK KOLLU 2'Lİ (OTURUNCA SAĞ)` (27) |
    | Ürt·Zelmira | 100.0% | 191 | `MİTA SONOMO 60*120 BEŞİK 2 / 2` (1); `MİTA SONOMO 60*120 BEŞİK 2 / 1` (1); `MİTA BEYAZ 60*120 BEŞİK 2 / 2` (1); `MİTA BEYAZ 60*120 BEŞİK 2 / 1` (1); `MİTA MEŞE 60*120 BEŞİK 2 / 2` (1); `MİTA MEŞE 60*120 BEŞİK 2 / 1` (1); `PRONTO RANZA BEYAZ-MEŞE 6 / 6` (1); `PRONTO RANZA BEYAZ-MEŞE 6 / 5` (1) |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | eTic·Adım | 100.0% | 12 | `1` (1778); `2` (990); `4` (358); `3` (287); `400` (226); `6` (217); `5` (201); `570` (116) |
    | Ürt·Elitra | 100.0% | 7 | `1` (1711); `2` (702); `4` (78); `3` (41); `5` (4); `6` (2); `8` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (191) |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (3) |
    | eTic·Adım | 100.0% | 6 | `Adet` (3829); `CM` (220); `GRAM` (220); `Gram` (8); `santimetre` (8); `Metre` (2) |
    | Ürt·Elitra | 100.0% | 3 | `ADET` (2529); `TAKIM` (9); `Adet` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (191) |

??? abstract "EnAzMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 27 | `27` (557); `30` (540); `113` (461); `39` (405); `19` (401); `25` (388); `29` (386); `24` (379) |
    | Ürt·Elitra | 94.4% | 8 | `74` (1251); `73` (628); `79` (462); `40` (32); `5` (13); `221` (5); `7` (4); `214` (2) |
    | Ürt·Zelmira | 100.0% | 9 | `20` (59); `28` (32); `24` (24); `26` (23); `49` (17); `35` (13); `31` (12); `33` (10) |

??? abstract "RefCarpan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Ürt·Elitra | 5.8% | 1 | `1` (147) |

??? abstract "BirimFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `1160` (1); `2963` (1); `2952` (1) |
    | Ürt·Elitra | 0.6% | 10 | `400` (3); `685` (3); `945.5` (2); `1136.5` (1); `387.5` (1); `651` (1); `485.5` (1); `475.5` (1) |

??? abstract "ToplamFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `1160` (1); `2963` (1); `2952` (1) |
    | Ürt·Elitra | 0.6% | 10 | `800` (3); `1370` (3); `1891` (2); `2273` (1); `775` (1); `1302` (1); `971` (1); `951` (1) |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 2 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 3 | min `3` · max `11` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |

??? abstract "BirimTanimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `11` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Ürt·Elitra | 5.6% | 1 | `1` (142) |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.2% | 1 | min `1` · max `1` |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.6% | 1 | `-` (15) |

??? abstract "ParaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.6% | 1 | `TL` (15) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:46 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:16 |
| Sip·V1 | siparis | 3 | 2026-10-05 18:18:33 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:22:02 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:24:45 |
| eTic·Adım | eticaret | 4.287 | 2026-10-17 12:37:30 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 2.539 | 2026-01-05 08:08:25 |
| Ürt·Zelmira | uretim | 191 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:52 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKIMURUN.md`</small>
