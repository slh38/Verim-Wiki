# __TYSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Trendyol mağaza bağlantı ayarları (satıcı ID, API kullanıcı/şifre, varsayılan kargo, iade/sevk adresi, cari hesap kodu öneki). Diğer pazar yerlerinin __XXSECENEKLER tabloları aynı kalıptadır. API kimlik bilgileri açık metin tutulur.

## Açıklama

## Aynı kalıptaki ayar tabloları

`__HBSECENEKLER`, `__N11SECENEKLER`, `__AMAZONSECENEKLER`, `__PAZARAMASECENEKLER`, `__IDEFIXSECENEKLER`, `__CICEKSEPETISECENEKLER`, `__EPTTSECENEKLER`, `__GGSECENEKLER`, `__MODANISASECENEKLER`, `__SEFAMERVESECENEKLER`, `__KOCTASSECENEKLER`, `__TICIMAXSECENEKLER`, `__WOOSECENEKLER`, `__AKAKCESECENEKLER`, `__ODUYOSECENEKLER`, `__ETICARETSECENEKLER`. Ortak alanlar: aktiflik, API kimliği, kargo kodu çekme, **cari hesap kodu öneki** (`…HesapKoduBaslangic`), cari muhasebe kodu, mağaza adı.

## Güvenlik

- Tüm pazar yeri API anahtarları/şifreleri **açık metin** saklanıyor; veritabanı yedeğini alan herkes mağaza hesaplarına erişebilir. `__ETICARETSECENEKLER` ayrıca site veritabanı bağlantı bilgisi, FTP ve e-posta şifresi tutuyor.
- Wiki profilleri bu tablolarda değer örneği tutmaz (`tools/profile_columns.py` → `is_credential`).
- API tasarımında kimlik bilgileri veritabanı dışında (şifreli yapılandırma / gizli kasa) tutulmalı.

## Açık sorular

- V21'de 2 Trendyol mağazası tanımlı; hangisi aktif, ürün eşleştirmesi (__TY_STOK) mağaza ayırmadığına göre ikisi aynı ürünleri mi satıyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Aktif` | bit | ✓ | Mağaza aktif. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 2 | `SupplierId` | varchar(50) | ✓ | Trendyol satıcı ID'si. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 3 | `UserName` | varchar(50) | ✓ | Trendyol **API anahtarı** (kolon adı kullanıcı adı ama değer API key biçiminde). Gizli bilgi. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 4 | `Password` | varchar(50) | ✓ | Trendyol **API secret** — açık metin. Gizli bilgi; profil okunmaz. |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `CariMuhasebeKodu` | varchar(50) | ✓ | Cari muhasebe kodu (boş). | · |  |  |  |  |  | · | · |  | – |  |
| 6 | `VarsayilanKargo` | varchar(50) | ✓ | Varsayılan kargo firması. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 7 | `IadeAdresi` | int | ✓ | Trendyol iade adresi ID'si. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 8 | `SevkAdresi` | int | ✓ | Trendyol sevk adresi ID'si. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 9 | `KisaAd` | varchar(50) | ✓ | Mağaza kısa adı (sipariş/fatura önekinde, muhtemelen). | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 10 | `KargoKoduGetir` | bit | ✓ | Kargo takip kodunu çek. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 11 | `TYHesapKoduBaslangic` | varchar(20) | ✓ | Pazar yeri carilerinin hesap kodu öneki — gelen sipariş için açılan/kullanılan cari ('TRENDYOL00001' gibi). | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 12 | `MagazaAdi` | varchar(50) | ✓ | Mağaza adı (boş). | · |  |  |  |  |  | · | · |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "IadeAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `154267` · max `7090555` |
    | eTic·Adım | 100.0% | 1 | min `277447` · max `277447` |
    | eTic·DBMob | 100.0% | 1 | min `300494` · max `300494` |

??? abstract "SevkAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `154268` · max `7090556` |
    | eTic·Adım | 100.0% | 1 | min `277446` · max `277446` |
    | eTic·DBMob | 100.0% | 1 | min `300493` · max `300493` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2 | 2026-01-01 09:09:05 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:20:33 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:31 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:31 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TYSECENEKLER.md`</small>
