# HESAPPLANI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe hesap planı (Tekdüzen). Altın, V1 ve V8'de aynı 308 satırlık standart plan var (yalnız 3 haneli ana hesaplar: 100 KASA … 9xx); V21, V2 ve V3'te tablo boş. BORC/ALACAK, MUHFISIDT trigger'larıyla hesap kodunun her kırılımına artımlı yazılır; hiç muhasebe fişi olmadığından her yerde boş.

## Açıklama

## Nasıl çalışır

Bir `MUHFISIDT` satırı eklenince trigger hesap kodunu noktalardan böler ve her ön ek için `HESAPPLANI.BORC/ALACAK`'a ekler (`120.01.005` → `120`, `120.01`, `120.01.005`). Güncellemede eski koddan düşüp yeni koda ekler, silmede düşer. `SP$BakimHesapPlaniToplamlari` tüm toplamları sıfırlayıp `MUHFISIDT`'den yeniden kurar.

Hiçbir veritabanında muhasebe fişi olmadığından bu toplamlar boş. Verim'in muhasebe tarafı bu müşterilerde kullanılmıyor; muhasebe muhtemelen dışarıda, mali müşavirin programında tutuluyor.

## Bilinen sorunlar

1. Trigger'lardaki değişkenler `varchar(20)`, kolon `varchar(30)`. 20 karakteri aşan hesap kodu kesilir ve toplam yanlış satıra yazılır.
2. Trigger'lar tek satır varsayıyor (`SELECT @x = … FROM inserted`). Çok satırlı insert/update'te yalnız bir satır toplama girer.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `HesapPlani_ID` 🔑 identity | int |  | Birincil anahtar. |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `HESAPKODU` | varchar(30) |  | Hesap kodu. Kırılımlar noktayla ayrılır ('120.01.005'); trigger'lar her ön eki ('120', '120.01', '120.01.005') ayrı satır olarak arar. Veride yalnız 3 haneli ana hesaplar var. |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `HESAPADI` | varchar(100) | ✓ | Hesap adı (Tekdüzen adları: 'KASA HESABI', 'ALICILAR'…). Profilde ad kuralı yüzünden maskeli görünür; kişisel veri değildir. |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama (boş). |  | · | · |  |  | · | · | · | · | · | · |
| 5 | `OZELKOD` | varchar(30) | ✓ | Özel kod (boş). |  | · | · |  |  | · | · | · | · | · | · |
| 6 | `BORC` | decimal(18,6) | ✓ | Hesaba ve alt kırılımlarına işlenmiş muhasebe fişi borç toplamı (TGR_MuhFisiDT_*). Veride boş. |  | · | · |  |  | · | · | · | · | · | · |
| 7 | `ALACAK` | decimal(18,6) | ✓ | Alacak toplamı (aynı mekanizma). Veride boş. |  | · | · |  |  | · | · | · | · | · | · |
| 8 | `BAKIYE` | decimal(18,6) | ✓ | Bakiye (kullanılmıyor). |  | · | · |  |  | · | · | · | · | · | · |
| 9 | `BORCBAKIYE` hesaplanan | decimal(19,6) | ✓ | Hesaplanmış kolon: BORC − ALACAK &gt; 0 ise o fark, değilse NULL. |  | · | · |  |  | · | · | · | · | · | · |
| 10 | `ALACAKBAKIYE` hesaplanan | decimal(19,6) | ✓ | Hesaplanmış kolon: ALACAK − BORC &gt; 0 ise o fark, değilse NULL. |  | · | · |  |  | · | · | · | · | · | · |
| 11 | `TABLODURUMU` | varchar(2) | ✓ | Bilançoda hangi bakiyenin alınacağı: 'A' → ALACAKBAKIYE, 'B' → BORCBAKIYE (View_BilancoListesi, FN$DonemselBilanco). Altın ve V8'de yalnız 57 hesapta 'A' var: adında '(-)' olan hesaplar (düzenleyici hesaplar, birikmiş amortismanlar, 6xx indirim/maliyet/gider hesapları); diğerleri NULL. V1'de hepsi A/B dolu. |  | 18.5 | **100.0** |  |  | 18.5 | **100.0** | 18.5 | **99.0** | 18.5 | **100.0** |
| 12 | `SEVIYE` | smallint | ✓ | Kırılım seviyesi (veride boş). |  | · | · |  |  | · | · | · | 1.0 | · | · |
| 14 | `SECIM` | bit | ✓ | Ekranda seçim işareti. |  | · | · |  |  | · | · | · | · | – | · |
| 15 | `TABLOTUTARI` hesaplanan | decimal(18,6) / decimal(19,6) | ✓ | Hesaplanmış kolon: TABLODURUMU 'A' ise alacak bakiyesi, değilse borç bakiyesi (pozitifse). |  | · | · |  |  | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (16):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`IslemHesapPlani_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`MasrafHesapPlani_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`IslemHesapPlani_FID`
- [CARIKART](../tablolar/CARIKART.md).`HesapPlani_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`HesapPlani_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`IslemHesapPlani_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`AlisHesapPlani_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`AlisIadeHesapPlani_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`SatisHesapPlani_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`SatisIadeHesapPlani_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`FonHesapPlani_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`IslemHesapPlani_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`StopajHesapPlani_FID`
- [KASAKART](../tablolar/KASAKART.md).`HesapPlani_FID`
- [MUHFISIDT](../tablolar/MUHFISIDT.md).`HesapPlani_FID`
- [MUHFISIDT_DEL](../tablolar/MUHFISIDT_DEL.md).`HesapPlani_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAISLEM"] -->|IslemHesapPlani_FID| n1["HESAPPLANI"]
    n0["BANKAISLEM"] -->|MasrafHesapPlani_FID| n1["HESAPPLANI"]
    n2["BANKAISLEM_DEL"] -->|IslemHesapPlani_FID| n1["HESAPPLANI"]
    n3["CARIKART"] -->|HesapPlani_FID| n1["HESAPPLANI"]
    n4["DEKONTISL"] -->|HesapPlani_FID| n1["HESAPPLANI"]
    n4["DEKONTISL"] -->|IslemHesapPlani_FID| n1["HESAPPLANI"]
    n5["INDMASHIZ"] -->|AlisHesapPlani_FID| n1["HESAPPLANI"]
    n5["INDMASHIZ"] -->|SatisHesapPlani_FID| n1["HESAPPLANI"]
    n5["INDMASHIZ"] -->|AlisIadeHesapPlani_FID| n1["HESAPPLANI"]
    n5["INDMASHIZ"] -->|SatisIadeHesapPlani_FID| n1["HESAPPLANI"]
    n6["KASAISLEM"] -->|IslemHesapPlani_FID| n1["HESAPPLANI"]
    n6["KASAISLEM"] -->|StopajHesapPlani_FID| n1["HESAPPLANI"]
    n6["KASAISLEM"] -->|FonHesapPlani_FID| n1["HESAPPLANI"]
    n7["KASAKART"] -->|HesapPlani_FID| n1["HESAPPLANI"]
    n8["MUHFISIDT"] -->|HesapPlani_FID| n1["HESAPPLANI"]
    n9["MUHFISIDT_DEL"] -->|HesapPlani_FID| n1["HESAPPLANI"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [SP$BakimHesapPlaniToplamlari](../prosedurler/SP$BakimHesapPlaniToplamlari.md), [TGR_MuhFisiDT_After_Delete](../triggerlar/TGR_MuhFisiDT_After_Delete.md), [TGR_MuhFisiDT_After_Insert](../triggerlar/TGR_MuhFisiDT_After_Insert.md), [TGR_MuhFisiDT_After_Update](../triggerlar/TGR_MuhFisiDT_After_Update.md)

**Okuyanlar (9):** [FN$DonemselBilanco](../fonksiyonlar/FN$DonemselBilanco.md), [FN$EDefterDokumu](../fonksiyonlar/FN$EDefterDokumu.md), [FN$HizliEDefterDokumu](../fonksiyonlar/FN$HizliEDefterDokumu.md), [FN$IkıTarihArasiBilanco](../fonksiyonlar/FN$IkıTarihArasiBilanco.md), [FN$IkiTarihArasiMizan](../fonksiyonlar/FN$IkiTarihArasiMizan.md), [HESAPPLANI](../tablolar/HESAPPLANI.md), [View_BilancoListesi](../viewler/View_BilancoListesi.md), [View_CARIKART](../viewler/View_CARIKART.md), [View_INDMASHIZ](../viewler/View_INDMASHIZ.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_HESAPPLANI | CLUSTERED | ✓ | ✓ | HesapPlani_ID |  |
| IX_HESAPPLANI_HESAPADI_UNQ | NONCLUSTERED |  |  | HESAPADI |  |
| IX_HESAPPLANI_HESAPKODU_UNQ | NONCLUSTERED |  | ✓ | HESAPKODU |  |
| PK__HSPPLANI__8A62CFB310566F31 | CLUSTERED | ✓ | ✓ | HesapPlani_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "HesapPlani_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 308 | min `1` · max `308` |
    | Sip·V1 | 100.0% | 308 | min `1` · max `308` |
    | Topt·V8 | 100.0% | 308 | min `1` · max `308` |
    | eTic·Adım | 100.0% | 308 | min `1` · max `308` |
    | eTic·DBMob | 100.0% | 308 | min `1` · max `308` |
    | Ürt·Elitra | 100.0% | 310 | min `1` · max `310` |
    | Ürt·Zelmira | 100.0% | 308 | min `1` · max `308` |
    | Ürt·Brango | 100.0% | 308 | min `1` · max `308` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | Sip·V1 | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | Topt·V8 | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | eTic·Adım | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | eTic·DBMob | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | Ürt·Elitra | 100.0% | 310 | `320.35.007` (1); `320.35` (1); `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1) |
    | Ürt·Zelmira | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | Ürt·Brango | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | Sip·V1 | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | Topt·V8 | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | eTic·Adım | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | eTic·DBMob | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | Ürt·Elitra | 100.0% | 264 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | Ürt·Zelmira | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | Ürt·Brango | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |

??? abstract "TABLODURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 18.5% | 1 | `A` (57) |
    | Sip·V1 | 100.0% | 2 | `A` (251); `B` (57) |
    | Topt·V8 | 18.5% | 1 | `A` (57) |
    | eTic·Adım | 100.0% | 2 | `A` (251); `B` (57) |
    | eTic·DBMob | 18.5% | 1 | `A` (57) |
    | Ürt·Elitra | 99.0% | 2 | `B` (180); `A` (127) |
    | Ürt·Zelmira | 18.5% | 1 | `A` (57) |
    | Ürt·Brango | 100.0% | 2 | `A` (251); `B` (57) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.0% | 2 | `1` (2); `2` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:13 |
| Rest·Altın | restoran | 308 | 2026-11-04 17:03:39 |
| Sip·V1 | siparis | 308 | 2026-10-13 12:29:05 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:54 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:23 |
| Topt·V8 | toptan | 308 | 2026-10-13 12:32:21 |
| eTic·Adım | eticaret | 308 | 2026-10-17 12:38:30 |
| eTic·DBMob | eticaret | 308 | 2026-08-24 14:51:39 |
| Ürt·Elitra | uretim | 310 | 2026-09-22 10:04:54 |
| Ürt·Zelmira | uretim | 308 | 2026-03-30 09:30:30 |
| Ürt·Brango | uretim | 308 | 2026-11-11 10:37:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/HESAPPLANI.md`</small>
