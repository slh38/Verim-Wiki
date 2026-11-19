# TABLODEGKISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Kayıt düzeyinde ekleme/değiştirme izi: hangi tablo (DOSYAADI), hangi kayıt (Tablo_FID), ekleyen kullanıcı ve zaman, son değiştiren kullanıcı ve zaman, onaylayan. Belge başına tek satır. V21 104.885, Altın 118.641, V2 111.113, V8 6.568, V1 196.

## Açıklama

## Not

Yalnız son değişikliği tutar, değişiklik geçmişini tutmaz. Silinen kayıtların izi burada kalır; silme bilgisi `rpr_DELETEDRECORDS` ve `_DEL` tablolarındadır. 🟧 prosedürler `UPDATE TABLODEGKISI WITH(READPAST)` kullanıyor: satır kilitliyse güncelleme sessizce atlanır.

**API için:** Kayıt ekleyen/değiştiren API de buraya satır yazmalı. Yoksa masaüstündeki "kim ekledi" bilgisi boş kalır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TabloDegKisi_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `DOSYAADI` | varchar(20) | ✓ | Tablo adı (FATURA, FATURADT, IRSALIYE, BANKAISLEM, KASAISLEM, DEKONTISL, STOKKART, CARIKART, SIPARIS…). Büyük/küçük harf tutarsız ('Kasaislem' ve 'KASAISLEM'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.1** | **62.3** | **100.0** |
| 3 | `EKLEMETARIHI` | datetime | ✓ | Ekleme tarihi. | **99.6** | **99.9** | **100.0** | **100.0** | **100.0** | **99.5** | **99.9** | **99.9** | **99.0** | **62.3** | **100.0** |
| 4 | `EKLEMESAATI` | time | ✓ | Ekleme saati. | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **99.0** | **62.3** | **100.0** |
| 5 | `EK_KULLANICI_ID` | smallint | ✓ | Ekleyen kullanıcı (VerimSQL.KULLANICI). | **99.6** | **99.9** | **100.0** | **100.0** | **100.0** | **99.5** | **99.9** | **99.9** | **99.0** | **62.3** | **100.0** |
| 6 | `EK_KULLANICIADI` | varchar(30) | ✓ | Ekleyenin adı (kopya, maskeli). | **99.6** | **99.9** | **100.0** | **100.0** | **100.0** | **99.5** | **99.9** | **99.9** | **99.0** | **62.3** | **100.0** |
| 7 | `DE_KULLANICI_ID` | smallint | ✓ | Son değiştiren kullanıcı. | **80.9** | **93.0** | 0.5 | **79.7** | **55.9** | **51.9** | 13.9 | 37.5 | 20.0 | 10.2 | 14.2 |
| 8 | `DE_KULLANICIADI` | varchar(30) | ✓ | Son değiştirenin adı. | **80.9** | **93.0** | 0.5 | **79.7** | **55.9** | **51.9** | 13.9 | 37.5 | 20.0 | 10.2 | 14.2 |
| 9 | `DEGISMETARIHI` | datetime | ✓ | Son değişiklik tarihi. | **80.7** | **93.0** | 0.5 | **79.7** | **55.9** | **51.5** | 13.8 | 37.5 | 20.0 | 10.2 | 14.2 |
| 10 | `DEGISTIRMESAATI` | time | ✓ | Son değişiklik saati. | **80.7** | **93.0** | 0.5 | **79.7** | **55.9** | **51.5** | 13.8 | 37.5 | 20.0 | 10.2 | 14.2 |
| 11 | `Tablo_FID` | int | ✓ | Kaydın birincil anahtarı.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **100.0** | **100.0** | **85.2** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.1** | **62.3** | **100.0** |
| 12 | `ONAYLAYAN` | varchar(10) | ✓ | Onaylayan kullanıcı adı (yalnız V3, V8'de birkaç satır). | · | · | · | · | 3.4 | 0.3 | · | · | 12.6 | 38.0 | 2.2 |
| 13 | `ONAYTARIHI` | datetime | ✓ | Onay tarihi. | · | · | · | · | 3.4 | 0.3 | · | · | 12.6 | 38.0 | 2.2 |
| 14 | `ONAYSAATI` | time | ✓ |  | · | · | · | · | 3.4 | 0.3 | · | · | 12.6 | 38.0 | 2.2 |
| 15 | `ONAY` | bit | ✓ | Onay işareti. | · | · | · | · | 3.4 | · | · | · | 12.1 | 37.8 | 2.1 |
| 16 | `AktaranKullanici_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 17 | `AktaranKullaniciAdi` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 18 | `AktarmaTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 19 | `AktarmaSaati` | time | ✓ |  | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 20 | `EBelgeGonderenKullanici_FID` | int | ✓ | e-Belgeyi gönderen kullanıcı (V21 %1,9). | 1.8 | · | 0.5 | · | · | · | 2.8 | 0.1 | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Tablo_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `AktaranKullanici_FID` → ❓ _hedef bulunamadı_
- `EBelgeGonderenKullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TABLODEGKISI"] -->|Tablo_FID| n1["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (14):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md), [__KasaIslemAl](../prosedurler/__KasaIslemAl.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (14):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md), [__KasaIslemAl](../prosedurler/__KasaIslemAl.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

**Okuyanlar (2):** [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TABLODEGKISI | CLUSTERED | ✓ | ✓ | TabloDegKisi_ID |  |
| primary key | NONCLUSTERED |  | ✓ | TabloDegKisi_ID |  |
| PK__TBLDKISI__8A62CFB336470DEF | CLUSTERED | ✓ | ✓ | TabloDegKisi_ID |  |
| IX_TABLODEGKISI_DOSYAADIINC1 | NONCLUSTERED |  |  | DOSYAADI | TabloDegKisi_ID,EKLEMETARIHI,EKLEMESAATI,EK_KULLANICI_ID,EK_KULLANICIADI,DE_KULLANICI_ID,DE_KULLANICIADI,DEGISMETARIHI,DEGISTIRMESAATI,Tablo_FID,ONAYLAYAN,ONAYTARIHI,ONAYSAATI,ONAY,AktaranKullanici_FID,AktaranKullaniciAdi,AktarmaTarihi,AktarmaSaati,EBelgeGonderenKullanici_FID |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TabloDegKisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `113486` |
    | Rest·Altın | 100.0% | 5000 | min `1186294` · max `1326180` |
    | Sip·V1 | 100.0% | 196 | min `155927` · max `156122` |
    | Rest·V2 | 100.0% | 5000 | min `856638` · max `971555` |
    | Mezb·V3 | 100.0% | 59 | min `13114` · max `13172` |
    | Topt·V8 | 100.0% | 5000 | min `1` · max `11527` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `28084` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `20652` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `73978` |
    | Ürt·Zelmira | 100.0% | 5000 | min `1` · max `9996` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `25672` |

??? abstract "DOSYAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `STOKKART` (3307); `FATURADT` (742); `FATURA` (456); `IRSALIYE` (394); `KASAISLEM` (53); `CARIKART` (18); `BANKAISLEM` (11); `FATURASILINEN` (7) |
    | Rest·Altın | 100.0% | 6 | `FATURADT` (3305); `IRSALIYE` (673); `FATURA` (673); `KASAISLEM` (206); `BANKAISLEM` (139); `FATURASILINEN` (4) |
    | Sip·V1 | 100.0% | 10 | `FATURADT` (71); `FATURA` (38); `IRSALIYE` (32); `SIPARISDT` (21); `SIPARIS` (16); `BANKAISLEM` (9); `KASAISLEM` (4); `CARIKART` (3) |
    | Rest·V2 | 100.0% | 5 | `FATURADT` (3674); `FATURA` (602); `BANKAISLEM` (575); `KASAISLEM` (95); `IRSALIYE` (54) |
    | Mezb·V3 | 100.0% | 7 | `FATURADT` (16); `FATURA` (14); `DEKONTISL` (12); `IRSALIYE` (10); `SIPARIS` (4); `CARIKART` (2); `KASAISLEM` (1) |
    | Topt·V8 | 100.0% | 16 | `FATURA` (2820); `BANKAISLEM` (1210); `STOKKART` (216); `CEKBORDRO` (198); `CARIKART` (122); `KASAISLEM` (104); `SIPARIS` (101); `IRSALIYE` (64) |
    | eTic·Adım | 100.0% | 12 | `DEKONTISL` (2026); `FATURA` (1223); `IRSALIYE` (811); `BANKAISLEM` (460); `KASAISLEM` (258); `CARIKART` (81); `SIPARIS` (61); `CEKBORDRO` (38) |
    | eTic·DBMob | 100.0% | 10 | `STOKFISI` (1503); `FATURA` (1293); `STOKKART` (1008); `KASAISLEM` (808); `SIPARIS` (163); `BANKAISLEM` (88); `CARIKART` (52); `IRSALIYE` (51) |
    | Ürt·Elitra | 99.1% | 14 | `URETIM` (2566); `URETIMRCT` (843); `URETIMPLANLAMA` (384); `FATURA` (273); `BANKAISLEM` (252); `DEKONTISL` (194); `SIPARIS` (141); `KASAISLEM` (86) |
    | Ürt·Zelmira | 62.3% | 8 | `FATURA` (1360); `DEKONTISL` (913); `BANKAISLEM` (220); `KASAISLEM` (103); `CARIKART` (47); `STOKKART` (46); `CEKBORDRO` (45); `INDMASHIZ` (1) |
    | Ürt·Brango | 100.0% | 11 | `URETIMRCT` (1735); `FATURA` (1166); `BANKAISLEM` (864); `URETIM` (458); `KASAISLEM` (366); `SIPARIS` (127); `DEKONTISL` (127); `STOKKART` (69) |

??? abstract "EKLEMETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 6 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 99.9% | 8 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 13 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 8 | min `2025-12-12T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 100.0% | 5 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 99.5% | 239 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 99.9% | 90 | min `2026-01-07T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 99.9% | 214 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 99.0% | 15 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 62.3% | 152 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 46 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "EKLEMESAATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 3755 | min `07:53:05` · max `23:31:15` |
    | Rest·Altın | 100.0% | 1503 | min `05:09:07` · max `22:40:31` |
    | Sip·V1 | 100.0% | 124 | min `10:47:24` · max `23:21:26` |
    | Rest·V2 | 100.0% | 1488 | min `00:00:01` · max `23:59:55` |
    | Mezb·V3 | 100.0% | 36 | min `08:56:28` · max `18:27:01` |
    | Topt·V8 | 100.0% | 4562 | min `07:58:15` · max `21:59:50` |
    | eTic·Adım | 100.0% | 3811 | min `07:29:59` · max `22:10:52` |
    | eTic·DBMob | 99.9% | 4616 | min `08:15:20` · max `23:34:58` |
    | Ürt·Elitra | 99.0% | 2811 | min `07:25:01` · max `20:46:56` |
    | Ürt·Zelmira | 62.3% | 2147 | min `07:29:25` · max `19:03:53` |
    | Ürt·Brango | 100.0% | 3775 | min `07:59:48` · max `22:29:13` |

??? abstract "EK_KULLANICI_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 6 | min `1` · max `13` |
    | Rest·Altın | 99.9% | 10 | min `1` · max `18` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `18` |
    | Rest·V2 | 100.0% | 2 | min `2` · max `5` |
    | Mezb·V3 | 100.0% | 2 | min `2` · max `3` |
    | Topt·V8 | 99.5% | 4 | min `1` · max `4` |
    | eTic·Adım | 99.9% | 4 | min `1` · max `5` |
    | eTic·DBMob | 99.9% | 3 | min `1` · max `4` |
    | Ürt·Elitra | 99.0% | 6 | min `1` · max `14` |
    | Ürt·Zelmira | 62.3% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 5 | min `1` · max `1018` |

??? abstract "DE_KULLANICI_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.9% | 4 | min `1` · max `13` |
    | Rest·Altın | 93.0% | 9 | min `1` · max `18` |
    | Sip·V1 | 0.5% | 1 | min `1` · max `1` |
    | Rest·V2 | 79.7% | 1 | min `2` · max `5` |
    | Mezb·V3 | 55.9% | 2 | min `2` · max `3` |
    | Topt·V8 | 51.9% | 4 | min `1` · max `4` |
    | eTic·Adım | 13.9% | 4 | min `1` · max `5` |
    | eTic·DBMob | 37.5% | 3 | min `1` · max `4` |
    | Ürt·Elitra | 20.0% | 6 | min `1` · max `14` |
    | Ürt·Zelmira | 10.2% | 1 | min `1` · max `1` |
    | Ürt·Brango | 14.2% | 4 | min `1` · max `1009` |

??? abstract "DEGISMETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.7% | 6 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 93.0% | 8 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 0.5% | 1 | min `2026-09-14T00:00:00` · max `2026-09-14T00:00:00` |
    | Rest·V2 | 79.7% | 7 | min `2025-12-12T00:00:00` · max `2026-06-01T00:00:00` |
    | Mezb·V3 | 55.9% | 4 | min `2026-11-10T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 51.5% | 226 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 13.8% | 82 | min `2026-01-07T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 37.5% | 213 | min `2026-01-02T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 20.0% | 14 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 10.2% | 130 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 14.2% | 46 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "DEGISTIRMESAATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.7% | 3723 | min `07:53:05` · max `23:18:03` |
    | Rest·Altın | 93.0% | 1708 | min `05:09:07` · max `22:40:32` |
    | Sip·V1 | 0.5% | 1 | min `16:37:45` · max `16:37:45` |
    | Rest·V2 | 79.7% | 1479 | min `00:00:01` · max `23:59:55` |
    | Mezb·V3 | 55.9% | 14 | min `08:59:01` · max `18:27:01` |
    | Topt·V8 | 51.5% | 2315 | min `02:36:36` · max `23:41:37` |
    | eTic·Adım | 13.8% | 492 | min `07:31:49` · max `22:11:04` |
    | eTic·DBMob | 37.5% | 1760 | min `08:36:01` · max `23:34:58` |
    | Ürt·Elitra | 20.0% | 422 | min `07:26:48` · max `20:16:36` |
    | Ürt·Zelmira | 10.2% | 380 | min `07:30:54` · max `17:33:44` |
    | Ürt·Brango | 14.2% | 552 | min `08:03:36` · max `20:20:34` |

??? abstract "Tablo_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4922 | min `0` · max `8478905` |
    | Rest·Altın | 100.0% | 4996 | min `101998` · max `1254602` |
    | Sip·V1 | 85.2% | 167 | min `6` · max `109444` |
    | Rest·V2 | 100.0% | 5000 | min `123979` · max `692815` |
    | Mezb·V3 | 100.0% | 59 | min `19` · max `26893` |
    | Topt·V8 | 100.0% | 4548 | min `1` · max `14851` |
    | eTic·Adım | 100.0% | 4747 | min `0` · max `31198` |
    | eTic·DBMob | 100.0% | 4115 | min `1` · max `156275` |
    | Ürt·Elitra | 99.1% | 4936 | min `0` · max `206828` |
    | Ürt·Zelmira | 62.3% | 2680 | min `1` · max `4785` |
    | Ürt·Brango | 100.0% | 4826 | min `0` · max `28058` |

??? abstract "ONAYLAYAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 3.4% | 1 | `mezbaha` (2) |
    | Topt·V8 | 0.3% | 2 | `FATİH` (9); `master` (3) |
    | eTic·DBMob | 0.0% | 1 | `MERKEZ` (2) |
    | Ürt·Elitra | 12.6% | 4 | `mahmut` (428); `siparis` (89); `mustafa` (1); `1` (1) |
    | Ürt·Zelmira | 38.0% | 1 | `master` (2276) |
    | Ürt·Brango | 2.2% | 1 | `PLANLAMA` (116) |

??? abstract "ONAYTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `2026-02-03T00:00:00` · max `2026-11-14T00:00:00` |
    | Mezb·V3 | 3.4% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 0.3% | 11 | min `2024-01-22T00:00:00` · max `2026-03-16T00:00:00` |
    | eTic·Adım | 0.0% | 0 | min `2026-01-08T00:00:00` · max `2026-05-06T00:00:00` |
    | eTic·DBMob | 0.0% | 2 | min `2026-02-23T00:00:00` · max `2026-10-19T00:00:00` |
    | Ürt·Elitra | 12.6% | 14 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 38.0% | 20 | min `2026-01-05T00:00:00` · max `2026-10-23T00:00:00` |
    | Ürt·Brango | 2.2% | 34 | min `2026-01-06T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "ONAYSAATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `10:24:27` · max `17:38:42` |
    | Mezb·V3 | 3.4% | 2 | min `08:58:57` · max `08:59:55` |
    | Topt·V8 | 0.3% | 12 | min `08:42:00` · max `17:50:01` |
    | eTic·Adım | 0.0% | 0 | min `12:16:24` · max `18:07:27` |
    | eTic·DBMob | 0.0% | 2 | min `09:33:31` · max `13:38:58` |
    | Ürt·Elitra | 12.6% | 153 | min `07:42:46` · max `19:08:04` |
    | Ürt·Zelmira | 38.0% | 95 | min `08:22:09` · max `17:07:06` |
    | Ürt·Brango | 2.2% | 115 | min `08:13:58` · max `19:12:29` |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 3.4% | 1 | `1` (2) |
    | Topt·V8 | 0.0% | 1 | `1` (2) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 12.1% | 1 | `1` (510) |
    | Ürt·Zelmira | 37.8% | 1 | `1` (2266) |
    | Ürt·Brango | 2.1% | 1 | `1` (115) |

??? abstract "AktaranKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 0 | min `13` · max `13` |
    | Ürt·Brango | 0.0% | 1 | min `1009` · max `1009` |

??? abstract "AktarmaTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 0 | min `2026-01-08T00:00:00` · max `2026-10-13T00:00:00` |
    | Ürt·Brango | 0.0% | 1 | min `2026-10-14T00:00:00` · max `2026-10-14T00:00:00` |

??? abstract "AktarmaSaati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 0 | min `08:38:52` · max `17:59:08` |
    | Ürt·Brango | 0.0% | 1 | min `14:20:38` · max `14:20:38` |

??? abstract "EBelgeGonderenKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.8% | 2 | min `3` · max `6` |
    | Sip·V1 | 0.5% | 1 | min `1` · max `1` |
    | eTic·Adım | 2.8% | 2 | min `1` · max `5` |
    | eTic·DBMob | 0.1% | 1 | min `4` · max `4` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 110.544 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 118.641 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 196 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 111.113 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 59 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 6.568 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 28.084 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 6.789 | 2026-04-07 09:03:38 |
| Ürt·Elitra | uretim | 73.019 | 2026-09-22 12:29:20 |
| Ürt·Zelmira | uretim | 6.009 | 2026-03-30 09:30:07 |
| Ürt·Brango | uretim | 25.672 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TABLODEGKISI.md`</small>
