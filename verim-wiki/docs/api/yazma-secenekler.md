# Firma seçenekleri (`SECENEK`)

Fornext Master'da ana menü → **Seçenekler** penceresi (sekmeler: Genel Tanımlar, Seçenekler, Yedekleme Ayarları, Diğer, Web). Ayarlar **firma veritabanındaki tek satırlık `SECENEK` tablosunda** tutulur (`Verim_<Firma_ID>`, `Secenek_ID = 1`); her firma × yıl ayrı. Proje sahibi bu ekranın varlığını 2026-12-12'de gösterdi; kayıt yeri aynı gün izlemeyle bulundu (pencerede iki ayar değiştirildi, fark yalnız `Verim_1.SECENEK`'te çıktı).

Seçenekler **programın kendi davranışını** belirler (form varsayılanları, uyarılar); veritabanı trigger'ları bunları okumaz. Bu yüzden API aynı davranışı istiyorsa `SECENEK`'i kendisi okumalıdır.

## Yazma uçlarını etkileyen seçenekler

| Ekrandaki ad | Kolon | Değerler | Etkisi (izlenen) | Müşterilerde |
|---|---|---|---|---|
| Kdv → Satış Faturasında | `SATISFTRKDV` | `Kdv_Dahil` / `Kdv_Haric` | yeni satış faturasının KDV durumu varsayılanı (`FATURA.KdvDurumKodu`); fiyat listesindeki fiyat buna göre çevrilir (10 TL dahil → 9,09 hariç geldi) | çoğunda Dahil; Mezbaha (V3) ve Toptan (V8) Hariç |
| Kdv → Alış Faturasında | `ALISFTRKDV` | aynı | alış faturası varsayılanı | hepsinde Hariç |
| Kdv → Stok Fiyatında | `STOKKDVDURUMU` | aynı | fiyat kartındaki fiyatın KDV durumu | çoğunda Hariç, Sip·V1'de Dahil |
| Kdv → Alınan Siparişler / Üretim Fişinde | `SiparisKdvDurumu`, `URETIMFSKDV` | aynı | sipariş ve üretim fişi varsayılanı | |
| Kdv → Varsayılan Oranı | `KDVORANI` | sayı | yeni stok kartının KDV oranı | 1, 10, 20 |
| Kontroller → Stok Mevcudu Uyarısı | `STOKSEVIYE` | üç durumlu: **NULL = Uyar**, `0` = Uyarma, `1` = İşlemi Durdur (2026-12-12 üçü de denendi) | satış faturası kaydında mevcut aşılırsa: Uyar → "Stok mevcudu yeterli değil. devam edilsin mi?" (Evet ile kaydeder); Uyarma → sessizce kaydeder; İşlemi Durdur → kaydetmez. Kontrol **programda**, kayıttan önce; veritabanında engel yok, mevcut eksiye düşer | müşterilerin hepsinde NULL (= Uyar) |
| Kontroller → Kasada Tarih Kontrolü | `KASATARIH` | bit | açıkken bugünden **önceki** tarihli kasa işlemi kaydedilmez ("Geriye dönük kasa işlemi yapılamaz..."); ölçüt bugünün tarihi, kasadaki son işlem değil (13.12 tarihli işlem varken 12.12 kaydedildi); ileri tarih serbest | hepsinde NULL (kapalı) |
| Kontroller → Maliyetten Düşük Satışlarda Uyar | `MaliyettenDusukSatir` | bit | satış faturasında birim fiyat maliyetin altındaysa "Maliyet fiyatına yada daha düşük satırlar var devam edilsin mi?" (Evet/Hayır). Hangi maliyetle karşılaştırdığı (`ORTMALIYET`? `MALIYETTURU`?) izlenmedi | hepsinde NULL |
| Kontroller → Depo Kontrolü Yapılacak | `DEPOKONTROL` | bit | açıkken satış faturası başlığına **Depo No** alanı geliyor (varsayılan Merkez Depo); depo bazında mevcut denetimi yapıp yapmadığı izlenmedi | hepsinde NULL |
| Kontroller → Mevcut Uyarısında Rezerv Miktarı Düş | `RezerveMevcutUyar` | bit | stok uyarısında sipariş rezervini düşmesi beklenir; izlenmedi | hepsinde NULL |
| Kontroller → Risk Limiti Uyarısı ([SIPARIS]) | `RISKLIMITI`, `RISKLIMITISIPARIS` | bit | cari risk limiti | yalnız Sip·V1'de açık |
| Kontroller → Lot Mevcut Uyarısı, Risk Gün Sayısı, Özel Kod Listesine Uymaya Zorla | izlenmedi | | | |
| Genel → Maliyet Türü | `MALIYETTURU` | `Son Alış Fiyatı` / `Fifo` / `Alışların Ortalaması` | maliyet hesap yöntemi (rapor tarafı: [Stok maliyet](stok.md)) | müşteriye göre farklı |
| Genel → Birim Fiyat Biçimi | `BIRIMFIYATFRM` | biçim | yalnız gösterim | |
| Genel → Pos Çalışma Şekli | `PosCalismaSekli` | `Nakit` / `Kredili` | POS satışı varsayılan kapatması | V8'de Kredili |
| Varsayılan → Satış/Alış Fiyatı | `FiyatGrubu_FID`, `FiyatGrubu2_FID` | fiyat grubu | `FN$FiyatGetir`'in hangi listeden fiyat getireceği | |
| Varsayılan → Tanımlı Fiyat Yoksa Son Satış Gelsin | `SonSatisGelsin` | bit | fiyat yoksa son satış fiyatı | |
| Varsayılan → Varsayılan Birim Seti | `VarsayilanBirimTanim_FID` | | yeni stok kartının birim seti | |
| Varsayılan → Sipariş Durumu | `SiparisDurumKodu` | `SP_Bekliyor` … | yeni sipariş durumu | |
| Barkod → Ülke ve Firma Kodu, Son Ürün Kodu | `BARKODBASI`, `BARKODSAYACI` | | otomatik EAN üretimi | |
| Seçenekler → Fatura No / Seri No Uzunluğu | `FATURACHAR`, `SERINOCHAR` | 16 / 6 | belge no uzunluğu | Zelmira, Brango'da seri 6 |
| Diğer → Alternatif Stok Seviyesi | `MaksAlternatifStokSeviyesi` | 1–2 | | |
| Diğer → Merkez Bankası Kur Tipi | `M_BankKurTipi` | `Satis` … | döviz kuru | |
| Diğer → Miktar2,3,4 için Formul | `Miktar2Formul` | metin | | yalnız Brango |

Kolonların bütün müşterilerdeki değerleri: `.venv/Scripts/python.exe -I tools/col_summary.py SECENEK --dolu`.

## API için kural

**Karar K11 (proje sahibi, 2026-12-12):** API bu ayarlara uyar; ayar programdan değişince API davranışı da ona göre değişir ([Kararlar](index.md)).

- Fatura uçları `kdvDurumu`'nu **istekten** almalı; verilmezse `SECENEK.SATISFTRKDV` / `ALISFTRKDV`. Fatura satırına yazılan değer `FATURA.KdvDurumKodu`'dur; okuma tarafı ayarı değil faturadaki değeri kullanır.
- **Karar K12 (2026-12-12):** uyarı türündeki ayarlar (Uyar, maliyet altı) → ilk istekte 409 + uyarı kodları; istemci `uyarilariKabulEt` ile tekrar gönderir. Durdur türü (`STOKSEVIYE = 1`, `KASATARIH`) onayla geçilemez.
- Kasa tarihi: `KASATARIH = 1` ise `tarih < bugün` → 400 (ekleme ve tutar düzenlemesi; uygulandı 2026-12-13, `kasaislem-1`).
- Stok mevcudu denetimi: [stok depo kararı](yazma-stok.md) ile birlikte. API kendi depo bazında ayarını kullanacak; `SECENEK.STOKSEVIYE` firma genelinde varsayılan olarak okunabilir (`1` → 409; NULL → kaydet + yanıtta uyarı; `0` → sessiz kaydet).
- `SECENEK`'e API yazmaz; ayar değişikliği programdan yapılır.

## Açık sorular

- `MaliyettenDusukSatir`'ın karşılaştırdığı maliyet ve `DEPOKONTROL`'ün depo bazında denetim yapıp yapmadığı izlenmedi.
- Demo (`Verim_1`) şu an müşterilerden farklı: `KASATARIH`, `DEPOKONTROL`, `MaliyettenDusukSatir`, `RezerveMevcutUyar` = 1, `SATISFTRKDV = Kdv_Haric`.
