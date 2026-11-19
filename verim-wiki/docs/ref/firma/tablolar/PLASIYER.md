# PLASIYER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Satış temsilcileri / garsonlar / satıcılar — belgelerde Plasiyer_FID ile, satırlarda kısa adıyla (OZELKOD3) izlenir.

## Açıklama

Kullanıcının varsayılan plasiyeri `VerimSQL.KULLANICIVARSAYILAN.Plasiyer_FID`'dedir (GeraPOS web satışında kullanılır). Prim oranları `PLASORANI` (stok grubu/özel kod bazında; kullanılmıyor).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Plasiyer_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KISAADI` | varchar(30) | ✓ | Kısa ad — FATURADT.OZELKOD3'e ve View_FATURA.SATICI'ya yazılır.<br>**restoran:** Garson / şef adı (BUSE ŞEF, MUSA MÜDÜR). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **75.0** | **100.0** | **100.0** |
| 3 | `ADISOYADI` | varchar(75) | ✓ | Ad soyad. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **75.0** | **100.0** | **100.0** |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | **75.0** | · | · |
| 5 | `CARIKODU` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | **75.0** | · | · |
| 6 | `CARIADI` | varchar(75) | ✓ |  | · | · | · | · | · | · | · | · | **75.0** | · | · |
| 7 | `PRIMORANI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | **100.0** | · |
| 8 | `ARACNO` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 9 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | 25.0 | · | · | · |
| 10 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | 25.0 | 25.0 | · | · |
| 11 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 12 | `Ozelkod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 13 | `Mudurluk_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `Sorumlu_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 15 | `Unvan_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 16 | `Lokasyon_FID` | int | ✓ | → [LOKASYON](../tablolar/LOKASYON.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 17 | `Departman_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 18 | `DurumKodu` | varchar(25) | ✓ | Aktif/Pasif. | · | · | 10.3 | · | · | · | · | · | 25.0 | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Ozelkod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Mudurluk_FID` → ❓ _hedef bulunamadı_
- `Sorumlu_FID` → ❓ _hedef bulunamadı_
- `Unvan_FID` → ❓ _hedef bulunamadı_
- `Lokasyon_FID` → [LOKASYON](../tablolar/LOKASYON.md) _(ad kuralından tahmin)_
- `Departman_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (36):**

- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`Plasiyer_FID`
- [BANKAFISI](../tablolar/BANKAFISI.md).`Plasiyer_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`Plasiyer_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`Plasiyer_FID`
- [CARIKART](../tablolar/CARIKART.md).`Plasiyer_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`Plasiyer_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`Plasiyer_FID`
- [DEKONTFISI](../tablolar/DEKONTFISI.md).`Plasiyer_FID`
- [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md).`Plasiyer_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`Plasiyer_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`Plasiyer_FID`
- [DEPOTALEP](../tablolar/DEPOTALEP.md).`Plasiyer_FID`
- [FATURA](../tablolar/FATURA.md).`Plasiyer_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`Plasiyer_FID`
- [GELENSIPARIS](../tablolar/GELENSIPARIS.md).`Plasiyer_FID`
- [GELENTAHSIL](../tablolar/GELENTAHSIL.md).`Plasiyer_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`Plasiyer_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`Plasiyer_FID`
- [KASAFISI](../tablolar/KASAFISI.md).`Plasiyer_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`Plasiyer_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`Plasiyer_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`Plasiyer_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`Plasiyer_FID`
- [PLASORANI](../tablolar/PLASORANI.md).`Plasiyer_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`Plasiyer_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`Plasiyer_FID`
- [ROTA](../tablolar/ROTA.md).`Plasiyer_FID`
- [ROTADTKA](../tablolar/ROTADTKA.md).`Plasiyer_FID`
- [ROTAKART](../tablolar/ROTAKART.md).`Plasiyer_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`Plasiyer_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`Plasiyer_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Plasiyer_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`Plasiyer_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`Plasiyer_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`Plasiyer_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`Plasiyer_FID`

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (27):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md), [StokHareketleri](../fonksiyonlar/StokHareketleri.md), [View_BANKAISLEM](../viewler/View_BANKAISLEM.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_CARIKART](../viewler/View_CARIKART.md), [View_CEKBORDRO](../viewler/View_CEKBORDRO.md), [View_DEKONTISL](../viewler/View_DEKONTISL.md), [View_FATURA](../viewler/View_FATURA.md), [View_IRSALIYE](../viewler/View_IRSALIYE.md), [View_KASAISLEM](../viewler/View_KASAISLEM.md), [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md), [View_POSTAHSIL](../viewler/View_POSTAHSIL.md), [View_ROTA](../viewler/View_ROTA.md), [View_ROTAKART](../viewler/View_ROTAKART.md), [View_SIPARIS](../viewler/View_SIPARIS.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_PLASIYER | CLUSTERED | ✓ | ✓ | Plasiyer_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Plasiyer_ID |  |
| PK__PLASIYER__3214EC275D95E53A | CLUSTERED | ✓ | ✓ | Plasiyer_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Plasiyer_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | min `8` · max `4061` |
    | Rest·Altın | 100.0% | 13 | min `1` · max `16` |
    | Sip·V1 | 100.0% | 29 | min `1` · max `32` |
    | Rest·V2 | 100.0% | 3 | min `4` · max `6` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 4 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 4 | min `2` · max `5` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 8 | min `4` · max `11` |

??? abstract "KISAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `JO***` (2); `CA*** HA***` (1); `be***` (1); `NE*** AR***` (1); `us*** mu***` (1); `na*** ur***` (1); `mu*** be***` (1); `SE*** HA***` (1) |
    | Rest·Altın | 100.0% | 13 | `Ka*** Gü***` (1); `İs*** Şi***` (1); `Fe*** K.***` (1); `Ka***` (1); `Al*** A.***` (1); `Mu*** K***` (1); `Ad*** Ş***` (1); `Ke*** Şe***` (1) |
    | Sip·V1 | 100.0% | 28 | `SÜ***` (2); `HA***` (1); `UĞ***` (1); `AH***` (1); `Fİ***` (1); `TO***` (1); `ER***` (1); `CE***` (1) |
    | Rest·V2 | 100.0% | 3 | `BU*** ŞE***` (1); `MU*** MÜ***` (1); `HÜ*** ŞE***` (1) |
    | Mezb·V3 | 100.0% | 2 | `sa***` (1); `ma***` (1) |
    | Topt·V8 | 100.0% | 2 | `HA*** YA***` (1); `AY***` (1) |
    | eTic·Adım | 100.0% | 1 | `JO***` (1) |
    | eTic·DBMob | 100.0% | 4 | `HA*** KO***` (1); `MU*** ÖZ***` (1); `AR*** ÖZ***` (1); `JO***` (1) |
    | Ürt·Elitra | 75.0% | 3 | `,***` (1); `.***` (1); `ME*** GÖ***` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `01***` (1) |
    | Ürt·Brango | 100.0% | 8 | `Se***` (2); `Mu***` (1); `Fe***` (1); `Al***` (1); `Ha***` (1); `Şa***` (1); `Ni***` (1) |

??? abstract "ADISOYADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `CA*** ŞA***` (1); `be*** at***` (1); `NE*** AR***` (1); `us*** mu***` (1); `na*** ur***` (1); `mu*** ay***` (1); `JO*** EN***` (1); `Jo*** En***` (1) |
    | Rest·Altın | 100.0% | 13 | `Ka*** Gü***` (1); `İs*** Şi***` (1); `Fe*** K.***` (1); `Ka***` (1); `Al*** A.***` (1); `Mu*** K***` (1); `Ad*** Ş***` (1); `Ke*** Şe***` (1) |
    | Sip·V1 | 100.0% | 29 | `AY*** KA***` (2); `HA*** YI***` (1); `UĞ*** DU***` (1); `AH*** TU***` (1); `KÜ***` (1); `TO*** DE***` (1); `ER*** ŞA***` (1); `YA***` (1) |
    | Rest·V2 | 100.0% | 3 | `BU*** ŞE***` (1); `MU*** MÜ***` (1); `HÜ*** ŞE***` (1) |
    | Mezb·V3 | 100.0% | 2 | `sa***` (1); `ma***` (1) |
    | Topt·V8 | 100.0% | 2 | `OP***` (1); `ÜL***` (1) |
    | eTic·Adım | 100.0% | 1 | `JO*** EN***` (1) |
    | eTic·DBMob | 100.0% | 4 | `HA*** KO***` (1); `MU*** ÖZ***` (1); `AR*** ÖZ***` (1); `JO*** EN***` (1) |
    | Ürt·Elitra | 75.0% | 3 | `,***` (1); `.***` (1); `ME*** GÖ***` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `SÜ*** SA***` (1) |
    | Ürt·Brango | 100.0% | 8 | `Mu*** TA***` (1); `Se*** AL***` (1); `Se*** AK***` (1); `Fe*** GÜ***` (1); `Al*** BA***` (1); `Ha*** BA***` (1); `Şa*** ÖZ***` (1); `Ni*** Nu*** SA***` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 75.0% | 2 | min `179` · max `5982` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 75.0% | 2 | `PC-00177` (2); `C-00691` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 75.0% | 2 | `MA*** ÇA***` (2); `ME*** GÖ***` (1) |

??? abstract "PRIMORANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 25.0% | 1 | min `2` · max `2` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 25.0% | 1 | min `2` · max `2` |
    | Ürt·Elitra | 25.0% | 1 | min `1` · max `1` |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 10.3% | 1 | `Aktif` (3) |
    | Ürt·Elitra | 25.0% | 1 | `Pasif` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 11 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 13 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 29 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 3 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 2 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 2 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 1 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 4 | 2026-01-01 10:54:32 |
| Ürt·Elitra | uretim | 4 | 2026-01-05 08:08:54 |
| Ürt·Zelmira | uretim | 1 | 2026-01-05 11:06:27 |
| Ürt·Brango | uretim | 8 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PLASIYER.md`</small>
