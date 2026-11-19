# SILINEN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Kim sildi günlüğü: belge adı, belge ID, silen kullanıcı, tarih/saat, işlem kodu, tutar, açıklama (V21'de pazar yeri sipariş no). V21 1.459, V8 286. Masaüstü uygulama yazıyor; trigger değil.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Silinen_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `BelgeAdi` | varchar(30) | ✓ |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `Belge_ID` | int | ✓ |  | **98.7** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `Kullanici_FID` | int | ✓ |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `Tarih` | datetime | ✓ |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `Saat` | time | ✓ |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `BagliKart_FID` | int | ✓ |  | 5.6 | · |  | · | · | · | · | 2.0 | · | · | · |
| 8 | `Aciklama` | varchar(50) | ✓ |  | 6.0 | · |  | · | · | · | 0.3 | 2.1 | · | · | · |
| 9 | `IslemKodu` | varchar(25) | ✓ |  | **61.7** | · |  | · | · | 9.4 | 16.6 | 17.7 | 2.5 | **58.5** | 9.6 |
| 10 | `Tutar` | decimal(18,6) | ✓ |  | · | · |  | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `BagliKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SILINEN | CLUSTERED | ✓ | ✓ | Silinen_ID |  |
| PK_SILINEN | CLUSTERED | ✓ | ✓ | Silinen_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Silinen_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1498 | min `1` · max `3495` |
    | Rest·Altın | 100.0% | 1 | min `1461` · max `1461` |
    | Rest·V2 | 100.0% | 2 | min `1068` · max `1069` |
    | Mezb·V3 | 100.0% | 1 | min `3608` · max `3608` |
    | Topt·V8 | 100.0% | 286 | min `1` · max `1283` |
    | eTic·Adım | 100.0% | 1472 | min `1` · max `1472` |
    | eTic·DBMob | 100.0% | 1640 | min `1` · max `1640` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `7750` |
    | Ürt·Zelmira | 100.0% | 142 | min `1` · max `142` |
    | Ürt·Brango | 100.0% | 2181 | min `1` · max `2181` |

??? abstract "BelgeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `FATURA` (831); `KASAISLEM` (156); `BANKAISLEM` (124); `BARKOD` (98); `STOKFISI` (80); `SIPARIS` (70); `DEKONTISL` (52); `STOKKART` (36) |
    | Rest·Altın | 100.0% | 1 | `KASAISLEM` (1) |
    | Rest·V2 | 100.0% | 1 | `BANKAISLEM` (2) |
    | Mezb·V3 | 100.0% | 1 | `IRSALIYE` (1) |
    | Topt·V8 | 100.0% | 15 | `FATURA` (204); `CEKBORDRO` (20); `STOKFISI` (14); `DEKONTISL` (14); `CARIKART` (9); `SIPARIS` (6); `KASAISLEM` (4); `DEPOTALEP` (3) |
    | eTic·Adım | 100.0% | 13 | `DEKONTISL` (652); `FATURA` (426); `SIPARIS` (239); `KASAISLEM` (48); `CARIKART` (33); `BANKAISLEM` (31); `IRSALIYE` (27); `STOKKART` (8) |
    | eTic·DBMob | 100.0% | 8 | `STOKKART` (1218); `FATURA` (193); `CARIKART` (172); `BARKOD` (32); `KASAISLEM` (18); `SIPARIS` (4); `BANKAISLEM` (2); `DEKONTISL` (1) |
    | Ürt·Elitra | 100.0% | 15 | `SiparisDTTakimRct` (2590); `SiparisDTRct` (862); `REZERVSTOK` (640); `URETIM` (599); `FATURA` (118); `SIPARIS` (71); `BANKAISLEM` (54); `DEKONTISL` (24) |
    | Ürt·Zelmira | 100.0% | 6 | `CARIKART` (62); `FATURA` (38); `DEKONTISL` (31); `KASAISLEM` (5); `CEKBORDRO` (4); `BANKAISLEM` (2) |
    | Ürt·Brango | 100.0% | 13 | `SiparisDTRct` (1216); `REZERVSTOK` (391); `FATURA` (135); `DEKONTISL` (109); `BANKAISLEM` (88); `BANKAKART` (66); `URETIM` (48); `KASAISLEM` (44) |

??? abstract "Belge_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1461 | min `0` · max `895133` |
    | Rest·Altın | 100.0% | 1 | min `104734` · max `104734` |
    | Rest·V2 | 100.0% | 2 | min `205739` · max `206556` |
    | Mezb·V3 | 100.0% | 1 | min `4976` · max `4976` |
    | Topt·V8 | 100.0% | 270 | min `1` · max `14849` |
    | eTic·Adım | 100.0% | 1400 | min `1` · max `31027` |
    | eTic·DBMob | 100.0% | 1610 | min `14` · max `150335` |
    | Ürt·Elitra | 100.0% | 4848 | min `11` · max `216748` |
    | Ürt·Zelmira | 100.0% | 140 | min `3` · max `4751` |
    | Ürt·Brango | 100.0% | 2121 | min `1` · max `27876` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | min `1` · max `13` |
    | Rest·Altın | 100.0% | 1 | min `2` · max `2` |
    | Rest·V2 | 100.0% | 1 | min `2` · max `2` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `4` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | eTic·DBMob | 100.0% | 3 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 6 | min `2` · max `14` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 5 | min `1` · max `1009` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 291 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 1 | min `2026-08-23T00:00:00` · max `2026-08-23T00:00:00` |
    | Rest·V2 | 100.0% | 2 | min `2026-05-19T00:00:00` · max `2026-05-27T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 160 | min `2024-01-03T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 232 | min `2026-01-07T00:00:00` · max `2026-11-16T00:00:00` |
    | eTic·DBMob | 100.0% | 134 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 135 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 61 | min `2026-01-07T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 176 | min `2026-01-05T00:00:00` · max `2026-11-16T00:00:00` |

