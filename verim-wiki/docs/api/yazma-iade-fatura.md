# Yazma: satış ve alış iade faturası

Yöntem fatura reçetesiyle aynı ([Yazma: fatura](yazma-fatura.md)): Fornext Master demo, işlemler ERP ekranından yapıldı (2026-12-19, 16:04–16:10), SQL izlemesi ve her adımda görüntü farkı. Burada yalnız farklar yazılı; tablolar, trigger'lar, sıra, satır hesabı ve yuvarlama aynı.

Kanıt: [`data/esitlik/iadefatura-1.md`](../../data/esitlik/iadefatura-1.md) (2026-12-19, ✅ ERP = API = Günlük; 8 ERP adımı, 13 ret; denetim düzeltmelerinden sonra yeniden).

## Ekran

Faturalar → Diğer Faturalar → Satış İade Faturası / Alış İade Faturası. Form normal faturanın aynısı. Asıl faturaya bağ ya da "bu faturadan iade" seçimi kullanılmadı; yazılan satırda asıl faturayı gösteren kolon yok. Numara her tür için ayrı sayaç (`FİS0000000/00001`).

## Dört tür

| | Alış | **Satış iadesi** | Satış | **Alış iadesi** |
|---|---|---|---|---|
| `ISLEMKODU` | `FT_Alis` | `FT_SatisIade` | `FT_Satis` | `FT_AlisIade` |
| `ISLEMTIPI` | Alış Faturası | Satış İade Faturası | Satış Faturası | Alış İade Faturası |
| `GC_Tipi`, stok | 1, giriş | 1, giriş | 2, çıkış | 2, çıkış |
| Cari | alacak | alacak | borç | borç |
| Otomatik irsaliye | `IR_Alis` | `IR_SatisIade` | `IR_Satis` | `IR_AlisIade` |
| Satır maliyeti | satır tutarı | **satır tutarı** | son alış maliyeti | **0** (`DVZBIRIMMALIYETI` NULL) |
| `SATIRKARI` | NULL | NULL | tutar − maliyet | **satır tutarı, oran 100** |
| `FATURAMALIYETI` | ara toplam | ara toplam | satır maliyetleri | 0 |
| Stok kartı alış/satış fiyatı | alış fiyatı değişir | değişmez | satış fiyatı değişir | değişmez |

Yani satış iadesi alış faturası kalıbıyla, alış iadesi maliyeti sıfır satış faturası kalıbıyla yazılır. Düzenleme ve silme de aynı kalıptadır; silmede `SILINEN.IslemKodu` türün kodudur.

**Bulgular**

- **Satış iadesinin "maliyeti" iade tutarıdır**, malın gerçek maliyeti değil. Alış iadesinde de kâr = tutar görünür. Kâr raporunda iade satırlarının `SATIRKARI`/`TOPLAMMALIYET` değerleri kullanılmamalı.
- Alış iadesinde program satıştaki gibi stok mevcudunu soruyor ("Stok mevcudu yeterli değil. devam edilsin mi?").

