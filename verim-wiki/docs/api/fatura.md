# Fatura modülü (API + rapor)

> Durum: **ilk sürüm teslim**, 2026-11-19 (API + ekranlar + SQL karşılaştırması). Kaynak: tıpış tıpış `Verim_21`, Elitra, Altın; iş akışı [Fatura](../akislar/fatura.md) ve [e-Fatura](../akislar/efatura.md) sayfaları. Yalnız `SELECT`.
>
> Yazma reçeteleri (ERP izinden, yazma API'si): [yazma-fatura](yazma-fatura.md); kanıt standardı: [yazma doğrulama](yazma-dogrulama.md).

## 1. Veri turu

| | tıpış tıpış | Elitra | Altın |
|---|---|---|---|
| Satış faturası | 73.667 (281 iptal) | 1.299 (230 dövizli) | 14.721 (2 iptal) |
| Alış faturası | 1.679 | 2.816 (488 dövizli) | – |
| Satış / alış iadesi | 1.195 / 93 | 22 / 43 | – |
| e-belge | %80 UUID'li; e-Arşiv ağırlıklı (seri `ISE`), e-Fatura `ISF` | yok | %55 (GeraPOS, 'UniCloud') |
| Kanal (`OZELKOD`) | TRD 39 bin, HB 15 bin, N11, PZRM | – | – |
| Ödeme şekli (`KAPATMA`) | Pos Kart, Nakit, #Muhtelif, Banka Havalesi | – | Pos Kart, Nakit |
| KDV oranları | %10, %20, %1, %0 | %0 ağırlıklı (ihracat/istisna) | %10 |

**Tutar alanları** (doğrulandı):

| Alan | Anlam |
|---|---|
| `ARATOPLAM` | KDV hariç, iskonto sonrası (= satırların `SatirEderiTL` toplamı) |
| `TOPLAM` | KDV hariç, iskonto **öncesi** brüt |
| `INDIRIM` | Satır iskontoları toplamı |
| `KDV` | KDV toplamı |
| `NETBORC` (satış, alış iadesi) / `NETALACAK` (alış, satış iadesi) | **Genel toplam** = ARATOPLAM + KDV (tıpış tıpış satışta 73.666/73.667), belge dövizinde |
| `TLBORC` / `TLALACAK` | Genel toplamın TL karşılığı |

- **İptal** (`Iptal = 1`): fatura silinmez. Cari bağlantısı boşaltılır, bakiyeye girmez (tıpış tıpış 282 iptal faturanın hiçbirinde cari yok). Satış ve fatura raporlarında varsayılan olarak hariç; "iptaller" süzgeciyle görülür.
- **e-Belge**: `UUID` dolu ise e-belge kesilmiş. `EFaturaSenaryo` EArşiv/EFatura, `EFaturaDurumu` Kuyrukta/Onaylandı/Reddedildi/Onay Bekliyor. Durum yalnız gönderim anında sorgulanıyor ([e-Fatura](../akislar/efatura.md)); "Kuyrukta" (40 bin) hata değil, güncellenmemiş durumdur. `EFaturaAltDurumu` tıpış tıpış'ta erişim koduna benziyor → yalnız Reddedildi / Gönderilemedi faturalarında gösterilir.
- **Seriler**: `ISE` e-Arşiv, `ISF` e-Fatura; `547`, `CNB`, `BH9` UUID'li ama senaryosu boş (pazar yerinin kestiği fatura numaraları olabilir); `TS0`, `YF0`, `FIS` UUID'siz (fiş/elden satış).
- **Gelen e-fatura**: Verim'in `EFATURA`/`EFATURADT` aktarım tabloları bütün müşterilerde boş. Yerel `__EFATURAESLESTIR` (ürün adı → stok eşleme hafızası; tıpış tıpış 438, Brango 2.836) dış bir uygulama tarafından yazılıyor. GeraPOSWeb'de entegratörün gelen kutusu servisi tanımlı. → İleride gelen e-fatura aktarımı (yazma) için temel.
- **Yetki**: Verim her fatura türü için ayrı izleme yetkisi tutuyor: `FT_SatisIzleme`, `FT_AlisIzleme`, `FT_SatisIadeIzleme`, `FT_AlisIadeIzleme`… API kullanıcıya yalnız izleme yetkisi olan türleri gösterir.

## 2. Raporlar

| # | Rapor | Uç |
|---|---|---|
| 1 | **Fatura listesi**: tarih, no, tür, cari, kanal, ödeme, şube, ara toplam, KDV, genel toplam, döviz, e-belge durumu. Süzgeç: dönem, tür, e-belge (e-fatura / e-arşiv / e-belgesiz), kanal, ödeme, şube, cari, iptal, ara (no / cari). Dönem toplamları | `GET /rapor/fatura` |
| 2 | **Fatura detayı**: başlık, satırlar (stok, miktar, birim fiyat, iskonto, KDV, tutar, depo), toplamlar, e-belge bilgisi | `GET /rapor/fatura/{id}` |
| 3 | **Fatura özeti**: türlere göre adet ve tutar; aylık satış/alış/iade trendi; kanal, ödeme şekli, şube ve e-belge dağılımı; iptaller | `GET /rapor/fatura/ozet` |
| 4 | **KDV raporu**: satış ve alış için KDV oranına göre matrah ve KDV (iadeler düşülmüş), hesaplanan − indirilecek KDV farkı. Ön kontrol içindir, resmi beyanname değildir | `GET /rapor/fatura/kdv` |
| 6 | **Tutarlılık kontrolü**: başlığı satırlarıyla tutmayan faturalar (TL, 1 TL üstü fark), en büyük 500 | `GET /rapor/fatura/tutarsiz` |
| 5 | **e-Belge takibi**: durum dağılımı, reddedilen/gönderilemeyen faturalar (mesajıyla), e-belgesi olmayan satış faturaları (seriye göre) | `GET /rapor/fatura/ebelge` |

## 3. Kontrol planı

- Liste toplamları ↔ SQL (`ARATOPLAM`, `KDV`, genel toplam).
- Fatura başlığı ↔ satır toplamı (`ARATOPLAM` ↔ Σ `SatirEderiTL`, `KDV` ↔ Σ `KdvEderiTL`).
- Satış faturası net toplamı ↔ satış raporu (stok satırları + hizmet satırları).
- KDV raporu ↔ başlık KDV toplamı.
- Genel toplam ↔ cari ekstresindeki fatura borcu (`TLBORC`).

## 4. Teslim (2026-11-19)

**API** (`api/src/VerimApi/Moduller/Fatura/`): `GET /rapor/fatura`, `/rapor/fatura/{id}`, `/ozet`, `/kdv`, `/ebelge`, `/tutarsiz`. Yetki tür bazında (`{ISLEMKODU}Izleme`); kısıtlı kullanıcı yetkisi olmayan türe 403 alır.

**Ekranlar** (`api/web`): **Fatura Raporları**, dört görünüm:

- **Fatura listesi:** süzgeçler (tür, e-belge, kanal, ödeme, iptal, cari, arama), dönem toplamları.
- **Özet:** tür kartları, aylık satış/alış/iade grafiği, kanal/ödeme/e-belge halkaları (tıklayınca listeye süzer), şubeler.
- **KDV:** oranlara göre satış/alış matrah ve KDV, fark.
- **Kontroller:** e-belge durumları, e-belgesiz seriler, sorunlu e-belgeler, başlığı satırlarla tutmayan faturalar.

Ayrıca **fatura detayı** (kalemler, stok kartına geçiş, e-belge bilgisi) ve cari kartından o carinin faturalarına bağlantı eklendi.

**SQL ile karşılaştırma** (yerel `Verim_21`, yalnız SELECT):

| Kontrol | Sonuç |
|---|---|
| Liste toplamları ↔ SQL, dört tür (adet, ara toplam, KDV, genel toplam TL) | Birebir; alışta 2 dövizli faturayı API işlem kuruyla TL'ye çeviriyor (ham SQL toplamı dövizi TL'ye ekler) |
| Kur kuralı (ara toplam + KDV) × işlem kuru = TL toplam | Elitra 722/735, Brango 188/189 dövizli fatura |
| Kontrol raporu ↔ SQL (aynı kural) | 420 = 420 fatura (satış 344, alış 73, satış iadesi 3), toplam fark 533.228 TL |
| Satış net (başlık) ↔ satış raporu (stok satırları + hizmet satırları) | Fark −10.323 TL = satış faturalarının başlık/satır farkı |
| Fatura detayı kalem toplamı ↔ başlık, 200 rastgele fatura | 196 aynı; 4 fark kontrol listesinde |
| KDV raporu (satır) ↔ başlık KDV | Satış 9.332.691 ↔ 9.332.931 (240 TL); alış 6.578.393 ↔ 6.591.274 (12.880 TL) |
| Süre | Liste 0,03–0,16 sn, detay 0,1 sn, özet 0,3 sn, KDV 0,13 sn, kontrol 0,35 sn |

