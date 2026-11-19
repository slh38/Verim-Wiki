# __VARDIYA

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kasa/POS vardiyaları (gün sonu dönemleri) — açılış/kapanış zamanı ve vardiya no; satış faturaları FATURA.Rota ile vardiyaya bağlanır.

## Açıklama

Açık vardiya: `Vardiya_Bitis IS NULL`. `__VardiyaAl()` en büyük açık vardiya ID'sini döner; `__FaturaIslemleri` / `__FaturaWebIslemleri` açık vardiyayı `FATURA.Rota`'ya yazar.

Vardiya raporu (Z raporu benzeri): `SELECT … FROM FATURA WHERE Rota = CONVERT(varchar, @vardiyaId)` + bağlı KASAISLEM/BANKAISLEM. Yazdırma şablonu örneği: `Z-Rapor.frx` (__YAZDIRMAAYARLARI).

E-ticaret (V21) hızlı satışta da kullanılıyor (635 vardiya). Köken: 🟧.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Vardiya_ID` 🔑 identity | int |  | Vardiya ID'si — FATURA.Rota'ya (metin olarak) yazılır. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 2 | `Kullanici_FID` | int | ✓ | Kullanıcı bazlı vardiyada vardiyanın sahibi (VerimSQL.KULLANICI). __SECENEKLER.KullaniciBazliVardiya=1 ise dolu. | **100.0** | 41.6 | · | · | · | · |  |  |  | – |  |
| 3 | `Vardiya_Baslangic` | datetime | ✓ | Açılış zamanı. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 4 | `Vardiya_Bitis` | datetime | ✓ | Kapanış zamanı. NULL = açık vardiya. | **99.7** | **99.9** | **66.7** | · | · | · |  |  |  | – |  |
| 5 | `Vardiya_No` | varchar(max) | ✓ | 'GG.AA.YYYY-n' (o günün kaçıncı vardiyası). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (4):** [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__VardiyaAl](../fonksiyonlar/__VardiyaAl.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___VARDIYA | CLUSTERED | ✓ | ✓ | Vardiya_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Vardiya_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 648 | min `1` · max `1646` |
    | Rest·Altın | 100.0% | 1212 | min `1` · max `40172` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `9` · max `13` |
    | Rest·Altın | 41.6% | 3 | min `1` · max `3` |

??? abstract "Vardiya_Baslangic"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 648 | min `2026-01-01T09:53:47` · max `2026-11-18T10:27:02` |
    | Rest·Altın | 100.0% | 1212 | min `2023-10-24T13:31:08` · max `2026-11-13T05:35:26` |
    | Sip·V1 | 100.0% | 3 | min `2026-01-15T13:03:33` · max `2026-06-22T11:28:06` |
    | Rest·V2 | 100.0% | 1 | min `2026-06-08T15:18:22` · max `2026-06-08T15:18:22` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-12T16:08:56` · max `2026-11-12T16:08:56` |
    | Topt·V8 | 100.0% | 1 | min `2026-04-20T11:02:36` · max `2026-04-20T11:02:36` |

??? abstract "Vardiya_Bitis"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.7% | 646 | min `2026-01-01T19:51:48` · max `2026-11-17T20:32:06` |
    | Rest·Altın | 99.9% | 1211 | min `2023-10-26T13:14:42` · max `2026-11-12T21:02:03` |
    | Sip·V1 | 66.7% | 2 | min `2026-04-27T14:07:39` · max `2026-06-22T11:28:02` |

??? abstract "Vardiya_No"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 648 | `18.11.2026-2` (1); `18.11.2026-1` (1); `17.11.2026-1` (1); `16.11.2026-2` (1); `16.11.2026-1` (1); `15.11.2026-2` (1); `15.11.2026-1` (1); `14.11.2026-2` (1) |
    | Rest·Altın | 100.0% | 1212 | `13.11.2026-1` (1); `12.11.2026-1` (1); `11.11.2026-1` (1); `10.11.2026-2` (1); `10.11.2026-1` (1); `09.11.2026-1` (1); `08.11.2026-1` (1); `07.11.2026-3` (1) |
    | Sip·V1 | 100.0% | 3 | `22.06.2026-1` (1); `27.04.2026-1` (1); `15.01.2026-1` (1) |
    | Rest·V2 | 100.0% | 1 | `08.06.2026-1` (1) |
    | Mezb·V3 | 100.0% | 1 | `12.11.2026-1` (1) |
    | Topt·V8 | 100.0% | 1 | `20.04.2026-1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 648 | 2026-01-01 09:09:18 |
| Rest·Altın | restoran | 1.212 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 3 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 1 | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | 1 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:35 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__VARDIYA.md`</small>
