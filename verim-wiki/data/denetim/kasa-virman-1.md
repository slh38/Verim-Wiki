**0 kritik (K), 3 yüksek (Y), 3 orta (O) bulgu.** Normal TL işlemlerinde kolonlar, tutar yönleri, işlem kodları ve SQL komut sırası program iziyle uyumlu. Bulgular ağırlıklı olarak silme güvenliğinde.

Satır numaraları ekteki `KasaYazmaKomutlari.cs` dosyasına aittir.

| No | Satır | Bulgu | Öneri |
|---|---|---|---|
| Y1 | 326–332 | `VirmanSil` yalnız ana satırın bağlarını denetliyor. Ayna satırında cari, fatura, gider veya masraf dekontu bağı varsa trigger bunları da etkiler. | Ayna satırına da bağsızlık denetimi uygula. |
| Y2 | 357–363 | `BankaSil` banka hareketinin kendi cari, fatura, kredi, taksit, gider ve masraf bağlarını denetlemiyor. `TGR_BANKAISLEM_After_Delete` bağlı kayıtların toplamlarını ve durumlarını değiştirebilir. | `BANKAISLEM` tarafındaki diğer bağları ve `MASRAF` değerini denetle. |
| Y3 | 357–363, 433–438 | Banka hareketine dışarıdan bağlanan `POSTAHSILDT.BankaIslem_FID` ve `DEKONTISL.MasrafBankaIslem_FID` denetlenmiyor. Trigger POS tahsilatını geri açar ve masraf dekontunu siler. | Her iki tablo için kilitli `NOT EXISTS` ekle. |
| O1 | 326–335, 357–366 | Silmede karşı satırın para birimi, tutarı ve ters yönü doğrulanmıyor. Banka hareketinin `KasaKart_FID` eşitliği de aranmıyor. Tutarsız çiftler kabul ediliyor. | İki satırda TL, kursuzluk, karşılıklı tutar ve kart eşleşmesini doğrula. |
| O2 | 326–332, 357–363, 433–438 | `BAGLIPROJEDT` bağı denetlenmiyor. Silme trigger’ları ilgili `KS_%` ve `BN_%` proje bağlantılarını da siliyor. | Ana ve karşı satırlar için proje bağını denetle. |
| O3 | 308–312, 368–369 | Virman aynası günlüğe alınıyor ancak `BANKAISLEM` için `Eklendi` ve `Izle` çağrıları yok. `GunlukVeriPolitikasi` içinde de banka hareketi tanımsız. | Banka hareketini ekleme ve silmede günlüğe dahil et. |

**Vaka açığı:** `kasavirman.yaml` bankadan çekilenin silinmesini, yukarıdaki bağlı/tutarsız satırları, dövizli kartları, geçmiş tarihi ve eşzamanlı seri üretimini sınamıyor. Banka adımlarında yalnız `KASAISLEM` günlük kaydı bekleniyor (71, 91, 98).

**Kilit ve seri:** API içindeki artan kasa kilidi, kasa → banka sırası ve kilit sonrası yeniden doğrulamada somut hata görmedim. Ana seri doğru işlem koduyla isteniyor. `BelgeSerisi.Sonraki` ve seri SP tanımları ekte bulunmadığından eşzamanlı seri güvenliği doğrulanamadı.

Denetim paylaşılan kod ve trigger tanımları üzerinden statik yapıldı. Yerel dosya erişimi engellendiği için eşitlik koşusunu bağımsız olarak tekrarlamadım.