??? abstract "Saat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1446 | min `08:21:34` · max `23:22:00` |
    | Rest·Altın | 100.0% | 1 | min `18:02:00` · max `18:02:00` |
    | Rest·V2 | 100.0% | 2 | min `12:30:00` · max `18:37:00` |
    | Mezb·V3 | 100.0% | 1 | min `09:10:44` · max `09:10:44` |
    | Topt·V8 | 100.0% | 252 | min `08:18:47` · max `18:33:31` |
    | eTic·Adım | 100.0% | 1403 | min `07:31:02` · max `22:39:18` |
    | eTic·DBMob | 100.0% | 1618 | min `09:02:55` · max `20:04:18` |
    | Ürt·Elitra | 100.0% | 1169 | min `07:33:19` · max `18:36:39` |
    | Ürt·Zelmira | 100.0% | 140 | min `07:44:31` · max `17:07:19` |
    | Ürt·Brango | 100.0% | 945 | min `08:09:26` · max `18:38:47` |

??? abstract "BagliKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.6% | 70 | min `485` · max `301950` |
    | eTic·DBMob | 2.0% | 18 | min `121` · max `8629` |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.0% | 88 | `[13 hane]` (75); `[14 hane]` (6); `1605V[10 haneli numara]` (1); `TYBYA1KCID4VLVXG39` (1); `OTRY002` (1); `TYB57FW0DSVQ6H5931` (1); `[13 hane]_2` (1); `TYBQD2OEXNE337CW31` (1) |
    | eTic·Adım | 0.3% | 1 | `Stok Birleştirme Yeni ID = 1075` (5) |
    | eTic·DBMob | 2.1% | 32 | `[13 hane]` (19); `Stok Birleştirme Yeni ID = 3205` (2); `[15 hane]` (2); `Stok Birleştirme Yeni ID = 8797` (1); `HBCV000072ZJDI` (1); `TYBCHNDP8IKZQQFO88` (1); `HBCV000072SUUT` (1); `HBCV000073B2DK` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 61.7% | 17 | `FT_Satis` (538); `BN_PosKartTahsil` (113); `FT_Alis` (45); `ST_UretimGiris` (39); `ST_UretimCikis` (39); `KS_Tahsil` (34); `FT_SatisIade` (34); `SP_AlinanSiparis` (33) |
    | Topt·V8 | 9.4% | 10 | `ST_SairCikis` (13); `FT_Alis` (2); `BN_PosKartTahsil` (2); `CRK_AliciSatici` (2); `CR_VirmanBorc` (2); `CR_VirmanAlacak` (2); `ST_Devir` (1); `SP_VerilenTeklif` (1) |
    | eTic·Adım | 16.6% | 17 | `KS_Odeme` (36); `FT_Alis` (34); `CRK_AliciSatici` (32); `CR_VirmanAlacak` (32); `CR_VirmanBorc` (32); `FT_Satis` (22); `BN_GonderilenHavale` (14); `KS_Tahsil` (12) |
    | eTic·DBMob | 17.7% | 10 | `CRK_AliciSatici` (165); `FT_Satis` (66); `FT_SatisIade` (28); `KS_Odeme` (10); `KS_Tahsil` (8); `CRK_Alici` (6); `FT_AlisIade` (3); `BN_GelenHavale` (2) |
    | Ürt·Elitra | 2.5% | 23 | `FT_Satis` (27); `BN_GelenHavale` (20); `SP_VerilenSiparis` (17); `CR_VirmanBorc` (8); `CR_VirmanAlacak` (8); `IR_Alis` (7); `FT_AlisIade` (7); `FT_Alis` (5) |
    | Ürt·Zelmira | 58.5% | 13 | `CRK_Satici` (31); `CRK_Alici` (24); `CR_VirmanBorc` (7); `CRK_Personel` (4); `CR_VirmanAlacak` (3); `CRK_AliciSatici` (3); `KS_Tahsil` (3); `KS_Odeme` (2) |
    | Ürt·Brango | 9.6% | 29 | `FT_Alis` (52); `FT_Satis` (17); `BN_GonderilenHavale` (16); `KS_Odeme` (13); `BN_GelenHavale` (12); `CK_CekCikisCH` (11); `CK_CekGiris` (10); `KS_VirmanBorc` (7) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1.498 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 1 | 2025-12-20 16:11:24 |
| Sip·V1 | siparis | 0 | 2025-02-05 08:10:45 |
| Rest·V2 | restoran | 2 | 2025-11-20 16:07:47 |
| Mezb·V3 | mezbaha | 1 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 286 | 2025-01-02 13:36:44 |
| eTic·Adım | eticaret | 1.472 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 1.640 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 6.874 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 142 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 2.181 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SILINEN.md`</small>
