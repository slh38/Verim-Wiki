# STOKKATEGORI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Hiyerarşik stok kategori ağacı (web kategorisi / POS menü grubu); STOKKART.StokKategori_FID, StokKategori2_FID, StokKategori3_FID buraya bakar.

## Açıklama

Yan etkiler: INSERT/UPDATE'te `__KATEGORI_Insert` / `__KATEGORI_Update` → `__AKTARIM` (Oncelik 2, 'ticimax' ve 'woo').

Kategori yolu ('Ana.Alt.AltAlt'): `FN$KategoriAgaci(@id)`, `FN$StokKategorisi(@stok)`, `View_StokKategorisi`, `FN$StoklarKategoriListesi()`.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKategori_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 2 | `StokKategori_FID` | int | ✓ | Üst kategori → STOKKATEGORI (kendine referans). Ağaç en fazla 5 seviye (FN$KategoriAgaci).<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | **93.8** | · | · | · | · | · | · | · |  |  |  |
| 3 | `Sira` | smallint | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 4 | `Basamak` | smallint | ✓ | Seviye (1 = kök). | · | **100.0** | 13.3 | **50.0** | · | **100.0** | **100.0** | · |  |  |  |
| 5 | `KategoriAdi` | varchar(35) | ✓ | Kategori adı.<br>**restoran:** POS ekranındaki menü grubu (Menüler, Kahvaltı, Çorbalar…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 6 | `Aciklama` | varchar(100) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 7 | `AnahtarKelime` | varchar(100) | ✓ | Web anahtar kelimeleri (e-ticaret); POS kullanan kurulumlarda kategori butonu rengi.<br>**restoran:** **POS kategori butonu rengi**, 'R;G;B' biçiminde ('0;102;102' = koyu camgöbeği). Proje sahibi: 'muhtemelen renk'.<br>**siparis:** Aynı renk biçimi (POS/mobil ekranı).<br>**toptan:** Aynı renk biçimi ('0;0;0'). | · | **100.0** | 13.3 | 9.1 | · | **100.0** | **100.0** | · |  |  |  |
| 8 | `TiklanmaSayisi` | int | ✓ | Web tıklanma sayısı. | 0.5 | · | · | · | · | · | · | · |  |  |  |
| 9 | `EklenmeTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 10 | `Etkinmi` | bit | ✓ | Aktif mi. | **87.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 11 | `Ekleyen` | smallint | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 12 | `YetkiVarYok` | smallint | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 13 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 14 | `WebteYayinla` | bit | ✓ | Web'de yayınla. | **100.0** | · | **93.3** | · | **100.0** | · | · | **100.0** |  |  |  |
| 15 | `Url_Link` | varchar(150) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (9):**

- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Kategori_Tutar_Icin_StokKategori_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Kategori_Tutar_Icin_StokKategori_FID`
- [STOKKART](../tablolar/STOKKART.md).`StokKategori2_FID`
- [STOKKART](../tablolar/STOKKART.md).`StokKategori3_FID`
- [STOKKART](../tablolar/STOKKART.md).`StokKategori_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`StokKategori_FID`
- [WEBSTOKKATEGORI](../tablolar/WEBSTOKKATEGORI.md).`StokKategori_FID`
- [__KATEGORI](../tablolar/__KATEGORI.md).`StokKategori_FID`
- [__YAZARKASADEPARTMAN](../tablolar/__YAZARKASADEPARTMAN.md).`StokKategori_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKKATEGORI"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    n1["__KATEGORI"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    n2["__YAZARKASADEPARTMAN"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    n3["AVANTAJLIURUN"] -->|Kategori_Tutar_Icin_StokKategori_FID| n0["STOKKATEGORI"]
    n4["HEDIYEURUN"] -->|Kategori_Tutar_Icin_StokKategori_FID| n0["STOKKATEGORI"]
    n5["STOKKART"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    n5["STOKKART"] -->|StokKategori2_FID| n0["STOKKATEGORI"]
    n5["STOKKART"] -->|StokKategori3_FID| n0["STOKKATEGORI"]
    n6["STOKRESIM"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    n7["WEBSTOKKATEGORI"] -->|StokKategori_FID| n0["STOKKATEGORI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__KATEGORI_Insert](../triggerlar/__KATEGORI_Insert.md) | INSERT |  |
| [__KATEGORI_Update](../triggerlar/__KATEGORI_Update.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (2):** [__KATEGORI_Insert](../triggerlar/__KATEGORI_Insert.md), [__KATEGORI_Update](../triggerlar/__KATEGORI_Update.md)
- **Tabloya yazan `__` SP/fonksiyonlar (0):** —

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (10):** [FN$KategoriAgaci](../fonksiyonlar/FN$KategoriAgaci.md), [FN$StokKategorisi](../fonksiyonlar/FN$StokKategorisi.md), [FN$StoklarKategoriListesi](../fonksiyonlar/FN$StoklarKategoriListesi.md), [View_STOKKART](../viewler/View_STOKKART.md), [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md), [View_StokKategorisi](../viewler/View_StokKategorisi.md), [__AKAKCE](../viewler/__AKAKCE.md), [__Categories](../viewler/__Categories.md), [__HB](../viewler/__HB.md), [__Products](../viewler/__Products.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKKATEGORI | CLUSTERED | ✓ | ✓ | StokKategori_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKategori_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 209 | min `2` · max `370` |
    | Rest·Altın | 100.0% | 10 | min `1` · max `15` |
    | Sip·V1 | 100.0% | 15 | min `1` · max `1017` |
    | Rest·V2 | 100.0% | 22 | min `1` · max `26` |
    | Mezb·V3 | 100.0% | 9 | min `1` · max `1002` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 20 | min `1` · max `20` |

??? abstract "StokKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.8% | 41 | min `0` · max `353` |

??? abstract "Basamak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (10) |
    | Sip·V1 | 13.3% | 1 | `1` (2) |
    | Rest·V2 | 50.0% | 1 | `1` (11) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |

??? abstract "KategoriAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 168 | `Spor Ayakkabı` (4); `Deniz ve Havuz Ayakkabısı` (4); `Panduf` (4); `Bot` (4); `Pijama Takımı` (4); `Alt - Üst Takım` (4); `Sandalet - Terlik` (3); `çanta` (2) |
    | Rest·Altın | 100.0% | 10 | `Menüler` (1); `Kahvaltı` (1); `Dürümler` (1); `İçecekler` (1); `Tatlılar` (1); `Salatalar` (1); `Fırın` (1); `Izgaralar` (1) |
    | Sip·V1 | 100.0% | 15 | `KG` (1); `deneme` (1); `TAKIM ÜRÜN` (1); `ÜTÜ` (1); `OCAK` (1); `SEHBA` (1); `KLİMA` (1); `FIRIN` (1) |
    | Rest·V2 | 100.0% | 21 | `YAPRAK ET DÖNER` (2); `DEPREM MENÜ` (1); `RAMAZAN MENÜLERİ` (1); `b` (1); `1,5 PORSİYONLAR` (1); `YARIM POSİYONLAR` (1); `DÜRÜMLER` (1); `BUĞLAMA` (1) |
    | Mezb·V3 | 100.0% | 9 | `PASTIRMA` (1); `SAKATAT DONUK` (1); `SAKATAT TAZE` (1); `ŞARKÜTERİ DONUK` (1); `ŞARKÜTERİ TAZE` (1); `KB DONUK` (1); `KB TAZE` (1); `BB DONUK` (1) |
    | Topt·V8 | 100.0% | 1 | `HIZLI` (1) |
    | eTic·Adım | 100.0% | 1 | `BARKODSUZ ÜRÜNLER` (1) |
    | eTic·DBMob | 100.0% | 20 | `2+1` (1); `müzik kutusu` (1); `power kablo` (1); `usb uzatma` (1); `yazıcı kablosu` (1); `vga kablo` (1); `modem adaptörü` (1); `gece lambası` (1) |

??? abstract "AnahtarKelime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `0;102;102` (9); `0;0;0` (1) |
    | Sip·V1 | 13.3% | 1 | `0;102;102` (2) |
    | Rest·V2 | 9.1% | 2 | `0;0;0` (1); `0;102;102` (1) |
    | Topt·V8 | 100.0% | 1 | `0;0;0` (1) |
    | eTic·Adım | 100.0% | 1 | `0;102;102` (1) |

??? abstract "TiklanmaSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 1 | `1` (1) |

??? abstract "Etkinmi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 87.6% | 1 | `1` (183) |
    | Rest·Altın | 100.0% | 1 | `1` (10) |
    | Sip·V1 | 100.0% | 1 | `1` (15) |
    | Rest·V2 | 100.0% | 1 | `1` (22) |
    | Mezb·V3 | 100.0% | 1 | `1` (9) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (20) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (209) |
    | Rest·Altın | 100.0% | 1 | `1` (10) |
    | Sip·V1 | 100.0% | 1 | `1` (15) |
    | Rest·V2 | 100.0% | 1 | `1` (22) |
    | Mezb·V3 | 100.0% | 1 | `1` (9) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (20) |

??? abstract "WebteYayinla"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (209) |
    | Sip·V1 | 93.3% | 1 | `1` (14) |
    | Mezb·V3 | 100.0% | 1 | `1` (9) |
    | eTic·DBMob | 100.0% | 1 | `1` (20) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 209 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 10 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 15 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 22 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 9 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 1 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 20 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKKATEGORI.md`</small>
