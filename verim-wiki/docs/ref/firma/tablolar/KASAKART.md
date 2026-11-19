# KASAKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa kartı — kasa kodu/adı, dövizi, toplam giren/çıkan (KASAISLEM trigger'ı artımlı tutar) ve bakiye (hesaplanan).

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_KASAKART_InsteadOf_Update` 🟦 | Döviz değiştiyse GIREN/CIKAN'ı View_KasaBakiyeleri'nden **yeni dövizdeki** hareketlerle yeniden hesaplar; değişmediyse gelen GIREN/CIKAN'ı yazar (NULL gelirse 0) |

🟧 `__KasaKartSil`: kasa taksit planı, plasiyer, hareket, fiş, çek bordrosu veya banka işleminde kullanılıyorsa silmeye izin vermez.

## Bilinen sorunlar

1. UPDATE'te uygulama GIREN/CIKAN'ı NULL gönderirse toplam 0'a düşer (instead-of trigger gelen değeri yazar).
2. Bakiye kasa dövizi dışındaki hareketleri içermez.

## Açık sorular

- Restoranda (Altın) kasa hiç boşaltılmamış: GIREN 17,2 milyon, CIKAN 0. Gün sonu kasa devri/bankaya yatırma sisteme girilmiyor mu?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KasaKart_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KASAKODU` | varchar(20) | ✓ | Kasa kodu ('K01', '00001'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `KASAADI` | varchar(30) | ✓ | Kasa adı ('MERKEZ KASA', 'NAKİT', 'USD KASA'). Mezbahada plasiyer adını taşıyan kasa var (maskeli).<br>**restoran:** 'NAKİT' — tek nakit kasası.<br>**eticaret:** Mağaza bazlı nakit kasaları ('… NAKİT SATIŞ'). | **80.0** | **100.0** | **100.0** | **100.0** | **100.0** | **66.7** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `PARABIRIMI` | varchar(5) | ✓ | Kasa dövizi. Farklı dövizli KASAISLEM kasa toplamına yazılmaz. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama. | **80.0** | **100.0** | · | **100.0** | **100.0** | · | **100.0** | 33.3 | 33.3 | · | **66.7** |
| 6 | `GIREN` | decimal(18,6) | ✓ | Toplam giriş — KASAISLEM.BORC toplamı (trigger). | **60.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `CIKAN` | decimal(18,6) | ✓ | Toplam çıkış — KASAISLEM.ALACAK toplamı (trigger). | **80.0** | · | **50.0** | · | **50.0** | **100.0** | **100.0** | **66.7** | **100.0** | **66.7** | **100.0** |
| 8 | `IslemKodu` | varchar(25) | ✓ | 'Kasa' (V21). | 40.0 | · | · | · | · | · | · | · | 33.3 | **66.7** | · |
| 9 | `OzelKod_FID` | int | ✓ | Özel kod.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **80.0** | · | 25.0 | · | · | · | · | · | · | · | · |
| 10 | `BAKIYE` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN: GIREN − CIKAN. | **80.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **66.7** |
| 11 | `MUHASEBEKODU` | varchar(25) | ✓ | Muhasebe hesap kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 12 | `HesapPlani_FID` | int | ✓ | Hesap planı (V1).<br>→ [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | **50.0** | · | · | · | · | 33.3 | · | · | · |
| 13 | `DurumKodu` | varchar(25) | ✓ | Aktif / Pasif. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 14 | `YazarKasaEnt` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 15 | `KasaAktarim` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (14):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`KasaKart_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`KasaKart_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`KasaKart_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`DevirKasaKart_FID`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md).`DevirKasaKart_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`KasaKart_FID`
- [KASAFISI](../tablolar/KASAFISI.md).`KasaKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`KarsiKasaKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`KasaKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`KarsiKasaKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`KasaKart_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`KasaKart_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`KasaKart_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`KasaKart_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KASAKART"] -->|OzelKod_FID| n1["OZELLIST"]
    n0["KASAKART"] -->|HesapPlani_FID| n2["HESAPPLANI"]
    n3["BANKAISLEM"] -->|KasaKart_FID| n0["KASAKART"]
    n4["BANKAISLEM_DEL"] -->|KasaKart_FID| n0["KASAKART"]
    n5["CEKBORDRO"] -->|KasaKart_FID| n0["KASAKART"]
    n6["CEKBORDRO_DEL"] -->|KasaKart_FID| n0["KASAKART"]
    n7["CEKBORDRODT"] -->|DevirKasaKart_FID| n0["KASAKART"]
    n8["CEKBORDRODT_DEL"] -->|DevirKasaKart_FID| n0["KASAKART"]
    n9["KASAFISI"] -->|KasaKart_FID| n0["KASAKART"]
    n10["KASAISLEM"] -->|KasaKart_FID| n0["KASAKART"]
    n10["KASAISLEM"] -->|KarsiKasaKart_FID| n0["KASAKART"]
    n11["KASAISLEM_DEL"] -->|KasaKart_FID| n0["KASAKART"]
    n11["KASAISLEM_DEL"] -->|KarsiKasaKart_FID| n0["KASAKART"]
    n12["PLASIYER"] -->|KasaKart_FID| n0["KASAKART"]
    n13["TAKSITPLANI"] -->|KasaKart_FID| n0["KASAKART"]
    n14["TAKSITPLANI_DEL"] -->|KasaKart_FID| n0["KASAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_KASAKART_InsteadOf_Update](../triggerlar/TGR_KASAKART_InsteadOf_Update.md) | UPDATE | ✓ |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (6):** [SP$BakimKasaKartToplamlari](../prosedurler/SP$BakimKasaKartToplamlari.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_KASAKART_InsteadOf_Update](../triggerlar/TGR_KASAKART_InsteadOf_Update.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

**Okuyanlar (3):** [KASAKART](../tablolar/KASAKART.md), [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KASAKART | CLUSTERED | ✓ | ✓ | KasaKart_ID |  |
| PK__KASAKRT__8A62CFB31F98B2C1 | CLUSTERED | ✓ | ✓ | KasaKart_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KasaKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | min `1` · max `5` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `6` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `4` |
    | Ürt·Zelmira | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Brango | 100.0% | 3 | min `1` · max `3` |

??? abstract "KASAKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `sen` (1); `K04` (1); `K03` (1); `K02` (1); `K01` (1) |
    | Rest·Altın | 100.0% | 1 | `00001` (1) |
    | Sip·V1 | 100.0% | 4 | `00004` (1); `00003` (1); `00002` (1); `00001` (1) |
    | Rest·V2 | 100.0% | 1 | `01` (1) |
    | Mezb·V3 | 100.0% | 2 | `0001` (1); `00001` (1) |
    | Topt·V8 | 100.0% | 3 | `00003` (1); `00002` (1); `00001` (1) |
    | eTic·Adım | 100.0% | 1 | `00001` (1) |
    | eTic·DBMob | 100.0% | 3 | `00003` (1); `00002` (1); `00001` (1) |
    | Ürt·Elitra | 100.0% | 3 | `K02` (1); `K03` (1); `K01` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `03` (1); `K02` (1); `00001` (1) |
    | Ürt·Brango | 100.0% | 3 | `00002` (1); `0003` (1); `00001` (1) |

??? abstract "KASAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.0% | 4 | `YA*** NA*** SA***` (1); `KA***` (1); `ME*** KA***` (1); `PE*** NA*** SA*** KA***` (1) |
    | Rest·Altın | 100.0% | 1 | `NA***` (1) |
    | Sip·V1 | 100.0% | 4 | `Bİ*** KA***` (1); `US*** KA***` (1); `EU*** KA***` (1); `ME*** KA***` (1) |
    | Rest·V2 | 100.0% | 1 | `NA***` (1) |
    | Mezb·V3 | 100.0% | 2 | `PL*** ME*** KA***` (1); `Me*** Ka***` (1) |
    | Topt·V8 | 66.7% | 2 | `KA***` (1); `ME*** KA***` (1) |
    | eTic·Adım | 100.0% | 1 | `NA***` (1) |
    | eTic·DBMob | 100.0% | 3 | `GA*** BA*** Nİ*** ŞH***` (1); `ŞU*** KA***` (1); `ME*** KA***` (1) |
    | Ürt·Elitra | 100.0% | 3 | `Eu*** Ka***` (1); `Do*** Ka***` (1); `Me*** Ka***` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `EU*** KA***` (1); `DO*** KA***` (1); `ME*** KA***` (1) |
    | Ürt·Brango | 100.0% | 3 | `EU*** KA***` (1); `DO*** KA***` (1); `ME*** KA***` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5) |
    | Rest·Altın | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 100.0% | 3 | `TL` (2); `$` (1); `€` (1) |
    | Rest·V2 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 1 | `TL` (3) |
    | eTic·Adım | 100.0% | 1 | `TL` (1) |
    | eTic·DBMob | 100.0% | 1 | `TL` (3) |
    | Ürt·Elitra | 100.0% | 3 | `€` (1); `$` (1); `TL` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `€` (1); `$` (1); `TL` (1) |
    | Ürt·Brango | 100.0% | 3 | `€` (1); `$` (1); `TL` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.0% | 4 | `YAKUT NAKİT SATIŞ` (1); `KASA2` (1); `MERKEZ KASA` (1); `PERAKENDE NAKİT SATIŞ KASA` (1) |
    | Rest·Altın | 100.0% | 1 | `NAKİT` (1) |
    | Rest·V2 | 100.0% | 1 | `NAKİT` (1) |
    | Mezb·V3 | 100.0% | 2 | `PLASİYER MEHMET KASA` (1); `Merkez Kasa` (1) |
    | eTic·Adım | 100.0% | 1 | `NAKİT` (1) |
    | eTic·DBMob | 33.3% | 1 | `ŞUBE KASA` (1) |
    | Ürt·Elitra | 33.3% | 1 | `Firmanın Merkez Kasasıdır` (1) |
    | Ürt·Brango | 66.7% | 2 | `EURO KASA` (1); `DOLAR KASA` (1) |

??? abstract "GIREN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 60.0% | 3 | `1396114.83` (1); `212343.26` (1); `2344658.476997` (1) |
    | Rest·Altın | 100.0% | 1 | `17199073.13` (1) |
    | Sip·V1 | 100.0% | 4 | `1000` (1); `159` (1); `1590` (1); `1764840.1` (1) |
    | Rest·V2 | 100.0% | 1 | `11873586.51` (1) |
    | Mezb·V3 | 100.0% | 2 | `2250` (1); `17356` (1) |
    | Topt·V8 | 100.0% | 3 | `9995.44` (1); `16210` (1); `1592412.6` (1) |
    | eTic·Adım | 100.0% | 1 | `14561454.46` (1) |
    | eTic·DBMob | 100.0% | 3 | `10500` (1); `638734` (1); `3091555.14` (1) |
    | Ürt·Elitra | 100.0% | 3 | `55553` (1); `167460` (1); `14353385` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `380145.58` (1); `282730` (1); `169350` (1) |
    | Ürt·Brango | 100.0% | 3 | `43100` (1); `351560` (1); `73462223.599` (1) |

??? abstract "CIKAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.0% | 4 | `1395161.94` (1); `31053.49` (1); `42900662.654` (1); `2341873.49` (1) |
    | Sip·V1 | 50.0% | 2 | `3` (1); `11866.1` (1) |
    | Mezb·V3 | 50.0% | 1 | `5200` (1) |
    | Topt·V8 | 100.0% | 3 | `142895.2` (1); `14053.4` (1); `3104165.56` (1) |
    | eTic·Adım | 100.0% | 1 | `13931452.43` (1) |
    | eTic·DBMob | 66.7% | 2 | `4308179.58` (1); `8567351.26` (1) |
    | Ürt·Elitra | 100.0% | 3 | `53650` (1); `138860` (1); `17690206.139999` (1) |
    | Ürt·Zelmira | 66.7% | 2 | `600` (1); `19093242.32` (1) |
    | Ürt·Brango | 100.0% | 3 | `43100` (1); `343160` (1); `73206936.196` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.0% | 1 | `Kasa` (2) |
    | Ürt·Elitra | 33.3% | 1 | `Kasa` (1) |
    | Ürt·Zelmira | 66.7% | 1 | `Kasa` (2) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.0% | 3 | min `41996` · max `42131` |
    | Sip·V1 | 25.0% | 1 | min `267` · max `267` |

??? abstract "BAKIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.0% | 4 | `952.89` (1); `-31053.49` (1); `-42688319.394` (1); `2784.986997` (1) |
    | Rest·Altın | 100.0% | 1 | `17199073.13` (1) |
    | Sip·V1 | 100.0% | 4 | `997` (1); `159` (1); `1590` (1); `1752974` (1) |
    | Rest·V2 | 100.0% | 1 | `11873586.51` (1) |
    | Mezb·V3 | 100.0% | 2 | `2250` (1); `12156` (1) |
    | Topt·V8 | 100.0% | 3 | `-132899.76` (1); `2156.6` (1); `-1511752.96` (1) |
    | eTic·Adım | 100.0% | 1 | `630002.03` (1) |
    | eTic·DBMob | 100.0% | 3 | `10500` (1); `-3669445.58` (1); `-5475796.12` (1) |
    | Ürt·Elitra | 100.0% | 3 | `1903` (1); `28600` (1); `-3336821.139999` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `380145.58` (1); `282130` (1); `-18923892.32` (1) |
    | Ürt·Brango | 66.7% | 2 | `8400` (1); `255287.403` (1) |

??? abstract "HesapPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 33.3% | 1 | min `10` · max `10` |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Aktif` (5) |
    | Rest·Altın | 100.0% | 1 | `Aktif` (1) |
    | Sip·V1 | 100.0% | 2 | `Aktif` (3); `Pasif` (1) |
    | Rest·V2 | 100.0% | 1 | `Aktif` (1) |
    | Mezb·V3 | 100.0% | 1 | `Aktif` (2) |
    | Topt·V8 | 100.0% | 1 | `Aktif` (3) |
    | eTic·Adım | 100.0% | 1 | `Aktif` (1) |
    | eTic·DBMob | 100.0% | 1 | `Aktif` (3) |
    | Ürt·Elitra | 100.0% | 1 | `Aktif` (3) |
    | Ürt·Zelmira | 100.0% | 1 | `Aktif` (3) |
    | Ürt·Brango | 100.0% | 1 | `Aktif` (3) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 5 | 2026-10-20 07:36:16 |
| Rest·Altın | restoran | 1 | 2026-11-04 17:03:38 |
| Sip·V1 | siparis | 4 | 2026-10-13 12:29:10 |
| Rest·V2 | restoran | 1 | 2026-10-13 12:30:02 |
| Mezb·V3 | mezbaha | 2 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 3 | 2026-10-13 12:32:25 |
| eTic·Adım | eticaret | 1 | 2026-10-17 12:38:27 |
| eTic·DBMob | eticaret | 3 | 2026-08-24 14:52:21 |
| Ürt·Elitra | uretim | 3 | 2026-09-22 10:06:53 |
| Ürt·Zelmira | uretim | 3 | 2026-03-30 09:30:28 |
| Ürt·Brango | uretim | 3 | 2026-11-11 10:37:33 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KASAKART.md`</small>
