# MUHHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebeye aktarılmayı bekleyen belge hareketleri: her finans/fatura belgesi için yevmiye karşılığı borç/alacak satırları (Kasa, Banka, Cari, Stok, Kdv tarafları). Masaüstü uygulama yazar; veritabanında yazan nesne yok, yalnız fatura ve çek silme trigger'ları siler. MuhasebeKodu ve MuhFisiDT_FID boş, hiçbiri fişe dönüşmemiş. Altın 16 (2021 deneme kayıtları), V1 131, V8 10.

## Açıklama

## Not

Her belge çift taraflı yazılır. Kasadan tahsilatta `Kasa` borç + `Cari` alacak; kasadan bankaya yatırmada `Kasa` alacak + `Banka` borç; satış faturasında `Cari`, `Stok`, `Kdv`. Yazan nesne veritabanında yok; kayıtlar masaüstü uygulamanın muhasebe entegrasyonundan geliyor.

Kayıt sayısı çok az (V1 131, V21 0), yani "muhasebeleştir" adımı müşterilerde rutin kullanılmıyor. Satırların hiçbiri fişe dönüşmemiş (`MuhFisiDT_FID` boş). Altın'daki 16 kayıt 2021 tarihli deneme kayıtları (evrak no 'eqwe1').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhHareket_ID` 🔑 identity | int |  | Birincil anahtar. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 2 | `Turu` | varchar(50) | ✓ | Hareketin tarafı: 'Kasa', 'Banka', 'Cari', 'Stok', 'Kdv', 'BankaIslem', 'CekSenetler'. Kart_FID'in hangi tabloya ait olduğunu belirler. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 3 | `MuhasebeKodu` | varchar(50) | ✓ | Eşleşen muhasebe hesap kodu. Veride hep boş, çünkü hesap eşlemesi (MUHBAGLANTISI) tanımlı değil. |  | · | · |  |  | · |  |  | · |  | · |
| 4 | `Aciklama` | varchar(100) | ✓ | Belge açıklaması. V1'de fatura seri/no ('KYS…/00065-…'), V8'de 'TRF…', Altın'da tarih ve not. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 5 | `Borc` | decimal(18,6) | ✓ | Hareket borcu (TL). |  | **50.0** | **50.4** |  |  | 20.0 |  |  | **50.0** |  | 45.8 |
| 6 | `Alacak` | decimal(18,6) | ✓ | Hareket alacağı (TL). |  | **50.0** | 49.6 |  |  | **80.0** |  |  | **50.0** |  | **54.2** |
| 7 | `IslemKodu` | varchar(25) | ✓ | Kaynak belge işlem kodu. Altın: KS_TaksitTahsilat, KS_BankayaYatan, BN_GonderilenHavale, CK_…; V1: FT_Satis, FT_Alis; V8: FT_Satis. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 8 | `MuhasebeIslemKodu` | varchar(25) | ✓ | Oluşacak muhasebe fişi türü; veride hep 'MH_MahsupFisi'. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 9 | `Belge_FID` | int | ✓ | Kaynak belge ID'si; IslemKodu'na göre KASAISLEM, BANKAISLEM, FATURA, CEKBORDRO… |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 10 | `Kart_FID` | int | ✓ | Taraf kartı (Turu'na göre KASAKART, BANKAKART, CARIKART, STOKKART); 0 = karttan bağımsız satır. |  | **81.2** | **100.0** |  |  | **100.0** |  |  | **98.0** |  | **100.0** |
| 11 | `Tarih` | datetime | ✓ | Belge tarihi. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 12 | `BelgeDT_FID` | int | ✓ | Kaynak belge satırı (faturada FATURADT_ID; kasa virmanında karşı kayıt ID'si); 0 = başlık düzeyi.<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  | 31.2 | **88.5** |  |  | **80.0** |  |  | **62.0** |  | 25.0 |
| 13 | `MuhFisiDT_FID` | int | ✓ | Aktarıldığı muhasebe fişi satırı. Veride hep boş.<br>→ [MUHFISIDT](../tablolar/MUHFISIDT.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · |  |  | · |  | · |
| 14 | `KimlikKodu` hesaplanan | varchar(64) | ✓ | Benzersiz hareket kimliği: '&lt;önek&gt;_&lt;belge id&gt;.&lt;sıra&gt;' ('KS_16.1', 'FT_….3'). Önek = işlem kodunun ilk iki harfi. |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 15 | `Muhasebe` | varchar(2) | ✓ | Aktarım durumu işareti (boş). |  | · | · |  |  | · |  |  | · |  | · |
| 16 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | · |  |  | · |  |  | · |  | 25.0 |
| 17 | `EvrakNo` | varchar(20) | ✓ | Evrak no (yalnız Altın deneme kaydında dolu). |  | 12.5 | · |  |  | · |  |  | · |  | 16.7 |
| 18 | `EvrakSeriNo` | varchar(20) | ✓ | Evrak seri no. |  | 12.5 | · |  |  | · |  |  | · |  | 16.7 |
| 19 | `BelgeParaBirimi` | varchar(10) | ✓ | Belge dövizi ('TL', '$'). |  | **100.0** | **100.0** |  |  | **100.0** |  |  | **100.0** |  | **100.0** |
| 20 | `BelgeIslemKuru` | decimal(18,6) | ✓ | İşlem kuru. |  | **75.0** | 12.2 |  |  | · |  |  | 4.0 |  | 16.7 |
| 21 | `DovizBorc` | decimal(18,6) | ✓ | Belge dövizinde borç. |  | **50.0** | **50.4** |  |  | 20.0 |  |  | **50.0** |  | 45.8 |
| 22 | `DovizAlacak` | decimal(18,6) | ✓ | Belge dövizinde alacak. |  | **50.0** | 49.6 |  |  | **80.0** |  |  | **50.0** |  | **54.2** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Belge_FID` → ❓ _hedef bulunamadı_
- `Kart_FID` → ❓ _hedef bulunamadı_
- `BelgeDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `MuhFisiDT_FID` → [MUHFISIDT](../tablolar/MUHFISIDT.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHHAREKET"] -->|BelgeDT_FID| n1["FATURADT"]
    n0["MUHHAREKET"] -->|MuhFisiDT_FID| n2["MUHFISIDT"]
    n0["MUHHAREKET"] -->|OzelKod_FID| n3["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md), [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md)

**Okuyanlar (1):** [MUHHAREKET](../tablolar/MUHHAREKET.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUHHAREKET | CLUSTERED | ✓ | ✓ | MuhHareket_ID |  |
| PK_MUHHAREKET | CLUSTERED | ✓ | ✓ | MuhHareket_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "MuhHareket_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 16 | min `1` · max `1014` |
    | Sip·V1 | 100.0% | 131 | min `1` · max `131` |
    | Topt·V8 | 100.0% | 10 | min `1` · max `10` |
    | Ürt·Elitra | 100.0% | 50 | min `1` · max `52` |
    | Ürt·Brango | 100.0% | 24 | min `1` · max `24` |

??? abstract "Turu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 5 | `Banka` (5); `Kasa` (5); `Cari` (4); `CekSenetler` (1); `BankaIslem` (1) |
    | Sip·V1 | 100.0% | 2 | `Stok` (116); `Cari` (15) |
    | Topt·V8 | 100.0% | 3 | `Kdv` (4); `Stok` (4); `Cari` (2) |
    | Ürt·Elitra | 100.0% | 6 | `Banka` (34); `Cari` (11); `Kasa` (2); `Stok` (1); `BankaIslem` (1); `Hizmet` (1) |
    | Ürt·Brango | 100.0% | 3 | `Banka` (13); `Cari` (9); `Kasa` (2) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 12 | `00001-27.02.2021 -` (2); `TÖ[8 hane]/00002-04.03.2021-TEST CARİ DOLAR` (2); `BY[8 hane]/00001-27.02.2021-DOLAR BANKASI` (2); `00002-27.02.2021-TEST CARİ DOLAR` (2); `11 - G-İAS/00001-TEST CARİ DOLAR - 30.03.2021` (1); `G-İAS/00001-TEST CARİ DOLAR` (1); `eqwe1 - G-BSİ/00002-DOLAR BANKASI - 15.04.2021` (1); `G-BSİ/00002-DOLAR BANKASI` (1) |
    | Sip·V1 | 100.0% | 15 | `KYS[7 hane]/00065-20.03.2025-SÜSLER YATAK KAYSERİ` (54); `KYS[7 hane]/02006-20.03.2025-SELLORA MOB SAN TİC LTD ŞTİ` (14); `KYS[7 hane]/03226-29.04.2025-HALİL HAMEŞ` (10); `KYS[7 hane]/02158-25.03.2025-SÜLEYMAN HİLMİ KARAÇOMAK` (9); `KYS[7 hane]/01209-22.02.2025-REMZİ YÖRÜK` (8); `KYS[7 hane]/00001-05.01.2025-HİLAL DAY.TÜK.MAM.TİC.VE SAN.LTD…` (6); `KYS[7 hane]/02105-24.03.2025-BÜŞRA PAZARLAMA TİCARET LTD.ŞTİ.` (6); `KYS[7 hane]/02826-17.04.2025-YILMAZ IŞIK DAY TÜK MAD KUYUM SA…` (4) |
    | Topt·V8 | 100.0% | 2 | `TRF[13 hane]-04.06.2024-KARSU TEKSTİL SANAYİ VE TİCARET …` (5); `TRF[13 hane]-12.02.2024-AVON İŞ GÜVENLİĞİ MALZ. SAN. TİC…` (5) |
    | Ürt·Elitra | 100.0% | 40 | `ELT-013-00/02054-14.10.2026 -` (2); `ELT-013-00/00314-10.03.2026-MONDİAL MOBİLYA DIŞ TİC.SAN.VE L…` (2); `ELT-013-00/00676-01.10.2026 -` (2); `ELT-013-00/00533 Fatura GIB[13 hane]-28.07.2026 - GIB202…` (2); `ELT-013-00/00293-15.04.2026 -` (2); `HAF[13 hane]-07.05.2026-ASIR EKMEK HAYATİ ARSLAN VE ORT.` (2); `ELT-013-00/00019-08.04.2026-MUSTAFA ÇANTAOĞLU TL` (2); `ELT-013-00/00043-03.03.2026 -` (2) |
    | Ürt·Brango | 100.0% | 15 | `[7 hane] - FİS[7 hane]/00055-ZIRHSAN METAL AŞ-YENİ SAC HESABI …` (3); `FİS[7 hane]/00227-07.05.2026-102.02.06-102.02.01 - HESAPLAR A…` (2); `FİS[7 hane]/00066-13.08.2026-İHSAN AKSU DENİZBANK LEASING HES…` (2); `FİS[7 hane]/02479-29.09.2026 - OKTAY KOÇER VERİLEN` (2); `FİS[7 hane]/02388-14.09.2026 - 41K3554 PİKAP TRAFİK CEZA ÖDEM…` (2); `FİS[7 hane]/01527-25.06.2026 - GÖNDERİLEN HAVALE` (2); `FİS[7 hane]/00836 Fatura FİS[7 hane]/01028-18.06.2026-MUHTELİF…` (2); `FİS[7 hane]/00351-22.05.2026 - HAFİZE YILMAZ GELEN HAVALE` (2) |

??? abstract "Borc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 7 | `8930.53` (2); `851.39` (1); `40865.67` (1); `1275.79` (1); `115.3` (1); `11248.2` (1); `807.1` (1) |
    | Sip·V1 | 50.4% | 57 | `5797` (3); `5482` (3); `3155` (2); `3797` (2); `2555` (2); `9934` (2); `5404` (2); `44350` (1) |
    | Topt·V8 | 20.0% | 2 | `59712.84` (1); `29563.8` (1) |
    | Ürt·Elitra | 50.0% | 25 | `3173` (1); `74500` (1); `39416.41` (1); `45000` (1); `16508.49` (1); `24500` (1); `315` (1); `210143.3` (1) |
    | Ürt·Brango | 45.8% | 11 | `665000` (1); `55097.8` (1); `50000` (1); `45000000` (1); `1557.5` (1); `6974025` (1); `2500` (1); `300000` (1) |

??? abstract "Alacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 7 | `8930.53` (2); `866.78` (1); `40865.67` (1); `1275.79` (1); `115.3` (1); `11248.2` (1); `807.1` (1) |
    | Sip·V1 | 49.6% | 63 | `55500` (2); `35900` (2); `24600` (1); `19750` (1); `168000` (1); `21800` (1); `16600` (1); `264750` (1) |
    | Topt·V8 | 80.0% | 8 | `5385.6` (1); `26928` (1); `4566.54` (1); `22832.7` (1); `1527` (1); `7635` (1); `3400.3` (1); `17001.5` (1) |
    | Ürt·Elitra | 50.0% | 25 | `3173` (1); `74500` (1); `39416.41` (1); `45000` (1); `16508.49` (1); `24500` (1); `315` (1); `210143.3` (1) |
    | Ürt·Brango | 54.2% | 11 | `15000000` (3); `665000` (1); `55097.8` (1); `50000` (1); `1557.5` (1); `6974025` (1); `2500` (1); `300000` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 8 | `CK_IadeAlinanSenet` (2); `CK_BankadanSenetIade` (2); `BN_BankaIslemi` (2); `BN_GonderilenHavale` (2); `KS_VirmanBorc` (2); `KS_TaksitOdeme` (2); `KS_BankayaYatan` (2); `KS_TaksitTahsilat` (2) |
    | Sip·V1 | 100.0% | 2 | `FT_Satis` (76); `FT_Alis` (55) |
    | Topt·V8 | 100.0% | 1 | `FT_Satis` (10) |
    | Ürt·Elitra | 100.0% | 9 | `BN_VirmanBorc` (26); `BN_GonderilenHavale` (8); `BN_GelenHavale` (4); `CR_CariVirmanIslemi` (2); `FT_Satis` (2); `BN_BankaIslemi` (2); `FT_Alis` (2); `KS_BankadanCekilen` (2) |
    | Ürt·Brango | 100.0% | 7 | `BN_GonderilenHavale` (10); `CK_CekCikisCH` (4); `BN_VirmanBorc` (2); `KS_Tahsil` (2); `KS_Odeme` (2); `BN_GelenHavale` (2); `CK_CekTahsilBanka` (2) |

??? abstract "MuhasebeIslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `MH_MahsupFisi` (16) |
    | Sip·V1 | 100.0% | 1 | `MH_MahsupFisi` (131) |
    | Topt·V8 | 100.0% | 1 | `MH_MahsupFisi` (10) |
    | Ürt·Elitra | 100.0% | 2 | `MH_MahsupFisi` (48); `MH_TediyeFisi` (2) |
    | Ürt·Brango | 100.0% | 3 | `MH_MahsupFisi` (20); `MH_TahsilFisi` (2); `MH_TediyeFisi` (2) |

??? abstract "Belge_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 7 | min `4` · max `69` |
    | Sip·V1 | 100.0% | 15 | min `1` · max `9631` |
    | Topt·V8 | 100.0% | 2 | min `1389` · max `2417` |
    | Ürt·Elitra | 100.0% | 25 | min `197` · max `3908` |
    | Ürt·Brango | 100.0% | 11 | min `97` · max `4389` |

??? abstract "Kart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 81.2% | 3 | min `0` · max `3` |
    | Sip·V1 | 100.0% | 121 | min `69` · max `4616` |
    | Topt·V8 | 100.0% | 5 | min `20` · max `3356` |
    | Ürt·Elitra | 98.0% | 25 | min `0` · max `16209` |
    | Ürt·Brango | 100.0% | 14 | min `1` · max `3791` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 3 | min `2021-02-27T00:00:00` · max `2021-03-17T00:00:00` |
    | Sip·V1 | 100.0% | 12 | min `2025-01-05T00:00:00` · max `2025-11-30T00:00:00` |
    | Topt·V8 | 100.0% | 2 | min `2024-02-12T00:00:00` · max `2024-06-04T00:00:00` |
    | Ürt·Elitra | 100.0% | 22 | min `2026-01-06T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Brango | 100.0% | 10 | min `2026-03-10T00:00:00` · max `2026-09-29T00:00:00` |

??? abstract "BelgeDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 31.2% | 5 | min `0` · max `97` |
    | Sip·V1 | 88.5% | 116 | min `0` · max `45905` |
    | Topt·V8 | 80.0% | 4 | min `0` · max `3153` |
    | Ürt·Elitra | 62.0% | 31 | min `0` · max `3938` |
    | Ürt·Brango | 25.0% | 6 | min `0` · max `1913` |

??? abstract "KimlikKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 16 | `KS***` (8); `CK***` (4); `BN***` (4) |
    | Sip·V1 | 100.0% | 125 | `FT***` (131) |
    | Topt·V8 | 100.0% | 6 | `FT***` (10) |
    | Ürt·Elitra | 100.0% | 50 | `BN***` (40); `FT***` (4); `KS***` (4); `CR***` (2) |
    | Ürt·Brango | 100.0% | 21 | `BN***` (14); `CK***` (6); `KS***` (4) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 25.0% | 1 | min `580` · max `580` |

??? abstract "EvrakNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 12.5% | 2 | `11` (1); `eqwe1` (1) |
    | Ürt·Brango | 16.7% | 4 | `[7 hane]` (4) |

??? abstract "EvrakSeriNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 12.5% | 2 | `2` (1); `11` (1) |
    | Ürt·Brango | 16.7% | 4 | `[7 hane]` (4) |

??? abstract "BelgeParaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `$` (12); `TL` (4) |
    | Sip·V1 | 100.0% | 1 | `TL` (131) |
    | Topt·V8 | 100.0% | 1 | `TL` (10) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (48); `€` (2) |
    | Ürt·Brango | 100.0% | 3 | `TL` (20); `€` (2); `$` (2) |

??? abstract "BelgeIslemKuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 75.0% | 3 | `7` (6); `7.5176` (4); `7.3841` (2) |
    | Sip·V1 | 12.2% | 1 | `1` (16) |
    | Ürt·Elitra | 4.0% | 1 | `50.9256` (2) |
    | Ürt·Brango | 16.7% | 2 | `55.0978` (2); `46.4935` (2) |

??? abstract "DovizBorc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 5 | `1275.79` (3); `115.3` (2); `113.25` (1); `5436` (1); `1523.3` (1) |
    | Sip·V1 | 50.4% | 57 | `5797` (3); `5482` (3); `3155` (2); `3797` (2); `2555` (2); `9934` (2); `5404` (2); `44350` (1) |
    | Topt·V8 | 20.0% | 2 | `59712.84` (1); `29563.8` (1) |
    | Ürt·Elitra | 50.0% | 25 | `3173` (1); `74500` (1); `774` (1); `45000` (1); `16508.49` (1); `24500` (1); `315` (1); `210143.3` (1) |
    | Ürt·Brango | 45.8% | 11 | `665000` (1); `1000` (1); `50000` (1); `45000000` (1); `1557.5` (1); `150000` (1); `2500` (1); `300000` (1) |

??? abstract "DovizAlacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 4 | `115.3` (3); `1275.79` (3); `5436` (1); `1523.3` (1) |
    | Sip·V1 | 49.6% | 63 | `55500` (2); `35900` (2); `24600` (1); `19750` (1); `168000` (1); `21800` (1); `16600` (1); `264750` (1) |
    | Topt·V8 | 80.0% | 8 | `5385.6` (1); `26928` (1); `4566.54` (1); `22832.7` (1); `1527` (1); `7635` (1); `3400.3` (1); `17001.5` (1) |
    | Ürt·Elitra | 50.0% | 25 | `3173` (1); `74500` (1); `774` (1); `45000` (1); `16508.49` (1); `24500` (1); `315` (1); `210143.3` (1) |
    | Ürt·Brango | 54.2% | 11 | `15000000` (3); `665000` (1); `1000` (1); `50000` (1); `1557.5` (1); `150000` (1); `2500` (1); `300000` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:31 |
| Rest·Altın | restoran | 16 | 2020-12-13 13:43:51 |
| Sip·V1 | siparis | 131 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:06 |
| Topt·V8 | toptan | 10 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:06 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:42 |
| Ürt·Elitra | uretim | 50 | 2026-01-05 08:07:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:39 |
| Ürt·Brango | uretim | 24 | 2026-01-05 10:44:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHHAREKET.md`</small>
