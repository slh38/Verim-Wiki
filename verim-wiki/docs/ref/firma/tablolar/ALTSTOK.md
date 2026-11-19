# ALTSTOK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant (renk × beden) bazında stok hareketleri — fatura/irsaliye/stok fişi satırlarının varyant kırılımı; varyant mevcudu bu tablodan hesaplanır.

## Açıklama

## Ne işe yarar

Varyantlı ürünlerde (e-ticaret giyim: renk/beden) her belge satırının hangi varyanttan olduğunu tutar. Sadece **V21 (e-ticaret)** yoğun kullanıyor (31.000 kayıt).

```mermaid
graph LR
  S[STOKKART<br/>AltStokSablonu_FID] --> T[ALTSTOKSABLONU]
  T --> B1[ALTSTOKBOYUT1<br/>renk]
  T --> B2[ALTSTOKBOYUT2<br/>beden]
  A[ALTSTOK] --> B1
  A --> B2
  A --> FDT[FATURADT / STOKFISIDT]
  BK[BARKOD<br/>BOYUT1/2_FID] --> B1
```

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_ALTSTOK_After_Insert` | Negatif (geçici) FaturaDT_FID / StokFisiDT_FID'yi gerçek ID'ye çevirip Fatura/İrsaliye/StokFisi bağlarını doldurur; depo transferinde karşı ALTSTOK kaydını oluşturur |
| UPDATE | `TGR_ALTSTOK_After_Update` | Miktar değiştiyse ALTSTOKSIPARIS/ALTSTOKDEPOTALEP karşılanan miktarını ve kendi GIREN/CIKAN'ını günceller |
| UPDATE | `TGR_ALTSTOK_InsteadOf_Update` | UPDATE'i sabit kolon listesiyle satır satır uygular |
| DELETE | `TGR_AltStok_InsteadOf_Delete` | Karşı kaydı (KarsiAltStok_FID) da siler |
| DELETE | `TGR_ALTSTOK_After_Delete` | Sipariş/depo talep karşılamalarını geri alır |

## Varyant mevcudu

`FN$AltStokToplamlariniGetir(@stok, @depo, @bekleyenSiparisDus)`, `__AltStokMevcutlariniGetir(@stok)` (depo × varyant), `FN$VaryantToplamlari`, `__AltStokMiktarHesapla`.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStok_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `BOYUT1_FID` | int | ✓ | 1. boyut (genelde renk ya da beden) → ALTSTOKBOYUT1. | **98.8** |  |  |  |  |  |  |  |  |  |  |
| 3 | `BOYUT2_FID` | int | ✓ | 2. boyut → ALTSTOKBOYUT2. | **98.8** |  |  |  |  |  |  |  |  |  |  |
| 4 | `Fatura_FID` | int | ✓ | Bağlı fatura → FATURA.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **68.1** |  |  |  |  |  |  |  |  |  |  |
| 5 | `Irsaliye_FID` | int | ✓ | Bağlı irsaliye.<br>→ [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | **54.5** |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokFisi_FID` | int | ✓ | Bağlı stok fişi → STOKFISI.<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | 31.9 |  |  |  |  |  |  |  |  |  |  |
| 7 | `StokFisiDT_FID` | int | ✓ | Bağlı stok fişi satırı → STOKFISIDT.<br>→ [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ | 31.9 |  |  |  |  |  |  |  |  |  |  |
| 8 | `FaturaDT_FID` | int | ✓ | Bağlı fatura satırı → FATURADT. Negatif değer = henüz kaydedilmemiş satırın geçici ID'si (trigger gerçek ID'ye çevirir).<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | **68.1** |  |  |  |  |  |  |  |  |  |  |
| 9 | `StokKart_FID` | int | ✓ | Ana stok → STOKKART (AltStokSablonu_FID dolu olan stoklar).<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **99.9** |  |  |  |  |  |  |  |  |  |  |
| 10 | `MIKTARI` | decimal(18,6) | ✓ | Miktar (satırın biriminde). | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 11 | `BIRIMI` | varchar(10) | ✓ | Birim. | **99.6** |  |  |  |  |  |  |  |  |  |  |
| 12 | `Depolar_FID` | int | ✓ | Depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **99.9** |  |  |  |  |  |  |  |  |  |  |
| 13 | `LOKASYON` | varchar(20) | ✓ | Lokasyon. | · |  |  |  |  |  |  |  |  |  |  |
| 14 | `GIRENMIKTAR` | decimal(18,6) | ✓ | Giren (ana birim) — GC_Tipi 1. | **54.2** |  |  |  |  |  |  |  |  |  |  |
| 15 | `CIKANMIKTAR` | decimal(18,6) | ✓ | Çıkan (ana birim) — GC_Tipi 2. | 45.7 |  |  |  |  |  |  |  |  |  |  |
| 16 | `AltStokSablonu_FID` | int | ✓ | Varyant şablonu → ALTSTOKSABLONU.<br>→ [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | **98.3** |  |  |  |  |  |  |  |  |  |  |
| 17 | `AltStokSiparis_FID` | int | ✓ | Sipariş varyant satırı → ALTSTOKSIPARIS.<br>→ [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) _(SQL kodundan)_ | 8.7 |  |  |  |  |  |  |  |  |  |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ | Ana birim çarpanı. | **99.9** |  |  |  |  |  |  |  |  |  |  |
| 19 | `BoyutAdresi` | varchar(20) | ✓ | Boyut kombinasyonunun metin adresi (Boyut1Id+Boyut2Id). | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 20 | `KarsiAltStok_FID` | int | ✓ | Depo transferinde karşı (giriş/çıkış) ALTSTOK kaydı.<br>→ [ALTSTOK](../tablolar/ALTSTOK.md) _(SQL kodundan)_ | 4.9 |  |  |  |  |  |  |  |  |  |  |
| 21 | `Seviye` | smallint | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 22 | `GC_Tipi` | smallint | ✓ | 1 giriş / 2 çıkış. | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 23 | `Fatura_UUID` | varchar(36) | ✓ | Faturaya UUID ile bağlama (SP$FaturaAltStokBilgileriniYaz). | **59.5** |  |  |  |  |  |  |  |  |  |  |
| 24 | `FaturaDT_UUID` | varchar(36) | ✓ | Fatura satırı UUID'si. | **57.3** |  |  |  |  |  |  |  |  |  |  |
| 25 | `Irsaliye_UUID` | varchar(36) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 26 | `StokFisi_UUID` | varchar(36) | ✓ | Stok fişi UUID'si. | 23.7 |  |  |  |  |  |  |  |  |  |  |
| 27 | `StokFisiDT_UUID` | varchar(36) | ✓ | Stok fişi satırı UUID'si. | 23.7 |  |  |  |  |  |  |  |  |  |  |
| 28 | `AltStokDepoTalep_FID` | int | ✓ | → [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md) _(ad kuralından tahmin)_ | · |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md).`FaturaDT_ID` (NO_ACTION)
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md).`StokFisiDT_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `AltStokSiparis_FID` → [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) _(SQL kodundan)_
- `KarsiAltStok_FID` → [ALTSTOK](../tablolar/ALTSTOK.md) _(SQL kodundan)_
- `AltStokDepoTalep_FID` → [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOK"] -->|Fatura_FID| n1["FATURA"]
    n0["ALTSTOK"] -->|Irsaliye_FID| n2["IRSALIYE"]
    n0["ALTSTOK"] -->|StokFisi_FID| n3["STOKFISI"]
    n0["ALTSTOK"] -->|StokFisiDT_FID| n4["STOKFISIDT"]
    n0["ALTSTOK"] -->|FaturaDT_FID| n5["FATURADT"]
    n0["ALTSTOK"] -->|StokKart_FID| n6["STOKKART"]
    n0["ALTSTOK"] -->|Depolar_FID| n7["DEPOLAR"]
    n0["ALTSTOK"] -->|AltStokSablonu_FID| n8["ALTSTOKSABLONU"]
    n0["ALTSTOK"] -->|AltStokSiparis_FID| n9["ALTSTOKSIPARIS"]
    n0["ALTSTOK"] -->|KarsiAltStok_FID| n0["ALTSTOK"]
    n0["ALTSTOK"] -->|AltStokDepoTalep_FID| n10["ALTSTOKDEPOTALEP"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ALTSTOK_After_Delete](../triggerlar/TGR_ALTSTOK_After_Delete.md) | DELETE |  |
| [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md) | INSERT |  |
| [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md) | UPDATE |  |
| [TGR_AltStok_InsteadOf_Delete](../triggerlar/TGR_AltStok_InsteadOf_Delete.md) | DELETE | ✓ |
| [TGR_ALTSTOK_InsteadOf_Update](../triggerlar/TGR_ALTSTOK_InsteadOf_Update.md) | UPDATE | ✓ |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (4):** [__AltStokIslemleri](../prosedurler/__AltStokIslemleri.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (16):** [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md), [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md), [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md), [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md), [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md), [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md), [TGR_AltStok_InsteadOf_Delete](../triggerlar/TGR_AltStok_InsteadOf_Delete.md), [TGR_ALTSTOK_InsteadOf_Update](../triggerlar/TGR_ALTSTOK_InsteadOf_Update.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md), [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md), [__AltStokIslemleri](../prosedurler/__AltStokIslemleri.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

**Okuyanlar (16):** [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [SP$BakimAltStokSiparisToplamlari](../prosedurler/SP$BakimAltStokSiparisToplamlari.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [View_AltStokToplamlari](../viewler/View_AltStokToplamlari.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__ProductSizes](../viewler/__ProductSizes.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOK | CLUSTERED | ✓ | ✓ | AltStok_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStok_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `5828` · max `41625` |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 115 | min `0` · max `26574` |

??? abstract "BOYUT2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 385 | min `0` · max `30299` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.1% | 2371 | min `11` · max `80106` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 54.5% | 1509 | min `59` · max `80420` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 31.9% | 60 | min `58` · max `2937` |

??? abstract "StokFisiDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 31.9% | 112 | min `11520` · max `31743` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.1% | 3458 | min `704865` · max `8478899` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1377 | min `8` · max `301949` |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `1` (4711); `2` (201); `3` (54); `4` (30); `6` (4) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 1 | `Adet` (4996) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 2 | min `1` · max `2` |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 54.2% | 5 | `1` (1622); `2` (188); `3` (54); `4` (30); `6` (3) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.7% | 3 | `1` (3081); `2` (17); `6` (1) |

??? abstract "AltStokSablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.3% | 115 | min `0` · max `26504` |

??? abstract "AltStokSiparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.7% | 865 | min `90002` · max `896164` |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `1` (4996) |

??? abstract "BoyutAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 386 | `26***` (2659); `10***` (1662); `91***` (405); `11***` (146); `19***` (68); `51***` (17); `61***` (13); `41***` (10) |

??? abstract "KarsiAltStok_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.9% | 149 | min `6155` · max `41304` |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2` (3103); `1` (1897) |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.5% | 1508 | `31573DED-AE95-4681-8455-5F1F4B19F284` (253); `16AE4662-B2BB-4A81-BCB9-A2B8D7D0E174` (157); `284494B7-6B6C-4629-8C68-90C695F88087` (106); `5EE96A2B-9A8F-4E7A-8663-4BC4074F6B60` (88); `2331C3C5-2A6F-4143-B0D5-DCDFEBD96598` (52); `9DC15F09-D145-4A95-8BF9-16E14F0335EF` (52); `73B22F6B-327A-4A44-B215-3708ABF10D56` (50); `5B006B35-3045-46E7-9BEB-7D73BBD06B69` (48) |

