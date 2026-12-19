# Yazma API'si: faz planı ve ERP eşitlik testi

Amaç: yazma API'si her işlemde **ERP programıyla birebir aynı** veriyi yazsın; bu, her işlem için **kanıtlanıp işaretlensin**. Testi ve denetimi Claude ile Codex yapar; proje sahibinin müdahalesi gerekmez (gerektiği yerler aşağıda ayrıca yazılı).

İşlem reçeteleri ve izleme durumu: [Yazma süreci](yazma-sureci.md). Bu sayfa **kod + kanıt** aşamasını izler.

## Eşitlik testi (her işlem için aynı yöntem)

Bir işlem "bitti" sayılmadan önce şu adımların hepsi ✅ olur:

| Adım | Ne | Kim | Kanıt |
|---|---|---|---|
| T1 | **Aynı başlangıç:** demo `Verim_1` (+ `VerimSQL`) yedeklenir, `test_Verim_1` olarak geri yüklenir. İki veritabanı aynı noktadan başlar. | Claude (betik) | yedek adı, saat |
| T2 | **ERP:** işlem programda demo `Verim_1` üzerinde yapılır; SQL izleme + önce/sonra anlık görüntü. | Claude (ekran) | `demo_anlik` farkı, iz dosyası |
| T3 | **API:** aynı işlemin benzeri API ile `test_Verim_1` üzerinde yapılır; önce/sonra anlık görüntü. | Claude (betik) | `yazma_test` farkı |
| T4 | **Karşılaştırma:** iki fark tablo tablo, kolon kolon karşılaştırılır. Kimlik, UUID, `SatirVerNo`, saat, sıra/belge no gibi doğal olarak farklı kolonlar **kural listesiyle** dışlanır; geri kalan her fark ya düzeltilir ya da "bilinçli fark" olarak gerekçesiyle yazılır. | Claude (betik) | karşılaştırma raporu |
| T5 | **Ret testleri:** yetkisiz, hatalı, çakışan (eşzamanlı), fazla miktarlı istekler doğru kodla reddedilir; ERP verisinde ve işlem günlüğünde **iz bırakmaz**, hata günlüğünde doğru sonuçla bulunur. | Claude (betik) | test çıktısı |
| T6 | **Codex denetimi:** kod + T4 raporu + reçete Codex'e verilir; bulgular tanımlarla doğrulanır, düzeltilir. | Codex, Claude | `data/denetim/<ad>.md` |
| T7 | **Tekrar:** T1–T5 düzeltmeden sonra yeniden koşar; sonuç sayfaya yazılır ("ERP = API, 0 fark"). | Claude | tarih + sonuç |

Durum işaretleri: ⬜ yapılmadı · 🟨 kısmen · ✅ kanıtlandı.

## Fazlar

### Faz 0: Altyapı

