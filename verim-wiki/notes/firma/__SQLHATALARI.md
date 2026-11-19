---
ozet: "🟧 Yerel prosedürlerin CATCH bloklarında yakalanan SQL hataları (kod, şiddet, prosedür, satır, mesaj, tarih). Hatayı çağırana iletmek yerine buraya yazıp sessizce bitiyorlar. V21'de 8.363.088 satır, bunların 8.363.056'sı tek bir sonsuz döngüden (1 Ocak 2026); Altın 220.224."
durum: taslak
kolonlar:
  Hata_ID:
    genel: Birincil anahtar.
  HataKodu:
    genel: "ERROR_NUMBER(): 547 yabancı anahtar ihlali, 1205 deadlock, 2812 prosedür bulunamadı…"
  HataSiddeti:
    genel: ERROR_SEVERITY().
  HataDegeri:
    genel: ERROR_STATE().
  HataProseduru:
    genel: "Hatanın oluştuğu nesne (__FaturaIslemleri, TGR_FaturaDT_After_Update, __STOKKART_Update…)."
  HataSatiri:
    genel: Hata satırı (prosedür tanımı içinde).
  HataMesaji:
    genel: Hata metni.
  IslemBilgisi:
    genel: "Ek bilgi; veride hep boş ('')."
  IslemTarihi:
    genel: GETDATE().
kaynaklar:
  - "Yazanlar: __FaturaIslemleri, __FaturaWebIslemleri, __SiparisWebIslemleri (CATCH blokları)"
  - "V21'de salt okuma sorgusu: prosedür × hata kodu × tarih dağılımı"
sorular:
  - "1 Ocak 2026'da V21'de ne oldu? POS hangi fatura ID'siyle satış denedi ve süreç nasıl durduruldu?"
---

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
