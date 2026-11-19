# __HIZMETESLESTIR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Gelen fatura satırı adı → masraf/hizmet kartı (INDMASHIZ) eşleme sözlüğü. Pazar yeri komisyon, kargo, reklam faturaları ve gider faturaları içeri alınırken satır metni bu tabloyla bir masraf/hizmet kartına bağlanıyor (muhtemelen gelen e-Fatura aktarımı). Yalnız V21'de (1.331 satır).

## Açıklama

## Not

Veritabanında okuyan/yazan nesne yok; GeraPOSWeb kaynak kodunda da geçmiyor. Kayıtlar dış bir aktarım aracından geliyor. Gıda ürün adlarının 'MUTFAK MASRAFI'na eşlenmesi ofis mutfak alımlarının gider olarak işlendiğini gösteriyor. Pazar yeri hizmet satırları ise komisyon ve kargo masraf kartlarına bağlanıyor.

## Açık sorular

- __HIZMETESLESTIR'i hangi uygulama yazıp okuyor (gelen e-Fatura aktarımı mı)? Veritabanında ve GeraPOSWeb'de kullanan kod yok. [veri karşılaştırması]
- Eşleşmede metin birebir mi aranıyor? Sipariş numarası içeren satırlar her seferinde yeni kayıt açıyor gibi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |
| 2 | `HizmetAdi` | nvarchar(100) | ✓ | Gelen faturadaki satır metni, tam olarak ('&lt;sipariş no&gt; - MP Teslimat İşlem Bedeli', '- - Kargo Faturası', '602.001.000026 - DIGER GELIRLER EKSIK FATURA', ürün adları). Aynı hizmetin her sipariş numarası ayrı satır. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |
| 3 | `HizmetKart_FID` | int | ✓ | INDMASHIZ.IndMasHiz_ID (katalogda hedef çözülmemişti; V21'de birleştirme sorgusuyla doğrulandı). En çok: 2 MUTFAK MASRAFI (357), 1 KARGO BEDELİ (258), 2042 Kargo Bedeli (183), 10 İnternet reklam (98), 1033 'Sipariş No:' (96). | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `HizmetKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___HIZMETESLESTIR | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1332 | min `1` · max `2334` |
    | eTic·Adım | 100.0% | 1593 | min `1` · max `1593` |
    | eTic·DBMob | 100.0% | 551 | min `1` · max `1550` |
    | Ürt·Brango | 100.0% | 66 | min `1` · max `66` |

??? abstract "HizmetAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 965 | `[10 haneli numara] - MP Teslimat İşlem Bedeli` (148); `Sip.No:[10 haneli numara]` (119); `Gönderici Ödemeli Hizmet Geliri-BTK''ya Tabi` (78); `Alıcı Ödemeli Hizmet Geliri-BTK''ya Tabi` (75); `1ZW5922E[10 haneli numara] - 1ZW5922E[10 haneli numara] gönderilerine ait na…` (24); `MP Müş.Memn.Yansıtma Sip. No: [10 haneli numara]` (22); `BÜYÜK BOY 20''Lİ ÇÖP TORBASI PROTEX` (21); `ORTA BOY 30''LU ÇÖP TORBASI PROTEX` (18) |
    | eTic·Adım | 100.0% | 1534 | `SM KARPUZ 1''INCI SINIF KG` (18); `MP Müş.Memn.Yansıtma Sip. No: [10 hane]` (12); `YUMURTA 30''LU 53-62 G BİLİ BİLİ` (8); `SM KAVUN 1''INCI SINIF KG` (7); `TEMİZLİK BEZİ SARI 38*40CM 5''Lİ MR.GREEN` (4); `VIKING SODA MATIK 500GR` (4); `BULAŞIK SÜNGERİ OLUKLU 5''Lİ MR GREEN` (3); `ÇÖP TORBASI ORTA BOY 30''LU PROTEX` (3) |
    | eTic·DBMob | 100.0% | 511 | `Sip.No:[10 hane]` (204); `[10 hane] - MP Teslimat İşlem Bedeli` (166); `MP Müş.Memn.Yansıtma Sip. No: [10 hane]` (31); `MP Müş.Memn.Yansıtma SIP.NO:[10 hane]` (9); `Alıcı Ödemeli Hizmet Geliri-BTK''ya Tabi` (8); `Posta Hizmet Geliri` (8); `600.001.000001 - ONLINE ALISVERIS KOMISYON GELIRLERI` (5); `Stok` (5) |
    | Ürt·Brango | 100.0% | 59 | `KARGO TAŞIMA HİZMET BEDELİ` (3); `DİĞER SAĞLIK HİZMETİ` (2); `TAZE BAGET (120GR) - 3 KOLI` (2); `DANA KUŞBAŞI - 1 KOLI` (2); `DANA KIYMA - 1 KOLI` (2); `ARO SIVI EL SABUNU 20L  OKYANU` (2); `ODA KONAKLAMA - ODA KONAKLAMA` (1); `MALZM. - MALZEME` (1) |

??? abstract "HizmetKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 43 | min `1` · max `3050` |
    | eTic·Adım | 100.0% | 110 | min `2` · max `161` |
    | eTic·DBMob | 100.0% | 11 | min `1` · max `12` |
    | Ürt·Brango | 100.0% | 12 | min `1` · max `94` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1.332 | 2026-01-01 09:08:50 |
| Rest·Altın | restoran | 0 | 2023-01-16 11:49:26 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 1.593 | 2026-01-06 00:01:26 |
| eTic·DBMob | eticaret | 551 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 66 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HIZMETESLESTIR.md`</small>
