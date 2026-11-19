# POSTAHSIL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatı başlığı (kart, cari, tutar, taksit). Insert trigger'ı cariye ve taksit planına yazar. Hiçbir veritabanında başlık kalmamış; V1'de 14.412 başlık silinmiş (POSTAHSIL_DEL) ve satırları yetim kalmış (bkz. POSTAHSILDT).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosTahsil_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `HESAPNO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `BANKAHESAPADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BELGENO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `SERINO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `TUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `BORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `ALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `TLBORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `TLALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `TAKSITSAYISI` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `KARTSAHIBI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `BANKAADI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `KENDIBANKASI` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `BASKABANKA` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `CALISMASEKLI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `DONEMNO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `BakiyeBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `FaizTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 39 | `VadeUygula` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 40 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 41 | `SAAT` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 42 | `Upt_Flg` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 43 | `Muhasebe` | varchar(2) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 44 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 45 | `Aktarim` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 46 | `TaksitOdemesi` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 47 | `KrediCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 48 | `ONAY` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 49 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 50 | `TaksitPlani_FID` | int | ✓ | → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 51 | `TaksitPlaniDT_FID` | int | ✓ | → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 52 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 53 | `PosTahsil_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 54 | `Fatura_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `KrediCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `TaksitPlaniDT_FID` → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [POSTAHSILDT](../tablolar/POSTAHSILDT.md).`PosTahsil_FID`
- [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md).`PosTahsil_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSTAHSIL"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["POSTAHSIL"] -->|Fatura_FID| n2["FATURA"]
    n0["POSTAHSIL"] -->|BankaIslem_FID| n3["BANKAISLEM"]
    n0["POSTAHSIL"] -->|CariKart_FID| n4["CARIKART"]
    n0["POSTAHSIL"] -->|Plasiyer_FID| n5["PLASIYER"]
    n0["POSTAHSIL"] -->|VFDekontisl_FID| n6["DEKONTISL"]
    n0["POSTAHSIL"] -->|Sube_FID| n7["SUBE"]
    n0["POSTAHSIL"] -->|KrediCariKart_FID| n4["CARIKART"]
    n0["POSTAHSIL"] -->|OzelKod_FID| n8["OZELLIST"]
    n0["POSTAHSIL"] -->|TaksitPlani_FID| n9["TAKSITPLANI"]
    n0["POSTAHSIL"] -->|TaksitPlaniDT_FID| n10["TAKSITPLANIDT"]
    n0["POSTAHSIL"] -->|IndMasHiz_FID| n11["INDMASHIZ"]
    n12["POSTAHSILDT"] -->|PosTahsil_FID| n0["POSTAHSIL"]
    n13["POSTAHSILDT_DEL"] -->|PosTahsil_FID| n0["POSTAHSIL"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md) | DELETE |  |
| [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md) | INSERT |  |
| [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md)

**Okuyanlar (14):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_POSTAHSIL](../viewler/View_POSTAHSIL.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POSTAHSIL | CLUSTERED | ✓ | ✓ | PosTahsil_ID |  |
| PK_POSTAHSIL_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | PosTahsil_ID |  |
| PK__POSTAHSL__8A62CFB370A8B9AE | CLUSTERED | ✓ | ✓ | PosTahsil_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:50 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSTAHSIL.md`</small>
