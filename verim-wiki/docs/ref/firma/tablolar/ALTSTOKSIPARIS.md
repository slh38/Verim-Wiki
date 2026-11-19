# ALTSTOKSIPARIS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırının varyant (renk/beden) kırılımı — miktar, karşılanan, kalan, bekleyen.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokSiparis_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `BOYUT1_FID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 3 | `BOYUT2_FID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 5 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 7 | `MIKTARI` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 8 | `BIRIMI` | varchar(10) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 9 | `KARSILANAN` | decimal(18,6) | ✓ |  | 0.8 |  |  |  |  |  |  |  |  |  |  |
| 10 | `KALAN` hesaplanan | decimal(19,6) | ✓ |  | **99.2** |  |  |  |  |  |  |  |  |  |  |
| 11 | `BEKLEYEN` | decimal(18,6) | ✓ |  | **96.7** |  |  |  |  |  |  |  |  |  |  |
| 12 | `HAZIR` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 13 | `HAZIRMIKTAR` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 14 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | **99.8** |  |  |  |  |  |  |  |  |  |  |
| 15 | `WebAltStokSiparis_ID` | int | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 16 | `REFCARP` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 17 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 18 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 19 | `BoyutAdresi` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 20 | `GC_Tipi` | smallint | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 21 | `WebAltStokTeklif_ID` | int | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 22 | `Siparis_UUID` | varchar(36) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 23 | `SiparisDT_UUID` | varchar(36) | ✓ |  | **96.7** |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md).`SiparisDT_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`AltStokSiparis_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKSIPARIS"] -->|Siparis_FID| n1["SIPARIS"]
    n0["ALTSTOKSIPARIS"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["ALTSTOKSIPARIS"] -->|StokKart_FID| n3["STOKKART"]
    n0["ALTSTOKSIPARIS"] -->|AltStokSablonu_FID| n4["ALTSTOKSABLONU"]
    n5["ALTSTOK"] -->|AltStokSiparis_FID| n0["ALTSTOKSIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ALTSTOKSIPARIS_After_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_After_Delete.md) | DELETE |  |
| [TGR_ALTSTOKSIPARIS_After_Insert](../triggerlar/TGR_ALTSTOKSIPARIS_After_Insert.md) | INSERT |  |
| [TGR_ALTSTOKSIPARIS_After_Update](../triggerlar/TGR_ALTSTOKSIPARIS_After_Update.md) | UPDATE |  |
| [TGR_ALTSTOKSIPARIS_InsteadOf_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Delete.md) | DELETE | ✓ |
| [TGR_ALTSTOKSIPARIS_InsteadOf_Update](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Update.md) | UPDATE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (9):** [SP$BakimAltStokSiparisToplamlari](../prosedurler/SP$BakimAltStokSiparisToplamlari.md), [TGR_ALTSTOKSIPARIS_After_Insert](../triggerlar/TGR_ALTSTOKSIPARIS_After_Insert.md), [TGR_ALTSTOKSIPARIS_After_Update](../triggerlar/TGR_ALTSTOKSIPARIS_After_Update.md), [TGR_ALTSTOKSIPARIS_InsteadOf_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Delete.md), [TGR_ALTSTOKSIPARIS_InsteadOf_Update](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Update.md), [TGR_ALTSTOK_After_Delete](../triggerlar/TGR_ALTSTOK_After_Delete.md), [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md), [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md)

**Okuyanlar (10):** [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md), [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md), [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md), [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKSIPARIS | CLUSTERED | ✓ | ✓ | AltStokSiparis_ID |  |
| PK__ALTSTOKSIPARIS | CLUSTERED | ✓ | ✓ | AltStokSiparis_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokSiparis_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2877 | min `90002` · max `95942` |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 92 | min `1041` · max `26571` |

??? abstract "BOYUT2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 313 | min `1045` · max `30284` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2788 | min `834878` · max `896164` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2876 | min `848281` · max `913967` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1123 | min `230902` · max `301934` |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `1` (2865); `2` (12) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (2877) |

??? abstract "KARSILANAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.8% | 1 | `1` (22) |

??? abstract "KALAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.2% | 2 | `1` (2843); `2` (12) |

??? abstract "BEKLEYEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.7% | 2 | `1` (2769); `2` (12) |

??? abstract "AltStokSablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 92 | min `0` · max `26501` |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (2877) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `1` (2865); `2` (12) |

??? abstract "BoyutAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 313 | `10***` (1368); `26***` (1188); `91***` (149); `41***` (55); `51***` (32); `19***` (26); `11***` (22); `17***` (19) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (2877) |

??? abstract "Siparis_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2794 | `961e3806-fbce-4d20-ad23-6cbd35c19d6b` (4); `3c02e47c-015d-49f1-9e0f-591915e009de` (4); `4b2d8491-df7c-4347-8278-d59720e65569` (3); `e07a20a6-c1b3-42d4-9a8d-2c1798cac388` (3); `e241ce3a-d3b5-4cd5-ad70-8a2e50ce444b` (3); `48d2391f-afdb-4a6e-bda0-def28f6c109e` (3); `31c86cd6-fe52-4863-ad9e-feb028f368af` (3); `0e96be8e-f0d0-4e6a-9555-31140d86e419` (3) |

??? abstract "SiparisDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.7% | 2781 | `5a2ed9bf-82d0-4821-bb18-6c42ef50bad2` (1); `4adbadf0-326d-4953-860b-1552a913ea3d` (1); `92c93d7d-e082-48fc-b15e-9bf9bb330520` (1); `9bef4a5d-8286-4896-a191-a2deca1acf53` (1); `b75a3a80-c522-46d6-9aba-1e76d9ad6c80` (1); `6ae6438d-cd1b-48b6-a64f-cf01272b219f` (1); `f3006bd5-10c2-44c1-8016-aed5a81a60cc` (1); `1be0454d-4cec-4646-98d3-ef[7 hane]f30` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2.877 | 2026-10-20 07:35:19 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:25 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:54 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:10 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:10 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:55 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:33 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:37 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKSIPARIS.md`</small>
