**Kritik (K) bulgu yok. 5 yüksek (Y), 6 orta (O) bulgu var.**

Satır numaraları paylaşılan eklerdendir. `Komutlar` = `KasaYazmaKomutlari.cs`.

| No | Kod satırı | Bulgu |
|---|---|---|
| **Y1** | Komutlar:46–81, YazmaVeritabani.cs:33–36,72 | POST, `tekrarAnahtariZorunlu: true` vermiyor. Anahtarsız tahsil/ödeme isteğinin cevabı kaybolursa tekrar gönderim ikinci mali hareketi oluşturur. |
| **Y2** | Komutlar:95–98,128–140 | PATCH, `CARIDOVIZI`, `CARIKURU`, `ISLEMKURU` ve cari kartın dövizini denetlemiyor. TL kasadaki dövizli cari hareketinde `DOVIZ…` kolonlarını TL tutarıyla ezer. Trigger cari bakiyesini yanlış günceller. |
| **Y3** | Komutlar:140,153 | `NULL` para birimi TL kabul ediliyor. Trigger ise para birimlerini SQL `=` ile karşılaştırıyor. Kasa kartının para birimi NULL ise hareket kaydedilir ancak `GIREN/CIKAN` güncellenmez. |
| **Y4** | Komutlar:95–98,130–142 | Mevcut satırın tutar yönü doğrulanmıyor. Ters yönlü veya iki tarafı dolu satırda PATCH iki kolonu birden değiştirir. `After_Update` içindeki `IF … ELSE IF` yalnız `GIREN` farkını işler, `CIKAN` yanlış kalır. |
| **Y5** | Komutlar:132–136 | Bağ denetiminde `Siparis_FID`, `Fatura_FID2`, `Fatura_UUID`, `CekBordroDT_FID` eksik. Ayrıca yalnız `DEKONTISL.MasrafKasaIslem_FID` üzerinden bağlı satır geçebilir. DELETE trigger’ı bağlı dekontu da siler. |
| **O1** | Komutlar:48,88–99,169–174 | `KASATARIH` yalnız POST'ta denetleniyor. Geçmiş tarihli hareketin tutarı PATCH ile değiştirilebilir. ERP'nin düzenlemedeki davranışı ayrıca izlenmemiş. |
| **O2** | Komutlar:125–136 | Cari kilidi `b.Komut` ile alınıyor, sonuç denetlenmiyor. Silinmiş cari kartına bağlı hareket kabul edilir. Trigger cari güncellemesinde sıfır satır etkiler, kasa değişikliği tamamlanır. |
| **O3** | Komutlar:127–136 | API kasa → cari → hareket kilitliyor. ERP düzenleme/silmede önce hareketi kilitliyor, trigger ardından kasaya gidiyor. Eşzamanlı işlemlerde karşılıklı kilitlenme mümkün. |
| **O4** | Komutlar:52 | Bilinçli program farkı. ERP cari kartı `Aktif` yapıyor. API pasif cariye işlem yazarken kartı pasif bırakıyor. `SatirVerNo` artışı da farklı. |
| **O5** | Komutlar:110–113, GunlukVeriPolitikasi.cs:41–45 | DELETE sırasında API'nin doğrudan değiştirdiği `BAKIMONARIM.ODEMESEKLI` günlüğe alınmıyor. Bağlı kayıt varsa eski ödeme şekli günlükten görülemez. |
| **O6** | kasaislem.yaml:18–95 | Açılış PATCH/DELETE, ödeme PATCH, tahsil DELETE, bağlı tahsil/ödeme, dövizli cari, geçersiz tutar, tekrar gönderim ve eşzamanlı seri üretimi sınanmıyor. |

**Uyumlu noktalar:** Normal TL hareketlerinde INSERT/UPDATE kolonları, tutar yönleri, `KasaFisi_FID = 0`, ayna trigger koşulları, `TABLODEGKISI` son boşluğu, silme komut sırası ve `HESAPADI`/`ACIKLAMA` maskelemesi verilen izlerle uyumlu.

**Denetim sınırı:** Statik inceleme yapıldı. Yerel komutlar engellendiği ve GitHub dosyalarına erişilemediği için gerçek şema varsayılanları ve çalışma zamanı sonuçları bağımsız doğrulanamadı.