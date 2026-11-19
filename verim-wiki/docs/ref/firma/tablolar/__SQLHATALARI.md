# __SQLHATALARI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Yerel prosedürlerin CATCH bloklarında yakalanan SQL hataları (kod, şiddet, prosedür, satır, mesaj, tarih). Hatayı çağırana iletmek yerine buraya yazıp sessizce bitiyorlar. V21'de 8.363.088 satır, bunların 8.363.056'sı tek bir sonsuz döngüden (1 Ocak 2026); Altın 220.224.

## Açıklama

## V21'deki hata fırtınası

| Prosedür | Kod | Adet | Zaman |
|---|---|---|---|
| `__FaturaIslemleri` | 547 (`FK_FATURADT_FATURA`, satır 617) | 8.363.056 | 1 Ocak 2026, 11:30–19:00 |
| `__FaturaIslemleri` | 2812 (`SP$AltStokToplamlariniHesapla` bulunamadı) | 29 | 1 Ocak 2026 |
| `TGR_FaturaDT_After_Update` | 1205 deadlock | 2 | Mart, Haziran 2026 |
| `__STOKKART_Update` | 1205 deadlock | 1 | Eylül 2026 |

`__FaturaIslemleri` hata alınca işlemi sınırsız tekrar deniyor (`WHILE(@hataVar = 1)`, bkz. [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)). Kalıcı bir yabancı anahtar hatası 7,5 saat boyunca saniyede yaklaşık 310 satır yazdırmış. Fatura satırı, var olmayan bir fatura başlığına bağlanmaya çalışıyordu. Yıl açılış günü olduğu için, POS'un önceki yıl veritabanından kalan bir fatura ID'siyle satış denemiş olması muhtemel; bu doğrulanmadı. Ayrıca `SP$AltStokToplamlariniHesapla` prosedürü V21'de yok, dolayısıyla alt stoklu ürün satışı bu yolda hata veriyor.

## API için

- Tablo büyüdükçe sorgu yavaşlıyor; düzenli temizlik (arşivleme) gerekiyor.
- Yerel prosedürleri API'den çağırırken dönüş değeri yetmez. Çağrıdan hemen sonra bu tabloya yeni satır düşüp düşmediği de kontrol edilmeli.

## Açık sorular

- 1 Ocak 2026'da V21'de ne oldu? POS hangi fatura ID'siyle satış denedi ve süreç nasıl durduruldu?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Hata_ID` 🔑 identity | int |  | Birincil anahtar. |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `HataKodu` | int | ✓ | ERROR_NUMBER(): 547 yabancı anahtar ihlali, 1205 deadlock, 2812 prosedür bulunamadı… |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `HataSiddeti` | int | ✓ | ERROR_SEVERITY(). |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `HataDegeri` | int | ✓ | ERROR_STATE(). |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `HataProseduru` | nvarchar(128) | ✓ | Hatanın oluştuğu nesne (__FaturaIslemleri, TGR_FaturaDT_After_Update, __STOKKART_Update…). |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `HataSatiri` | int | ✓ | Hata satırı (prosedür tanımı içinde). |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `HataMesaji` | nvarchar(4000) | ✓ | Hata metni. |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `IslemBilgisi` | text | ✓ | Ek bilgi; veride hep boş (''). |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `IslemTarihi` | datetime | ✓ | GETDATE(). |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SQLHATALARI | CLUSTERED | ✓ | ✓ | Hata_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 8.363.088 | 2026-01-01 09:09:02 |
| Rest·Altın | restoran | 220.224 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 5 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 1 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SQLHATALARI.md`</small>