??? abstract "FaturaDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 57.3% | 2571 | `FB959C04-2AA3-45F2-9A41-0D06880C5E49` (7); `254C042A-AE50-4C71-A143-D9D91E09FD0B` (7); `AB6967F6-080D-4A58-A0AE-048D96BEDDB2` (7); `5A1E340A-270E-4F13-B611-1AF[7 hane]EC` (7); `CEB6F12C-0827-44CE-8172-D9B59755CACA` (7); `28C21F84-3E0B-461A-90CC-3A[10 haneli numara]` (7); `DE898638-19D8-4352-9189-A5332F4B1BC8` (7); `ECA349E0-2099-4087-A006-9151E981FD5C` (7) |

??? abstract "StokFisi_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.7% | 60 | `682D767B-1CF1-47F1-BFEA-B68FD3A1A9B5` (26); `FAF65DA8-428D-4608-8777-59ACA5E87FE1` (16); `D20B1E7F-E66A-47D7-AECD-F2A6A448166F` (11); `466FD353-0FA8-4B03-AAEA-45046ED262E5` (7); `5A037999-83A0-4EA8-AB9B-D20976CDA2EC` (7); `39D6312E-3087-4E39-91AD-54D120EB1B25` (6); `[7 hane]A-2B37-4A46-B8D7-D78D[7 hane]D` (6); `FC570C78-43A6-47E1-B916-9ADA45E7FA7C` (5) |

??? abstract "StokFisiDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.7% | 116 | `2C69CC7C-50ED-4186-8FE1-FDAB74B6877B` (7); `48CDC1C5-9579-4DDA-A2DB-B8FBF6008B7F` (5); `C0F47831-F4AF-4B9D-B699-78FE51EB1AC9` (5); `7B3F6720-D36C-4CEE-BE5B-[7 hane]C311D` (5); `10C7ECA1-B964-42E2-809F-6E119C981C7F` (5); `DE03DA49-E222-4E9E-A797-2B0A[8 hane]` (4); `[8 hane]-9350-4C5C-9C10-3E338DF2AE91` (3); `[8 hane]-7A57-4077-A7F5-262FDEE1E99F` (3) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 31.468 | 2026-10-20 07:35:03 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:06 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:09 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:36 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:04 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:26 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:34 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:15 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOK.md`</small>
