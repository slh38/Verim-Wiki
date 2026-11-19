# rpr_DELETEDRECORDS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen kayıt günlüğü: tablo adı, silinen kaydın ID'si, silinme zamanı. Çekirdek silme trigger'ları yazar (FATURA, FATURADT, FIYAT, DEKONTISL, BANKAISLEM, CARIKART…). Muhtemelen masaüstü/şube senkronunun silmeleri karşı tarafa yansıtması için. Altın 24.172, V21 22.437, V1 21.526.

## Açıklama

## Not

Silinen kaydın içeriği burada değil, tabloya özel `_DEL` arşivlerinde (`FATURA_DEL`, `FATURADT_DEL`, `KASAISLEM_DEL`…) tutuluyor. Kim sildi bilgisi yalnız `SILINEN` ve 🟧 `__SILINENKAYITLAR`'da var, o da yalnız bazı belge türlerinde.

**API için:** Artımlı senkron (ör. "son çekimden beri silinenler") için bu tablo kullanılabilir. `DeletedRecord_ID` boş satırlar yüzünden tek başına yeterli değil.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `rpr_DELETEDRECORDS_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `DeletedRecord_ID` | int | ✓ | Silinen kaydın ID'si. %40-60 satırda boş (V1 %94, V3 %97 dolu): bazı trigger'lar ID yazmıyor. | 48.9 | **52.5** | **94.0** | **58.1** | **97.5** | **60.9** | **88.6** | **74.1** | **57.7** | **84.4** | **74.1** |
| 3 | `TableNameOfDeletedRecord` | varchar(40) | ✓ | Tablo adı (FIYAT, FATURADT, FATURA, DEKONTISL, BANKAISLEM, STOKKARTETIKETDEGE…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `isDeletedFromWeb` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 5 | `DeletedDatetime` | datetime | ✓ | Silinme zamanı (V3'te %35 dolu). | **96.8** | **100.0** | **100.0** | **100.0** | 34.7 | **100.0** | **100.0** | **86.7** | **100.0** | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (17):** [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_DEKONTISL_After_Delete](../triggerlar/TGR_DEKONTISL_After_Delete.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_FIYAT_InsteadOf_Delete](../triggerlar/TGR_FIYAT_InsteadOf_Delete.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md), [TGR_SABLONETIKETDEGER_After_Delete](../triggerlar/TGR_SABLONETIKETDEGER_After_Delete.md), [TGR_STOKETIKETSABLONDT_After_Delete](../triggerlar/TGR_STOKETIKETSABLONDT_After_Delete.md), [TGR_STOKETIKETSABLON_After_Delete](../triggerlar/TGR_STOKETIKETSABLON_After_Delete.md), [TGR_STOKKARTETIKETDEGER_After_Delete](../triggerlar/TGR_STOKKARTETIKETDEGER_After_Delete.md), [TGR_STOKKART_After_Delete](../triggerlar/TGR_STOKKART_After_Delete.md), [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md), [TGR_TAKIMURUN_After_Delete](../triggerlar/TGR_TAKIMURUN_After_Delete.md), [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__rpr_DELETEDRECORDS | CLUSTERED | ✓ | ✓ | rpr_DELETEDRECORDS_ID |  |
| PK_rpr_DELETEDRECORDS | CLUSTERED | ✓ | ✓ | rpr_DELETEDRECORDS_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "rpr_DELETEDRECORDS_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `28516` |
    | Rest·Altın | 100.0% | 5000 | min `1` · max `79793` |
    | Sip·V1 | 100.0% | 5000 | min `1` · max `27501` |
    | Rest·V2 | 100.0% | 5000 | min `1` · max `71789` |
    | Mezb·V3 | 100.0% | 3348 | min `1` · max `6114` |
    | Topt·V8 | 100.0% | 1119 | min `1` · max `3114` |
    | eTic·Adım | 100.0% | 2558 | min `1` · max `2567` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `18614` |
    | Ürt·Elitra | 100.0% | 1110 | min `1` · max `1110` |
    | Ürt·Zelmira | 100.0% | 473 | min `1` · max `473` |
    | Ürt·Brango | 100.0% | 1170 | min `1` · max `1170` |

??? abstract "DeletedRecord_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.9% | 4409 | min `1` · max `8478900` |
    | Rest·Altın | 52.5% | 1226 | min `1` · max `1254572` |
    | Sip·V1 | 94.0% | 4233 | min `1` · max `67021` |
    | Rest·V2 | 58.1% | 2789 | min `1` · max `678267` |
    | Mezb·V3 | 97.5% | 3186 | min `1` · max `26891` |
    | Topt·V8 | 60.9% | 669 | min `1` · max `14849` |
    | eTic·Adım | 88.6% | 2082 | min `0` · max `30186` |
    | eTic·DBMob | 74.1% | 3090 | min `14` · max `68657` |
    | Ürt·Elitra | 57.7% | 619 | min `11` · max `62380` |
    | Ürt·Zelmira | 84.4% | 394 | min `3` · max `8428` |
    | Ürt·Brango | 74.1% | 834 | min `1` · max `15859` |

??? abstract "TableNameOfDeletedRecord"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `FIYAT` (4080); `STOKKARTETIKETDEGER` (252); `DEKONTISL` (184); `FATURADT` (171); `BANKAISLEM` (168); `FATURA` (107); `STOKRESIM` (16); `KASAISLEM` (15) |
    | Rest·Altın | 100.0% | 7 | `FATURA` (2797); `FATURADT` (954); `DEKONTISL` (607); `BANKAISLEM` (586); `STOKRESIM` (24); `KASAISLEM` (21); `CARIKART` (11) |
    | Sip·V1 | 100.0% | 13 | `FIYAT` (2297); `FATURADT` (1325); `DEKONTISL` (402); `FATURA` (313); `BANKAISLEM` (254); `STOKKARTETIKETDEGER` (130); `KASAISLEM` (122); `POSTAHSIL` (71) |
    | Rest·V2 | 100.0% | 7 | `FATURADT` (1714); `DEKONTISL` (1253); `BANKAISLEM` (1041); `STOKRESIM` (744); `KASAISLEM` (212); `FATURA` (32); `FIYAT` (4) |
    | Mezb·V3 | 100.0% | 7 | `FATURADT` (2591); `FATURA` (469); `CARIKART` (191); `DEKONTISL` (44); `STOKKARTETIKETDEGER` (39); `KASAISLEM` (12); `STOKRESIM` (2) |
    | Topt·V8 | 100.0% | 12 | `FATURADT` (364); `STOKKARTETIKETDEGER` (324); `FATURA` (204); `DEKONTISL` (101); `BANKAISLEM` (82); `CEKBORDRO` (20); `CARIKART` (9); `STOKRESIM` (7) |
    | eTic·Adım | 100.0% | 10 | `FATURADT` (936); `DEKONTISL` (738); `FATURA` (425); `STOKKARTETIKETDEGER` (193); `TAKIMURUN` (135); `KASAISLEM` (48); `CARIKART` (37); `BANKAISLEM` (31) |
    | eTic·DBMob | 100.0% | 10 | `FIYAT` (2061); `STOKKARTETIKETDEGER` (1520); `FATURADT` (380); `TAKIMURUN` (340); `STOKKART` (340); `CARIKART` (170); `FATURA` (160); `DEKONTISL` (15) |
    | Ürt·Elitra | 100.0% | 11 | `FATURADT` (310); `STOKKARTETIKETDEGER` (286); `DEKONTISL` (181); `FATURA` (139); `BANKAISLEM` (122); `KASAISLEM` (23); `TAKIMURUN` (14); `CEKBORDRO` (11) |
    | Ürt·Zelmira | 100.0% | 8 | `FATURADT` (257); `STOKKARTETIKETDEGER` (67); `CARIKART` (62); `FATURA` (38); `DEKONTISL` (38); `KASAISLEM` (5); `CEKBORDRO` (4); `BANKAISLEM` (2) |
    | Ürt·Brango | 100.0% | 11 | `FATURADT` (363); `DEKONTISL` (328); `FATURA` (135); `BANKAISLEM` (114); `KASAISLEM` (104); `STOKRESIM` (33); `STOKKARTETIKETDEGER` (25); `CEKBORDRO` (22) |

??? abstract "DeletedDatetime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.8% | 1638 | min `2026-01-17T15:58:21` · max `2026-11-18T14:36:33` |
    | Rest·Altın | 100.0% | 4299 | min `2021-02-26T11:38:01` · max `2026-11-13T16:26:04` |
    | Sip·V1 | 100.0% | 1193 | min `2025-01-04T16:23:27` · max `2026-09-14T17:52:41` |
    | Rest·V2 | 100.0% | 3156 | min `2022-05-09T11:29:44` · max `2026-06-01T15:56:22` |
    | Mezb·V3 | 34.7% | 324 | min `2026-03-27T13:55:22` · max `2026-11-13T09:13:31` |
    | Topt·V8 | 100.0% | 689 | min `2024-01-04T10:16:56` · max `2026-05-19T17:47:09` |
    | eTic·Adım | 100.0% | 1694 | min `2026-01-07T09:54:38` · max `2026-11-16T11:54:06` |
    | eTic·DBMob | 86.7% | 2470 | min `2026-03-13T12:34:39` · max `2026-11-16T16:16:16` |
    | Ürt·Elitra | 100.0% | 711 | min `2026-01-07T10:38:33` · max `2026-11-13T13:32:23` |
    | Ürt·Zelmira | 100.0% | 243 | min `2026-01-06T15:06:34` · max `2026-11-16T15:32:21` |
    | Ürt·Brango | 100.0% | 537 | min `2026-01-05T11:23:58` · max `2026-11-17T10:44:43` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 25.531 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 24.172 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 21.526 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 8.229 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 3.348 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 1.119 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 2.558 | 2026-01-05 23:59:31 |
| eTic·DBMob | eticaret | 11.503 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 1.110 | 2026-01-05 08:08:13 |
| Ürt·Zelmira | uretim | 473 | 2026-01-05 11:06:05 |
| Ürt·Brango | uretim | 1.170 | 2026-01-05 10:45:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/rpr_DELETEDRECORDS.md`</small>
