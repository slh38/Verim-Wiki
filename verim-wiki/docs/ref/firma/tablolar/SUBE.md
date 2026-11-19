# SUBE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Şube kartı — pratikte **satış kanalı / belge grubu** olarak kullanılıyor (restoranda 'Paket'/'Adisyon', e-ticarette pazar yeri adları, siparişte 'Satis'/'Konsinye'). Şubeye özel e-fatura kullanıcısı ve serileri tanımlanabilir ama hiçbir DB'de dolu değil.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Sube_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 2 | `SubeAdi` | varchar(50) | ✓ | Şube adı.<br>**eticaret:** 'IDEFIX', 'HB-BNPL', 'AMAZON'… — pazar yeri kanalı.<br>**restoran:** 'Paket', 'Adisyon' — satışın kaynağı (paket servis / masa).<br>**siparis:** 'Satis', 'Konsinye', 'Adisyon'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |
| 3 | `Adres` | varchar(100) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 4 | `Il` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 5 | `Ilce` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 6 | `Telefon` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · |  |  |  |
| 7 | `EFaturaUsername` | varchar(30) | ✓ | Şubeye özel entegratör kullanıcısı (doluysa firma ayarı yerine kullanılır — GeraPOSWeb UyumSoftClientFactory). Boş. | · | · | · | · | · | · | · | · |  |  |  |
| 8 | `EFaturaPassword` | varchar(30) | ✓ | Şubeye özel entegratör şifresi — açık metin; profilde okunmadı. |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `EFaturaSerisi` | varchar(10) | ✓ | Şubeye özel e-Fatura serisi (3 harf). | · | · | · | · | · | · | · | · |  |  |  |
| 10 | `EArsivSerisi` | varchar(10) | ✓ | Şubeye özel e-Arşiv serisi. | · | · | · | · | · | · | · | · |  |  |  |
| 11 | `EIrsaliyeSerisi` | varchar(10) | ✓ | Şubeye özel e-İrsaliye serisi. | · | · | · | · | · | · | · | · |  |  |  |
| 12 | `EntegratorAdi` | varchar(25) | ✓ | Şubeye özel entegratör. | · | · | · | · | · | · | · | · |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (23):**

- [BANKAFISI](../tablolar/BANKAFISI.md).`Sube_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`Sube_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`Sube_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`Sube_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`Sube_FID`
- [CEKKART](../tablolar/CEKKART.md).`Sube_FID`
- [CEKKART_del](../tablolar/CEKKART_del.md).`Sube_FID`
- [DEKONTFISI](../tablolar/DEKONTFISI.md).`Sube_FID`
- [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md).`Sube_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`Sube_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`Sube_FID`
- [FATURA](../tablolar/FATURA.md).`Sube_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`Sube_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`Sube_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`Sube_FID`
- [KASAFISI](../tablolar/KASAFISI.md).`Sube_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`Sube_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`Sube_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`Sube_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`Sube_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Sube_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`Sube_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`Sube_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAFISI"] -->|Sube_FID| n1["SUBE"]
    n2["BANKAISLEM"] -->|Sube_FID| n1["SUBE"]
    n3["BANKAISLEM_DEL"] -->|Sube_FID| n1["SUBE"]
    n4["CEKBORDRO"] -->|Sube_FID| n1["SUBE"]
    n5["CEKBORDRO_DEL"] -->|Sube_FID| n1["SUBE"]
    n6["CEKKART"] -->|Sube_FID| n1["SUBE"]
    n7["CEKKART_del"] -->|Sube_FID| n1["SUBE"]
    n8["DEKONTFISI"] -->|Sube_FID| n1["SUBE"]
    n9["DEKONTFISI_DEL"] -->|Sube_FID| n1["SUBE"]
    n10["DEKONTISL"] -->|Sube_FID| n1["SUBE"]
    n11["DEKONTISL_DEL"] -->|Sube_FID| n1["SUBE"]
    n12["FATURA"] -->|Sube_FID| n1["SUBE"]
    n13["FATURA_DEL"] -->|Sube_FID| n1["SUBE"]
    n14["IRSALIYE"] -->|Sube_FID| n1["SUBE"]
    n15["IRSALIYE_DEL"] -->|Sube_FID| n1["SUBE"]
    n16["KASAFISI"] -->|Sube_FID| n1["SUBE"]
    n17["KASAISLEM"] -->|Sube_FID| n1["SUBE"]
    n18["KULLANICIVARSAYILAN"] -->|Sube_FID| n1["SUBE"]
    n19["POSTAHSIL"] -->|Sube_FID| n1["SUBE"]
    n20["SIPARIS"] -->|Sube_FID| n1["SUBE"]
    n21["STOKFISI"] -->|Sube_FID| n1["SUBE"]
    n22["TAKSITPLANI"] -->|Sube_FID| n1["SUBE"]
    n23["TAKSITPLANI_DEL"] -->|Sube_FID| n1["SUBE"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [CARIEXTR](../viewler/CARIEXTR.md), [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SUBE | CLUSTERED | ✓ | ✓ | Sube_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Sube_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 17 | min `1` · max `17` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 6 | min `1` · max `6` |
    | eTic·DBMob | 100.0% | 6 | min `1` · max `6` |

??? abstract "SubeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 17 | `IDEFIX` (1); `HB-BNPL` (1); `AMAZON` (1); `PZRM` (1); `TCMX` (1); `YAKUT ŞUBE` (1); `CCSEP` (1); `PTT` (1) |
    | Rest·Altın | 100.0% | 2 | `Paket` (1); `Adisyon` (1) |
    | Sip·V1 | 100.0% | 3 | `Konsinye` (1); `Satis` (1); `Adisyon` (1) |
    | Rest·V2 | 100.0% | 2 | `Adisyon` (1); `Paket` (1) |
    | Mezb·V3 | 100.0% | 1 | `Adisyon` (1) |
    | Topt·V8 | 100.0% | 3 | `Konsinye` (1); `Adisyon` (1); `Satis` (1) |
    | eTic·Adım | 100.0% | 6 | `IDEFIX` (1); `HB` (1); `N11` (1); `PZRM` (1); `TRD` (1); `Satis` (1) |
    | eTic·DBMob | 100.0% | 6 | `N11` (1); `PZRM` (1); `ŞUBE` (1); `MERKEZ` (1); `HB` (1); `TRD` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 17 | 2026-01-17 15:45:10 |
| Rest·Altın | restoran | 2 | 2026-06-05 10:30:46 |
| Sip·V1 | siparis | 3 | 2026-02-03 09:32:08 |
| Rest·V2 | restoran | 2 | 2026-04-04 15:52:02 |
| Mezb·V3 | mezbaha | 1 | 2026-02-24 23:07:40 |
| Topt·V8 | toptan | 3 | 2026-01-19 22:46:27 |
| eTic·Adım | eticaret | 6 | 2026-01-08 17:00:14 |
| eTic·DBMob | eticaret | 6 | 2026-03-11 14:55:55 |
| Ürt·Elitra | uretim | 0 | 2026-02-18 16:48:04 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:07 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:28:15 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SUBE.md`</small>