| # | İş | Durum |
|---|---|---|
| 0.1 | Yazma çekirdeği (`YazmaVeritabani`: tek transaction, `XACT_ABORT`, kilit, hata eşleme, izin listesi) | ✅ günlükle birlikte (Verim-Rapor `ece1290`) |
| 0.2 | T1 betiği: demo → test kopyası aynı noktadan | ✅ `tools/esitlik.py hazirla` (COPY_ONLY yedek → `test_` kopyası, iki başlangıç görüntüsü eşit mi) |
| 0.3 | T4 betiği: ERP farkı ↔ API farkı karşılaştırması, dışlama kuralları, rapor | ✅ `tools/esitlik.py karsilastir` + `config/esitlik_kurallari.yaml` → `data/esitlik/<ad>.md`; ilk kanıt `stokkart-1` |
| 0.4 | Codex denetim adımının betiğe bağlanması (kod + rapor) | 🟨 `codex_denetim.py` var |
| 0.6 | Transaction sonucu (`Basarili`/`Reddedildi`/`GeriAlindi`/`SonucBelirsiz`) ve tekrar anahtarı (`Idempotency-Key`) | ✅ (belirsiz commit testi yapay üretilemedi) |
| 0.7 | İşlem günlüğü aynı transaction'da; günlük yazılamazsa 503 ([tasarım](yazma-gunluk.md)) | ✅ |
| 0.8 | Maskeleme: kolon izin listesi, güvenli istek özeti, SQL mesajı temizliği (Serilog dahil) | ✅ stok tabloları için |
| 0.9 | Adım izi (adlandırılmış komutlar), bütün `SqlError`'lar, kalıcı hata dosyası + SQL aktarıcısı, ara katman | ✅ |
| 0.10 | Şema bekçisi: imza, sınıflandırma, işlem bazında durdurma, açılış kapısı | ✅ |
| 0.11 | `VerimApi` kurulum/güncelleme betikleri, sürüm denetimi, SQL hesap ayrımı | 🟨 betik + roller hazır; müşteri kurulumuna bağlanmadı |
| 0.12 | Saklama/temizlik, kapasite ve sağlık denetimi | 🟨 kod var; uzun süreli denenmedi |
| 0.13 | Günlük altyapısı kabul testleri ([liste](yazma-gunluk.md#kabul-testleri-faz-013-yalnz-test-kopyalarnda)) | 🟨 11/14; Codex kod denetimi 26 bulgu işlendi ([sonuçlar](yazma-gunluk.md#uygulama-durumu-2026-12-12)) |
| 0.5 | Performans ölçümü: uç başına süre, SQL komut sayısı; ERP'nin aynı işlemdeki komut sayısıyla kıyas | ✅ 2026-12-14, [Faz 8 sonuçları](#faz-8-sonuclar-2026-12-14) |

### Faz 1: Giriş ve yetki

| # | İş | Durum |
|---|---|---|
| 1.1 | Giriş (kullanıcı, firma/yıl seçimi), oturum | ✅ rapor ürününde var; yazma için gözden geçirilecek |
| 1.2 | Yazma yetkisi K14 (satır yoksa izinli, `Yetki=0` → 403, çift satırdan biri kapalıysa kapalı) | ✅ 2026-12-14: `YazmaYetki("Kod")` filtresi ve `YazmaVar` bütün yazma modüllerinde; rapor uçları eski kuralda. "Satır yoksa izinli" yolu demoda gerçek uçla sınanamadı (yazma kodlarının hepsinin kullanıcı 1–3'te satırı var) |
| 1.3 | Belge serisi kullanıcıya göre (`BELGESERISI`), depo/şube yetkisi | ✅ seri: seri no üreten her yazma işlemi `BelgeSerisi` ile isteği yapan kullanıcının serisinden; depo: depolu her işlemde `DEPOYETKISI` (`yetki-1` 6 ret). 🟨 şube yetkisi (`SUBEYETKI`) yazmada uygulanmıyor (demoda boş) |
| 1.4 | T5: yetkisiz kullanıcıyla her yazma ucu 403 ve iz yok | ✅ `yetki-1`: 40 ucun 40'ı 403 + doğru kapalı kod, depo ve Codex retleriyle 54/54; veri ve işlem günlüğünde iz yok |

**Codex `yetki-yazma-1` (2026-12-14, 3 K / 7 Y / 6 O):**

| # | Bulgu | Durum |
|---|---|---|
| K1 | Satırları hepsi açık kullanıcı, satırı olmayan depoya da yazabiliyordu (`Sec` "hepsi açıksa null") | ✅ Satır varsa yalnız `Yetkisi=1` depolar (programın depo listesiyle aynı, [yetki.md](yetki.md)). Rapor depo/şube süzgecine de yansır (belgelenen kurala uyar). `yetki-1` satırsız depo 2 → 403 |
| K2 | Fatura düzenleme/silmede satır deposu denetlenmiyordu | ✅ `FATURADT.Depolar_FID` de yetkide olmalı. Başlık ile satır deposu ayrışan fatura demoda yok: ret vakası **sınanmadı** |
| K3 | Nakit kapatmalı satış kasa yetkisi istemiyordu | ✅ `KasaIslemleriEkleme` de istenir (varsayılan karar, ERP izlenmedi); `yetki-1` kullanıcı 3 → 403 |
| Y1 | Tür yetkisi belge okunup kilitlendikten sonra; yetkisiz kullanıcı 404/400 ile kaydın varlığını/türünü öğrenebiliyordu | ✅ Fatura, sipariş ve stok fişi düzenleme/silmede önce "olası hiçbir türde yetki yok" → 403 (ilk türün kodu). `yetki-1` olmayan kayıtlar 403 |
| Y2 | Şube yetkisi (`SUBEYETKI`) yazmada yok | 🟨 Sınır: demoda boş, yeni belgelerde `Sube_FID` NULL. Şube kullanan müşteriden önce karar |
| Y3 | Fatura silmede bağlı siparişin yalnız başlık deposu | ✅ Sipariş satırı deposu da denetlenir. Ret vakası sınanmadı (ayrışan sipariş yok) |
| Y4 | Fiyat yazımı `StokFiyatIsleme` istemiyor | 🟨 Proje sahibi (2026-12-14): bu kod için ek yetki gerekmez, anlamı bilinmiyor |
| Y5 | Fiş düzenlemede fiyatı sıfıra çekmek fiyat yetkisi istemiyordu | ✅ Her fiyat değişikliği `ST_Sair…BirimFiyat` ister |
| Y6 | `FT_*BirimFiyat`, `SP_*SiparisFaturala` uygulanmıyor | ✅ `SP_…Faturala` açıkça kapalıysa 403 (demoda kimsede satırı yok → K14 izinli). 🟨 `FT_*BirimFiyat`: ERP'de ne zaman arandığı izlenmedi |
| Y7 | Vaka ret nedenini kanıtlamıyordu | ✅ `esitlik.py` `hata:` alanı; 54 isteğin hepsi doğru kodla |
| O1 | Yetki 5 dk önbellekte | 🟨 Sınır: kapatılan yetki en geç 5 dk sonra geçerli |
| O2 | Kod kırpma gruplamadan sonra | ✅ SQL'de `LTRIM(RTRIM(YetkiKodu))` ile gruplanır |
| O3–O6 | Sipariş iptalinde 409'un depo reddinden önce dönmesi, kasa alt kodları (`KS_*`), teklif dönüşümünde teklif değiştirme yetkisi, vakadaki gövdelerin olumlu karşılığı | 🟨 Sınır; kasa ve teklif alt kodları ERP izi gerektirir |

Düzeltmelerden sonra başarılı yollar test kopyasında elle denendi (nakit satış 201; siparişten fatura 201 → sipariş Karşılandı; fatura silme → Bekliyor; fiş fiyat düzenleme 200). Bu değişikliklerden sonra sipariş/fatura/fiş eşitlik vakaları yeniden **koşulmadı** ([yeniden koşu sınırı](yazma-dogrulama.md)).

### Faz 2: Stok

| # | İşlem (reçete) | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 2.1 | Kart ekle / düzenle / sil (S1–S4) | ✅ | ✅ `stokyasam-3` (ekle→düzenle→sil + retler) ve `stokbirim-1` (grup, pasif, aktif + Codex retleri, 2026-12-14); Codex düzeltmelerinden sonra yeniden `stokyasam-4` ✅ | ✅ `kart-yazma-1` (K1, Y1–Y7, O1, O2, O5–O7, O9 kapandı; Y8, Y9, O3, O4, O8 sınır) |
| 2.2 | Birim, liste değeri (S4) | ✅ | ✅ `stokbirim-1` (25 istek, 2026-12-14) | ✅ `kart-yazma-1` |
| 2.3 | Fiyat (S5), barkod (S6) | ✅ | ✅ `stokfiyat-1` | ✅ `stokfiyat-yazma-1` (Y1 proje sahibi kararı; Y2, O1–O4 kapandı) |
| 2.4 | Sair giriş/çıkış, çok satırlı, birimli fiş (S7–S8) | ✅ | ✅ `stokfis-1`, yeniden `stokfis-4` | ✅ `stokfis-yazma-1` (O2, O3 kapandı; Y1, O1, O4 karar/sınır) |
| 2.5 | Fiş düzenleme, silme (S9–S10) | ✅ | ✅ `fisduzen-1` | ✅ `fisduzen-yazma-1` (K1–K2, Y1–Y5, Y7–Y8, O1, O3–O6 kapandı; Y6 sınır, O2 sınanmadı) |
| 2.6 | Sayım, aktarma, silme (S11–S13); depo transferi (S15) | ✅ | ✅ `sayim-1` | ✅ `sayim-yazma-1` (K1, Y1–Y5, Y7, Y9, O2, O4, O6–O8 kapandı; Y6, O3, O5 sınır; Y8 programla aynı; O1 bilinçli) |

### Faz 3: Cari

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 3.1 | Kart ekle / düzenle / sil (C1, C4, C5) | ✅ | ✅ ekle→düzenle→sil + 3 × 403 + 7 ret yolu, ERP = API = Günlük (`cariyasam-3`, 2026-12-13, denetim düzeltmelerinden sonra) | ✅ `cari-yazma-1` (Y4, Y5, O1–O3 kapandı) |
| 3.2 | Açılış kartı (C3) | ✅ | ✅ ekle→sil + 2 × 403 + 4 ret yolu + tekrar, ERP = API = Günlük, kart toplamları dahil (`cariacilis-3`, 2026-12-13) | ✅ `cari-acilis-1` (Y1, Y3–Y5, O5 kapandı) |
| 3.3 | Borç/alacak dekontu ekle / tutar düzenle / sil, cariler arası virman ekle/sil ([reçete](yazma-cari-dekont.md)) | ✅ | ✅ `caridekont-1` (2026-12-19, denetim düzeltmelerinden sonra yeniden) | ✅ `cari-dekont-1` (Y1, Y3, Y4, O1, O2, O4 kapandı; Y2 sınır; O3 veride yok) |

### Faz 4: Kasa

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 4.1 | Açılış, tahsil, ödeme (K1, K3, K4) + tutar düzenleme, silme | ✅ | ✅ `kasaislem-1` (2026-12-13), kasa ve cari toplamları dahil | ✅ `kasa-yazma-1` (Y1–Y5, O1, O2 kapandı) |
| 4.2 | Toplu tahsil/ödeme fişi ekle/sil, gider kartıyla ödeme (K5, K10); masraf carili fiş (K5b) yok | ✅ | ✅ `kasafis-1` (2026-12-13) | ✅ `kasa-fis-1` (Y1–Y3, O1–O3 kapandı) |
| 4.3 | Virman ekle/sil, bankaya yatan/bankadan çekilen ekle/sil (K7, K8) | ✅ | ✅ `kasavirman-1` (2026-12-13) | ✅ `kasa-virman-1` (Y1–Y3, O1, O3 kapandı) |
| 4.4 | Döviz alış/satış ekle/sil, TL kasada (K6); kur isteğe bağlı (tablodan günün kuru), `GET /kur` | ✅ | ✅ `kasadoviz-1` (2026-12-13) | ✅ `kasa-doviz-1` (Y1–Y3, O1, O2 kapandı) |

### Faz 4b: Banka

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 4b.1 | Gelen/giden havale, POS kart tahsil/ödeme, banka işlemi, açılış; havale tutarı düzenleme; silme ([reçete](yazma-banka.md)) | ✅ | ✅ `banka-1` (2026-12-19, denetim düzeltmelerinden sonra yeniden) | ✅ `banka-yazma-1` (K1, Y1–Y5, O1, O2 kapandı; O3, O4 sınır; O5 veride yok) |
| 4b.2 | Banka hesapları arası virman ekle/sil | ✅ | ✅ `banka-1` (2026-12-19) | ✅ `banka-yazma-1` (K1, Y1–Y5, O1, O2 kapandı; O3, O4 sınır; O5 veride yok) |

### Faz 6b: İade faturaları

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 6b.1 | Satış ve alış iade faturası ekle / düzenle / sil, açık hesap ([reçete](yazma-iade-fatura.md)) | ✅ | ✅ `iadefatura-1` (2026-12-19, denetim düzeltmelerinden sonra yeniden) | ✅ `iade-fatura-1` (K1, K2, Y1–Y4, Y7, O2–O4 kapandı; Y5, Y6 çekirdek; Y8, Y9, O1, O5 sınır) |

### Faz 6c: Çek ve senet

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 6c.1 | Çek/senet girişi, cariye çıkış (ciro, kendi çekimiz), bankaya verme, bankadan tahsil, kendi çekimizin ödenmesi, bordro silme ([reçete](yazma-cek.md)) | ✅ | ✅ `cek-1` (2026-12-19, denetim düzeltmelerinden sonra yeniden) | ✅ `cek-yazma-1` (K1–K3, Y1–Y3, O1–O4 kapandı; Y4, Y5, O5 sınır) |

Sonraki modüller (önerilen sıra, 2026-12-19; proje sahibi bankayla başlattı): cari dekont ve virman (✅ Faz 3.3) → iade faturaları (✅ Faz 6b) → çek/senet (✅ Faz 6c) → ERP benzeri React arayüz.

### Faz 5: Sipariş ve teklif

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 5.1 | Alınan/verilen sipariş ekle, düzenle, sil (SP1–SP3, SP8) | ✅ | ✅ `siparis-1`, yeniden `siparis-2` | ✅ `siparis-yazma-1` |
| 5.2 | Teklif, teklifi siparişe dönüştürme (SP4–SP5) | ✅ | ✅ `teklif-1`, yeniden `teklif-2` | ✅ `teklif-1` |
| 5.3 | İptal (SP11) | ✅ | ✅ `iptal-1` | ✅ `iptal-1` |

### Faz 6: Fatura

| # | İşlem | Kod | ERP = API | Codex |
|---|---|---|---|---|
| 6.1 | Alış faturası (F1–F3) | ✅ | ✅ `fatura-1` | ✅ `fatura-yazma-1` |
| 6.2 | Satış faturası, nakit kapatma (F9, F-ks) | ✅ | ✅ `satisfatura`, yeniden `satisfatura-2` | ✅ `satisfatura-yazma-1` (Y1, Y2, O3 kapandı) |
| 6.2b | KDV dahil fatura ve sipariş (`kdvDahil`, F10, SP14); kesirli tutar yuvarlaması | ✅ | ✅ `kdvdahil-2`, yeniden `kdvdahil-3`, `faturayuvarlama-1` | ✅ `kdvdahil-yazma-1` (O2 kapandı) |
| 6.3 | Siparişten fatura: tam, kısmi, farklı birim, fazla red (SP6, SP9, SP10, SP12, SP13) | ✅ | ✅ `siparisfatura-1`, yeniden `siparisfatura-4` | ✅ `siparisfatura-yazma-1` (K1, Y1–Y3, O1 kapandı) |
| 6.4 | Fatura düzenleme, silme (F-dz, F-sl, SP7) | ✅ | ✅ `faturaduzen-1` | ✅ `faturaduzen-yazma-1` (K1–K3, Y1–Y6, O1, O3 kapandı; O2 bilinen sınır) |

### Faz 7: Uçtan uca senaryo

Aynı senaryo bir kez ERP'de, bir kez API'de baştan sona çalıştırılır ve son durum karşılaştırılır: **stok kartı → cari → alınan sipariş → alış faturası → siparişten satış faturası (nakit) → kasa**. Stok miktarı, maliyet, cari bakiye, kasa bakiyesi, sipariş durumu, rezerv birebir aynı olmalı.

| # | İş | Durum |
|---|---|---|
| 7.1 | Senaryo betiği (API) | ✅ `config/esitlik_vakalari/uctanuca.yaml` (6 adım + stoksuz satış 409) |
| 7.2 | Aynı senaryo ERP'de, iz + fark | ✅ `uctanuca-1` (2026-12-14): her adım ERP = API = Günlük. Bulunan fark: vade günü boş caride sipariş `VADESI` program NULL, API tarih yazıyordu → düzeltildi (`yazma-siparis.md`) |
| 7.3 | Son durum karşılaştırması, Codex denetimi | ✅ son durum birebir (aşağıda); Codex `uctanuca-1`: 0 K, 5 Y, 6 O; Y1–Y5 kapandı (aşağıda) |

**Son durum (`uctanuca-1`, demo `Verim_1` = `test_Verim_1`, doğrudan SQL):**

| Ölçüt | Değer (iki tarafta aynı) |
|---|---|
| Stok kartı (yeni) | `GIREN` 10, `CIKAN` 4, `MEVCUT` 6, `ORTMALIYET` 30 |
| Yeni cari (alıcı) | borç 240, alacak 240 (satış nakit kapandı) |
| Satıcı cari 00002 | borç 4.400, alacak 29.584,75 (alış +360, ödeme +360 borç) |
| Kasa 00001 | giren 22.388, çıkan 9.900, bakiye 12.488 |
| Sipariş | başlık ve satır `SP_Karsilandi`, karşılanan 4, kalan 0 |
| Faturalar | alış `NETALACAK` 360 açık hesap; satış `NETBORC` 240, `KAPATMA` Nakit |

**Ara durumlar** (`tools/uctanuca_ozet.py uctanuca-1 9 9 1`; her ERP adımı ve eşleşen API isteğinden sonraki görüntü). Rezerv `STOKKART.REZERVMIKAR` (alınan sipariş açık kalanı × çarpan; satış sonrası NULL), `NetMiktar` = mevcut − rezerv. Stoksuz satış reddi (istek 4) `STOK_MEVCUT` uyarısıyla 409 döndü, veri değişmedi. Satış maliyeti 30 × 4 = 120, kâr 80.

| Adım | Taraf | GIREN | CIKAN | MEVCUT | REZERVMIKAR | NetMiktar | ORTMALIYET | Sipariş satırı (karşılanan kalan durum) | Satış maliyeti × miktar | Cari 9 borç / alacak | Kasa 1 bakiye |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 0 | API = ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 1 | ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 1 | API = ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 2 | ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 2 | API = ERP | — | — | — | — | — | — | — | — | — / — | 12608 |
| 3 | ERP | — | — | — | 4 | -4 | — | — 4 SP_Bekliyor | — | — / — | 12608 |
| 3 | API = ERP | — | — | — | 4 | -4 | — | — 4 SP_Bekliyor | — | — / — | 12608 |
| 4 | ERP | 10 | 0 | 10 | 4 | 6 | 30 | — 4 SP_Bekliyor | — | — / — | 12608 |
| 4 | API = ERP | 10 | 0 | 10 | 4 | 6 | 30 | — 4 SP_Bekliyor | — | — / — | 12608 |
| 5 | ERP | 10 | 4 | 6 | — | 6 | 30 | 4 0 SP_Karsilandi | 30 × 4 | 240 / 240 | 12848 |
| 5 | API = ERP | 10 | 4 | 6 | — | 6 | 30 | 4 0 SP_Karsilandi | 30 × 4 | 240 / 240 | 12848 |
| 6 | ERP | 10 | 4 | 6 | — | 6 | 30 | 4 0 SP_Karsilandi | 30 × 4 | 240 / 240 | 12488 |
| 6 | API = ERP | 10 | 4 | 6 | — | 6 | 30 | 4 0 SP_Karsilandi | 30 × 4 | 240 / 240 | 12488 |

**Codex `uctanuca-1`** ([rapor](../../data/denetim/uctanuca-1.md)):

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Rezerv ve ara durumlar açık değerle kanıtlanmamış | ✅ Ara durum tablosu (yukarıda), her adımda API = ERP |
| Y2 | İlk alış öncesi satışta maliyet 0 olabilir; ret kodu gösterilmemiş | ✅ Ret kodu `STOK_MEVCUT` doğrulandı; satış maliyeti 120. Uyarıyı kabul edip alışsız satış (maliyet 0) programla aynı: ayrı vaka (sınanmadı) |
| Y3 | Siparişten faturada satırın kendi carisi/deposu denetlenmiyor | ✅ Satırın dolu `CariKart_FID`'i fatura carisinden farklıysa 400, deposu yetki dışındaysa 403 |
| Y4 | Sıfır tutarlı faturaya nakit kapatma `BORC 0` kasa satırı açabilir | ✅ 400 (varsayılan karar; ERP izlenmedi) |
| Y5 | Sipariş ana birim miktarı 6 ondalık denetimi yok; fatura istiyor | ✅ Sipariş ekleme ve düzenlemede de 400 |
| O1 | `CARIDOVIZI = ''` sipariş ve kasada red, faturada kabul | 🟨 Bilinen sınır; ortak karar sonra |
| O2 | Sipariş eklemede cari kilitlenmiyor | 🟨 Sınır (vade/kod yarışı çok dar) |
| O3 | Sipariş ve fatura KDV dahil/hariç seçimi bağımsız | 🟨 Bilinçli karar (`kdvdahil-2`); uçtan uca vaka yok |
| O4 | Siparişli ve doğrudan satırlı karma fatura başlık alanları | 🟨 Sınanmadı |
| O5 | Nakit kapatılmış faturanın API ile geri alınma yolu yok (kasa satırı faturaya bağlı, silinmez) | 🟨 Bilinen sınır: önce ERP'den kapatma silinir |
| O6 | Ret ve ödeme istekleri tarihsiz (günün tarihi) | 🟨 Vaka aynı gün koşuldu; başka gün koşuda istekler tarihli yapılmalı |
| Ek | Çekirdek `SONISLEMTRH` trigger'ları tablo başına hesaplıyor; geçmiş tarihli kasa işlemi son işlem tarihini geri alabilir | Programda da aynı (K13: trigger değiştirilmez) |

**Önerilen sonraki uçtan uca vakalar** (Codex listesinden): kısmi faturalama ve rezerv (4 → 3 → NULL), iki sipariş + iptal, vade NULL/0/30 teklif → sipariş → fatura, yeni cariye tekil kasa ödemesi, fatura sil → sipariş yeniden açılsın.

### Faz 8: Performans ve dayanıklılık

| # | İş | Durum |
|---|---|---|
| 8.1 | Uç başına süre hedefi (tek belge < 200 ms yerelde), SQL komut sayısı en az | ✅ tek belge 1–10 ms (transaction), 8–30 komut; ERP aynı işte 70–250 istemci komutu |
| 8.2 | Eşzamanlı istek: aynı numara, aynı sipariş kalanı, aynı kart (kilit, 409) | ✅ 8 senaryo × 3 koşu, hepsi beklenen sonuç; kilitlenme yok |
| 8.3 | Büyük belge (100+ satır), çok kullanıcı | ✅ 100 satır 200–500 ms; süre çekirdek `SIPARISDT` trigger'ında (ERP ile aynı yol) |

#### Faz 8 sonuçları (2026-12-14) {#faz-8-sonuclar-2026-12-14}

Araç: `tools/performans.py` (yalnız yazma-test API'si, 5090 → `test_Verim_1`; sonuçlar doğrudan SQL ile okunur). Rapor: `data/performans/performans-1.md`. Bu Faz'da ürün kodu değişmedi.

**Tek istek** (ısınmadan sonra, sıralı, her işlem 10 kez; transaction süresi günlükteki `SureMs`):

| İşlem | Transaction ms (medyan / en çok) | API SQL komutu | ERP (`uctanuca-1` XE izi): istemci komutu (yazan) / trigger-SP deyimi |
|---|---:|---:|---|
| Stok kartı ekle | 1 / 2 | 11 | 106 (34) / 42 |
| Cari kart ekle | 0 / 1 | 8 | 70 (29) / 207 |
| Kasa tahsil / ödeme | 1 / 2 | 10 | 85 (42) / 249 (ödeme) |
| Stok fişi, 2 satır | 5 / 6 | 16 | – |
| Sipariş, 2 satır | 10 / 40 | 17 | 119 (46) / 519 (1 satır) |
| Alış faturası, 2 satır | 6 / 6 | 20 | 180 (55) / 551 (1 satır) |
| Satış faturası nakit, 2 satır | 7 / 8 | 30 | 251 (95) / 1119 (siparişten, 1 satır) |

ERP sayıları ekran açılışı ve listeleri de içerir (yalnız yazma işi değil); trigger deyimleri her iki yolda ortaktır. API istemci komutları programınkinin yaklaşık onda biri.

**Büyük belge** (100 satır, 3 kez): stok fişi ~200 ms (213 komut), alış faturası ~210 ms (315 komut), sipariş 310–490 ms (214 komut). Satır başına komut sayısı sabit (2–3). Siparişte süre, çekirdek `TGR_SiparisDT_After_Insert`'in her satırda o stokun bütün açık sipariş satırlarını toplayarak `REZERVMIKAR` ve `BEKLENENSIPARIS`'i yeniden hesaplamasından gelir (program da aynı trigger'ı çalıştırır; K13 gereği değiştirilmez). `SIPARISDT.StokKart_FID` üzerinde indeks yok: tablo her satırda taranır. tıpış boyutunda (`Verim_21`, 61.714 satır) bu sorgu ısınmış hâlde ~3 ms, satır başına ~6 ms → 100 satırlık sipariş tıpışta API'de de ERP'de de yaklaşık 0,6 sn. **Düzeltme önerisi (veritabanında uygulanmadı):** `SIPARISDT (StokKart_FID) INCLUDE (KALAN, REFCARP, DURUMKODU, Siparis_FID)` indeksi; müşteri onayıyla ve Verim güncellemeleriyle çakışmayacak biçimde.

**Eşzamanlılık** (her senaryo aynı anda gönderildi; 3 koşuda da aynı sonuç):

| Senaryo | Sonuç |
|---|---|
| 10 alış faturası (aynı seri) | 10 × 201, 10 farklı numara |
| 10 kasa tahsili | 10 × 201, kasa `GIREN` tam +70 |
| Aynı sipariş satırı (4) için 5 × 2 fatura | 2 × 201, 3 × 409; faturalanan 4, `KARSILANAN` 4, `KALAN` 0, sipariş Karşılandı |
| Aynı stok kodu 5 kart / aynı cari kodu 5 kart | 1 × 201, 4 × 409; tek kart |
| Aynı kart aynı sürümle 5 düzenleme | 1 × 200, 4 × 409 |
| Aynı stok fişini 5 kez silme | 1 × 200, 4 × 404 |
| 15 karışık belge (fatura, sipariş, fiş; aynı 3 stok ters sırada) | 15 × 201, kilitlenme yok (kilit sırası stok kimliğine göre) |

Koşulardan sonra stok kartı ve kasa toplamları hareketlerle karşılaştırıldı: API'nin eklediği hareketler toplamlara birebir yansıdı. Stok 4'teki 10'luk ve kasa 1'deki 100/50'lik fark demodaki ERP verisinde de aynı (koşudan önce var olan, depo transferi ve kasa virmanının kart toplamına girmemesi).

**Sınırlar:** Ölçüm demo sunucusunda (`PC\MASTER`, yerel) ve küçük demo verisinde; müşteri boyutunda yazma ölçülmedi (yalnız trigger sorgusu, salt okunur). Ağ üzerinden erişimde istemci süresine gidiş-dönüş eklenir. Çok kullanıcı testi tek API sürecinde 15 eşzamanlı istekle sınırlı.

## Performans ilkeleri

- Tek bağlantı, tek transaction; gidiş-dönüş sayısı en az (Dapper, parametreli komut, aynı batch'te birden çok komut).
- Programın yaptığı **gereksiz** yazımlar (aynı değerle ikinci `UPDATE` gibi) eşitliği bozmuyorsa atlanır; bozuyorsa yazılır. Karar her işlemde T4 raporuna göre verilir.
- Trigger'lar değiştirilmez (K13); API onların zincirini hesaba katar.
- Önce doğruluk, sonra hız: her hızlandırma T4/T7 yeniden koşturularak doğrulanır.

## Proje sahibine bağlı noktalar

- **Demo lisansı 26.12.2026'da bitiyor.** ERP tarafı (T2) bu tarihe kadar yapılmalı ya da lisanslı/uzatılmış program gerekir.
- ERP'de oturum düşerse giriş (parola) proje sahibince yapılır.
- ERP seçenek/yetki değişikliği gereken testler (ör. yetkisiz kullanıcı) proje sahibinin onayıyla.
- Lisanslı programda yeniden denenecek: "Yeni Kasa Ekle" formunun kart yazması.