Bu karşılaştırmada düzeltilenler:

1. **Satır numarası:** Fatura detayı 500 hatası veriyordu. `FATURADT.SATIR` sayı değil, '0-0001' biçiminde metin. Hata, log'daki kayıt numarasıyla bulundu.
2. **e-Belge sınıflaması:** UUID'si olup senaryosu boş 14.326 fatura "e-Fatura" sayılıyordu; artık ayrı "Senaryosuz (UUID var)" sınıfında.
3. **Dövizli uyarı:** Fatura detayındaki "satır toplamı başlıktan farklı" uyarısı dövizli faturalarda yanlış alarm veriyordu. Karşılaştırma artık TL'de.
4. **Yanlış not:** `cari.md`'deki "iptal fatura yok" cümlesi düzeltildi; iptal faturalarda cari bağlantısı boş.

**Bulgular (proje sahibine):**

1. **Alış faturaları:** 73 TL alış faturasında başlık ara toplamı satırlardan farklı (2026). 73'ünde genel toplam ≠ ara toplam + KDV. Cariye başlıktaki tutar yansıyor. Liste "Kontroller" görünümünde. **Soru:** bu faturalar elle mi düzeltiliyor?
2. **e-Belge durumu:** 40.602 e-arşiv "Kuyrukta" görünüyor. Durum gönderimden sonra güncellenmediği için gerçek GİB durumu bilinmiyor ([e-Fatura](../akislar/efatura.md)).
3. **Senaryosuz UUID'li faturalar:** `547`, `CNB`, `BH9` serilerinde 14.326 satış faturasının UUID'si var, ama senaryo ve durumu boş. **Soru:** bu numaraları pazar yeri mi kesiyor?
4. **e-Belgesiz satış:** 3.319 satış faturasının e-belgesi yok; çoğu `TS0` (1.922) ve `YF0` (1.030) serisinde. **Soru:** bunlar hangi satış kanalı (perakende fiş mi)?
