**Denetim sonucu — 0 kritik, 3 yüksek, 5 orta bulgu.**

Satır numaraları, aksi belirtilmedikçe `KasaYazmaKomutlari.cs` dosyasına aittir.

| No | Satır | Bulgu | Öneri |
|---|---|---|---|
| **Y1** | 181–187 | `FisSil` bağ denetimi eksik. `KrediCariKart_FID` dolu satır kabul ediliyor. Silme trigger’ı normal cari toplamlarını geri almıyor ve taksit hesaplamasını çalıştırıyor. `TaksitPlaniDT_FID`, `Siparis_FID`, `Fatura_FID2`, `Fatura_UUID`, `CekBordro_FID`, `CekBordroDT_FID`, `BankaKart_FID`, `KarsiKasaKart_FID` de denetlenmiyor. | Tekil işlemdeki 253–258 bağ denetimini ortaklaştır. |
| **Y2** | 170–187 | Başlık ve satır tutarlılığı doğrulanmıyor. Satırsız fiş, carisiz satır, farklı seri/tarih, ters yön, farklı toplam, dövizli veya kurlu satır kabul ediliyor. Trigger kasa ve cari toplamlarını farklı tutar kolonlarından düşüyor. | Başlık ve satırları kilit altında karşılaştır. En az bir satır, cari, yön, seri, tarih, TL ve tutar eşitliği ara. |
| **Y3** | 170–185, 192–196 | Başlık ve cari listesi kilitten önce okunuyor. Başlık kilitlendiğinde yalnız ID okunuyor, son satır sorgusunda cari kimliği alınmıyor. `READ COMMITTED` altında arada değişen fiş eski bilgilerle silinebilir. `DEKONTISL` alt sorgusunda da kalıcı kilit yok. | Kilitli başlığı yeniden doğrula, kilitlenen cari kümesini son satırlarla karşılaştır. Dekont bağı kontrolünü işlem sonuna kadar koru. |
| **O1** | 197 | `FisSil` başarılı yanıtta `Toplam` değerini daima `0` döndürüyor. Örneğin 650 TL’lik tahsil fişi silinince yanıt 0 TL. | Doğrulanan fiş toplamını döndür. |
| **O2** | `GunlukVeriPolitikasi.cs` 40–44 | `IndMasHiz_FID` günlük izin listesinde yok. Gider kartlı ödemenin hangi karta işlendiği günlükten belirlenemiyor. | Kolonu izin listesine ekle ve eşitlik vakasında doğrula. |
| **O3** | 110–113 | `satirlar: [null]` gönderildiğinde `s.Tutar` erişimi `NullReferenceException` üretir. | Null satırı 400 ile reddet. |
| **O4** | 62, 128 | ERP cari seçildiğinde `DurumKodu = 'Aktif'` yazıyor. API bu işlemi yapmıyor. Pasif caride sonuç farklı. | Belgelenmiş bilinçli fark. |
| **O5** | `kasafis.yaml` | Ödeme fişi silme, gider kartlı ödemenin PATCH/DELETE reddi, yanlış `TURU` taşıyan kart, bozuk fiş, tutar sınırları, geçmiş tarih ve eşzamanlı seri üretimi sınanmıyor. | Özellikle Y1–Y3 ve gider kartlı işlem için vaka ekle. |

**Uyumlu bulunanlar**

- K5 kolonları, başlık ve satır yönleri, `NULL`/0/boş metin ayrımı, `ISLEMTIPI` bırakılması ve `TABLODEGKISI` sırası iz ile uyumlu.
- Satır başına ayrı INSERT/DELETE ve `SILINEN` sırası trigger’larla uyumlu.
- Tekil ve toplu işlemler aynı seri kaynağını ve işlem kodunu kullanıyor.
- Gider kartında ödeme türü, cari zorunluluğu, `TURU = 'Gider'` ve kart kilidi doğru. Gider kartlı satırın PATCH/DELETE ile reddedilmesi mevcut reçeteye uygun.
- `HESAPADI` ve `ACIKLAMA` günlükte gizleniyor. Tutar, toplam ve ekleme tarihi doğrulamalarında belirgin hata yok.

**Sınır:** Statik denetim eklerdeki kaynaklarla yapıldı. Yerel erişim engellendiğinden `BelgeSerisi.Sonraki` iç kilitlemesi ve transaction yalıtım seviyesi bağımsız doğrulanamadı. K5b masraf carili fiş desteği açıkça kapsam dışında bırakıldığı için hata sayılmadı.