**Müşterilerde:** iadelerin tamamına yakını açık hesap (en çok kullanan müşteride 1.195 satış iadesinin 19'u nakit/kart kapatmalı), dip iskonto yalnız 10 iadede.

## API (`FaturaYazma/`, aynı uçlar)

`POST /entegrasyon/fatura` gövdesinde `tur: satisiade` ya da `alisiade`; `PUT` ve `DELETE /entegrasyon/fatura/{id}` türü belgeden okur. Yetki: `FT_SatisIadeEkleme/Degistirme/Silme`, `FT_AlisIadeEkleme/Degistirme/Silme`.

### Varsayılan kararlar

1. İade yalnız açık hesap: kapatma (nakit/kart) ve dip iskonto 400; sipariş bağı 400.
2. `kdvDahil` verilmezse satış iadesi `SATISFTRKDV`, alış iadesi `ALISFTRKDV` seçeneğini kullanır. Satış iadesi veride doğrulandı (en çok kullanan müşteride 1.181/1.195); alış iadesinde müşteriler farklı (biri alış, biri satış seçeneğine uyuyor), emin olunmayan istemci alanı göndermeli.
3. Alış iadesinde stok mevcudu K12 kuralıyla: uyar → 409 `STOK_MEVCUT`, durdur → 400. Satış iadesinde denetim yok (stok girişi).
4. İade, asıl faturayla karşılaştırılmaz (program da karşılaştırmıyor): satılandan fazla iade edilebilir.
5. **Bağlı kayıt koruması (bütün fatura türleri):** satırı başka faturanın irsaliyesine, onaylı irsaliyeye, konsinye satırına, hizmet/masraf kartına ya da `EFATURAVERGI` kaydına bağlı fatura düzenlenmez ve silinmez (409); trigger bu bağlar üzerinden başka kaydı değiştiriyor. Beş müşteri kopyasında bu bağların her biri 0–3 faturada var; normal faturayı engellemez. Siparişe bağlı iade de reddedilir. Maliyetli alış iadesi düzenlenmez (400; beş kopyada yok).
6. **Değişiklik içermeyen düzenleme hiçbir şey yazmaz** (bütün türler). Programın düzenleme yuvarlaması eklemeden farklı olduğu için, yeniden hesap cariyi 0,01 oynatabilirdi.
7. **e-Belge koruması (bütün fatura türleri):** `EFaturaDurumu`, `EFaturaNO` ya da `UUID` dolu fatura ile `ONAY` dolu fatura düzenlenmez ve silinmez (409). Gelen e-faturadan açılmış alış da buna girer. Programın bu durumda ne yaptığı izlenmedi.
8. e-Fatura gönderimi ve iade edilen asıl fatura bilgisi API'de yok; alış iadesi e-fatura olarak gidecekse ERP'den gönderilir.

## Denetim (Codex `iade-fatura-1`, 2026-12-19)

| # | Bulgu | Durum |
|---|---|---|
| K1 | Satır başka faturanın irsaliyesine bağlıysa silme o irsaliyeyi de siler | ✅ 409; müşterilerde örneği yok |
| K2 | Konsinye bağı başka belgenin satırını değiştirir | ✅ 409 (iki yönde) |
| Y1–Y3 | `EFATURAVERGI`, onaylı irsaliye, masraf kartı bağı | ✅ 409. İrsaliyenin deposu ayrıca denetlenmiyor (otomatik irsaliye faturanın deposunu alır) |
| Y4 | Değişikliksiz düzenleme cariyi oynatabilir | ✅ hiçbir şey yazılmıyor; vakaya eklendi |
| Y5 | Silmede `GirenMiktarToplam`/`CikanMiktarToplam` geri alınmıyor | Çekirdek hatası, ERP'de de aynı. Müşterilerde de `GIREN`/`CIKAN`'dan ayrışmış; kullanılmaz |
| Y6 | Satış iadesinden sonraki başka hareket `AlisMiktari`'na iadeyi de katar | Çekirdek trigger tanımından okundu, denenmedi; alan kullanılmaz |
| Y7 | Şema bekçisine bildirilmeyen nesneler | ✅ eklendi |
| Y8 | Kasa bağı okunduktan sonra kasa hareketi eklenebilir | 🟨 Sınır (çok dar yarış) |
| Y9, O5 | Yerel (`__`) silme trigger'ları `READPAST` kullanıyor | 🟨 Sınır; trigger'lar değiştirilmez (K13). Siparişe bağlı iade reddediliyor |
| O1 | Sıfır tutarlı alış iadesinde kâr oranı ekleme 0, düzenleme NULL | 🟨 ERP'de izlenmedi |
| O2, O4 | Eski maliyetle hesap | ✅ maliyetli alış iadesi 400; satış iadesinde eski maliyet sınırı kalktı |
| O3 | Ana miktar üst sınırı | ✅ 400 |

**Diğer fatura türleri:** `siparisfatura-4` ve `kdvdahil-3` yeni kodla yeniden koşuldu; tek fark kayıt günü (`TABLODEGKISI.EKLEMETARIHI`). `satisfatura-2` (kasa kapatmalı) yalnız bağlı kayıt korumasından önceki ara sürümle ve bugünün tarihiyle koşuldu, farklar tarihten. `faturaduzen-1` yeniden koşulamadı (başlangıç yedeği yok); normal alış ve satışta düzenleme ve silme test kopyasında denendi, cari ve stok farkları elle hesaplandı. Yeni 409'lar (bağlı kayıt, e-belge, onay) gerçek istekle denenmedi: demoda böyle kayıt yok.
