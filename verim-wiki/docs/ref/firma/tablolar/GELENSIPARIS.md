# GELENSIPARIS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Verim çekirdek web siparişi aktarım başlığı (cari bilgisi, tutar, Siparis_FID'e dönüşüm, SiparisKaynagi; WebPass kolonu açık metin şifre). Hiçbir veritabanında kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GelenSiparis_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `HesapKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HesapAdi` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Saat` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Aciklama` | varchar(100) / varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `DURUMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `GelenSiparisNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Ili` | varchar(20) / varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Ilcesi` | varchar(20) / varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `FaturaAdresi` | varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `SevkAdresi` | varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `VergiDairesi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `VergiNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Telefon` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `CepTel` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Mail` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `KdvDurumu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `KdvTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `ParaBirimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `WebCariKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `WebPass` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `Indirim` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `IslemTipi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `KalemIndirim` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 30 | `Aciklama2` | varchar(100) / varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Aciklama3` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `NetTutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `SiparisKaynagi` | varchar(100) / varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [GELENSIPARISDT](../tablolar/GELENSIPARISDT.md).`GelenSiparis_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GELENSIPARIS"] -->|CariKart_FID| n1["CARIKART"]
    n0["GELENSIPARIS"] -->|Siparis_FID| n2["SIPARIS"]
    n0["GELENSIPARIS"] -->|Plasiyer_FID| n3["PLASIYER"]
    n4["GELENSIPARISDT"] -->|GelenSiparis_FID| n0["GELENSIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [SP$GelenSiparisIptalKontrol](../prosedurler/SP$GelenSiparisIptalKontrol.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GELENSIPARIS | CLUSTERED | ✓ | ✓ | GelenSiparis_ID |  |
| PK_GELENSIPARIS | CLUSTERED | ✓ | ✓ | GelenSiparis_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:42 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:06 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:18:20 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:21:50 |
| Mezb·V3 | mezbaha | 0 | 2026-10-05 18:23:09 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:24:34 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:12 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:02:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:10 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:43 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GELENSIPARIS.md`</small>
