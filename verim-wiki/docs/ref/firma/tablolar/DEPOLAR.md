# DEPOLAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo kartları. Her stok hareketi (FATURADT, STOKFISIDT, SIPARISDT) Depolar_FID ile bir depoya bağlıdır; depo bazında mevcut, hareketlerden hesaplanır (tabloda tutulmaz).

## Açıklama

## Ne işe yarar

Depo tanımı. Depo bazında stok **tabloda tutulmaz**; hareketlerden hesaplanır:

| Nesne | Kaynak | Not |
|---|---|---|
| `View_DepoMevcutlari` | `View_STOKHAREKETLERI_KISA` (FATURADT + STOKFISIDT) | 🟧 `__GeraPOSStokGetir` bunu okur (POS'taki depo stoğu) |
| `FN$DepolarinStokMevcudu(@stokid)` | FATURADT + STOKFISIDT (`UNION ALL`) | Bir stoğun depo depo mevcudu — doğru |
| `FN$DepoStokMevcutlari(@depoid)` | FATURADT + STOKFISIDT (`UNION`, satır ID'li) | Bir deponun tüm stokları |
| `View_AktifDepoToplamlari` | aynı, `MevcudaEkleme = 0` depolar | "Satılabilir" toplam |
| `FN$LokasyonStokMevcudu`, `FN$StokDepoMevcudu`, `FN$TarihliStokDepoMevcudu` | lokasyon ve tarih kırılımı | |
| 🟧 `__DepolarinStokMevcuduRezervli()` | `View_STOKHAREKETLERI` − açık sipariş | GeraPOSWeb kullanıyor; bkz. sorunlar |

Depo transferi `ST_DepoTransferi` stok fişidir: çıkış satırı kaynak depoya, trigger'ın yazdığı ayna satır hedef depoya düşer (bkz. [STOKFISIDT](STOKFISIDT.md)). Stok toplamında (`STOKKART.GIREN/CIKAN`) transfer sayılmaz; depo bazında sayılır.

## Bilinen sorunlar

Ayrıntı ve öneriler için [Depo, sayım, transfer, lot/seri](../../../akislar/depo.md) sayfasına bakın.

## Açık sorular

- V1'deki DEPOMALIYETI/CIKISTUTARI/DEPOBAKIYESI/DEPOFARKI değerlerini hangi ekran yazıyor (masaüstü depo raporu mu)?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Depolar_ID` 🔑 identity | int |  | Birincil anahtar. FATURADT/STOKFISIDT/SIPARISDT/IRSALIYE/FATURA.Depolar_FID, STOKFISI.Depolar_FID2 (transfer hedefi) buraya bakar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `DEPOADI` | varchar(20) | ✓ | Depo adı (varchar(20)). Örnekler: 'MERKEZ', 'Merkez Depo', 'Şube Depo', 'DEPO 11'.<br>**siparis:** Şehir/marka bazlı depolar ('KAYSERİ TEŞHİR', 'ARÇELİK') — 14 depo.<br>**mezbaha:** Numaralı depolar ('DEPO 1'…'DEPO 11'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `DEPOMALIYETI` | decimal(18,6) | ✓ | Depo maliyeti — yalnız V1'de 2 depoda dolu; veritabanında yazan nesne yok (masaüstü Verim raporunun sakladığı değer, muhtemelen). Güncel sayılmamalı. | · | · | 14.3 | · | · | · | · | · | · | · | · |
| 4 | `CIKISTUTARI` | decimal(18,6) | ✓ | Çıkış tutarı — DEPOMALIYETI ile aynı durum (V1, yazan nesne yok). | · | · | 14.3 | · | · | · | · | · | · | · | · |
| 5 | `DEPOBAKIYESI` | decimal(18,6) | ✓ | Depo bakiyesi — DEPOMALIYETI ile aynı durum. | · | · | 14.3 | · | · | · | · | · | · | · | · |
| 6 | `DEPOFARKI` | decimal(18,6) | ✓ | Depo farkı — DEPOMALIYETI ile aynı durum. | · | · | 14.3 | · | · | · | · | · | · | · | · |
| 7 | `ADRES1` | varchar(50) | ✓ | Depo adresi. | · | · | · | · | · | · | 9.1 | · | · | · | · |
| 8 | `ADRES2` | varchar(50) | ✓ | Depo adresi 2. | 33.3 | · | · | · | · | · | 9.1 | **50.0** | · | · | · |
| 9 | `DEPOKODU` | varchar(10) | ✓ | Depo kodu ('01', '02'…; V21'de '1','2','3'). V8'de bir depoda boş. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **66.7** | **100.0** | **100.0** | **100.0** | **66.7** | **100.0** |
| 10 | `KaliteKontrol` | bit | ✓ | Kalite kontrol deposu bayrağı (View_IRSALIYE okuyor). Hiçbir veritabanında dolu değil. | · | · | · | · | · | · | · | · | · | · | · |
| 11 | `MevcudaEkleme` | bit | ✓ | 1 ise depo 'satılabilir' mevcuda katılmaz (View_AktifDepoToplamlari). Hiçbir veritabanında dolu değil — tüm depolar mevcuda dahil. | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (59):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`Depolar_FID`
- [DEPOLOKASYON](../tablolar/DEPOLOKASYON.md).`Depolar_FID`
- [DEPOSAY](../tablolar/DEPOSAY.md).`Depolar_FID`
- [DEPOSAYDT](../tablolar/DEPOSAYDT.md).`Depolar_FID`
- [DEPOTALEP](../tablolar/DEPOTALEP.md).`CikanDepolar_FID`
- [DEPOTALEP](../tablolar/DEPOTALEP.md).`GirenDepolar_FID`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md).`CikanDepolar_FID`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md).`GirenDepolar_FID`
- [FASONDT](../tablolar/FASONDT.md).`Depolar_FID`
- [FATURA](../tablolar/FATURA.md).`Depolar_FID`
- [FATURADT](../tablolar/FATURADT.md).`Depolar_FID`
- [FATURADT](../tablolar/FATURADT.md).`Depolar_FID2`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`Depolar_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`Depolar_FID2`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`Depolar_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`Depolar_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`Depolar_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`Depolar_FID`
- [LOKASYON](../tablolar/LOKASYON.md).`Depolar_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`Depolar_FID`
- [MUHBAGLANTISI](../tablolar/MUHBAGLANTISI.md).`Depolar_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`Depolar_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`Depolar_FID`
- [SERILER](../tablolar/SERILER.md).`Depolar_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`Depolar_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`Depolar_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`Depolar_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`Depolar_FID`
- [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md).`Depolar1_FID`
- [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md).`Depolar2_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Depolar_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Depolar_FID2`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`Depolar_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`Depolar_FID2`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`Depolar_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`Depolar_FID2`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`Depolar_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`Depolar_FID2`
- [URETIM](../tablolar/URETIM.md).`Depolar_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`Depolar_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`Depolar_FID`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md).`Depolar_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`Depolar_FID`
- [URETIMPLANDT](../tablolar/URETIMPLANDT.md).`Depolar_FID`
- [URETIMPLANMAMUL](../tablolar/URETIMPLANMAMUL.md).`Depolar_FID`
- [URETIMRCT](../tablolar/URETIMRCT.md).`Depolar_FID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md).`Depolar_FID`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md).`Depolar_FID`
- [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md).`Depolar_FID`
- [WEBSECENEK](../tablolar/WEBSECENEK.md).`Depolar_FID`
- [__DEPOSICAKLIK](../tablolar/__DEPOSICAKLIK.md).`Depolar_FID`
- [__DEPOTRANSFERBARKODDT](../tablolar/__DEPOTRANSFERBARKODDT.md).`Depolar_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`Depolar_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`Depolar_FID`
- [__URETIM](../tablolar/__URETIM.md).`Depolar_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`Depolar_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md).`Depolar_FID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md).`Depolar_FID`
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md).`Depolar_FID`

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (11):** [FN$DepolarBarkodLokasyon](../fonksiyonlar/FN$DepolarBarkodLokasyon.md), [FN$DepolarinStokMevcudu](../fonksiyonlar/FN$DepolarinStokMevcudu.md), [View_AktifDepoToplamlari](../viewler/View_AktifDepoToplamlari.md), [View_DEPOTALEP](../viewler/View_DEPOTALEP.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__DepolarinStokMevcuduRezervli](../fonksiyonlar/__DepolarinStokMevcuduRezervli.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_DEPOLAR | CLUSTERED | ✓ | ✓ | Depolar_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Depolar_ID |  |
| PK__DEPOLAR__CFA9E0E24F7CD00D | CLUSTERED | ✓ | ✓ | Depolar_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Depolar_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `1` · max `3` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 14 | min `1` · max `14` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 11 | min `1` · max `11` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 11 | min `1` · max `12` |
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Zelmira | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Brango | 100.0% | 4 | min `1` · max `4` |

??? abstract "DEPOADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `DEPO3` (1); `YAKUT` (1); `MERKEZ` (1) |
    | Rest·Altın | 100.0% | 1 | `Merkez Depo` (1) |
    | Sip·V1 | 100.0% | 14 | `KAYSERİ TAMİRAT` (1); `ARÇELİK` (1); `KAYSERİ TEŞHİR` (1); `ANKARA TAMİRAT` (1); `ANKARA TEŞHİR` (1); `ANKARA ARIZALI` (1); `GAZİANTEP TEŞHİR` (1); `ANTREPO` (1) |
    | Rest·V2 | 100.0% | 2 | `Şube Depo` (1); `Merkez Depo` (1) |
    | Mezb·V3 | 100.0% | 11 | `DEPO 11` (1); `DEPO 10` (1); `DEPO 9` (1); `DEPO 8` (1); `DEPO 7` (1); `DEPO 6` (1); `DEPO 5` (1); `DEPO 4` (1) |
    | Topt·V8 | 100.0% | 3 | `DEPO3` (1); `Şube Depo` (1); `Merkez Depo` (1) |
    | eTic·Adım | 100.0% | 11 | `KAYNAK - AHMET BASIN` (1); `10` (1); `09` (1); `08` (1); `07` (1); `06` (1); `05` (1); `04` (1) |
    | eTic·DBMob | 100.0% | 2 | `Şube Depo` (1); `Merkez Depo` (1) |
    | Ürt·Elitra | 100.0% | 3 | `REZERV DEPO` (1); `Üretim Depo` (1); `Ana Depo` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `DEPO3` (1); `Şube Depo` (1); `Merkez Depo` (1) |
    | Ürt·Brango | 100.0% | 4 | `Üretim Depo` (1); `Yarı Mamül Depo` (1); `Mamul Depo` (1); `Merkez Depo` (1) |

??? abstract "DEPOMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 14.3% | 2 | `14109215.18` (1); `17712186.11` (1) |

??? abstract "CIKISTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 14.3% | 2 | `127865592.54` (1); `71053524.07` (1) |

??? abstract "DEPOBAKIYESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 14.3% | 2 | `19745746.61` (1); `22240596.35` (1) |

??? abstract "DEPOFARKI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 14.3% | 2 | `133502123.97` (1); `75581934.31` (1) |

??? abstract "ADRES1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 9.1% | 1 | `Va***` (1) |

??? abstract "ADRES2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `Va***` (1) |
    | eTic·Adım | 9.1% | 1 | `Va***` (1) |
    | eTic·DBMob | 50.0% | 1 | `Va***` (1) |

??? abstract "DEPOKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `3` (1); `2` (1); `1` (1) |
    | Rest·Altın | 100.0% | 1 | `01` (1) |
    | Sip·V1 | 100.0% | 14 | `15` (1); `14` (1); `13` (1); `9` (1); `8` (1); `7` (1); `4` (1); `16` (1) |
    | Rest·V2 | 100.0% | 2 | `02` (1); `01` (1) |
    | Mezb·V3 | 100.0% | 11 | `11` (1); `10` (1); `09` (1); `08` (1); `07` (1); `06` (1); `05` (1); `04` (1) |
    | Topt·V8 | 66.7% | 2 | `02` (1); `01` (1) |
    | eTic·Adım | 100.0% | 11 | `11` (1); `10` (1); `09` (1); `08` (1); `07` (1); `06` (1); `05` (1); `04` (1) |
    | eTic·DBMob | 100.0% | 2 | `02` (1); `01` (1) |
    | Ürt·Elitra | 100.0% | 3 | `3` (1); `2` (1); `1` (1) |
    | Ürt·Zelmira | 66.7% | 2 | `02` (1); `01` (1) |
    | Ürt·Brango | 100.0% | 4 | `04` (1); `03` (1); `02` (1); `01` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 3 | 2026-10-20 07:35:01 |
| Rest·Altın | restoran | 1 | 2026-11-04 17:03:16 |
| Sip·V1 | siparis | 14 | 2026-10-13 12:28:52 |
| Rest·V2 | restoran | 2 | 2026-10-13 12:30:08 |
| Mezb·V3 | mezbaha | 11 | 2026-10-13 12:31:04 |
| Topt·V8 | toptan | 3 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 11 | 2026-10-17 12:38:04 |
| eTic·DBMob | eticaret | 2 | 2026-08-24 14:51:55 |
| Ürt·Elitra | uretim | 3 | 2026-09-22 10:05:59 |
| Ürt·Zelmira | uretim | 3 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 4 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOLAR.md`</small>
