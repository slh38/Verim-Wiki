# Alış modülü (API + rapor)

> Durum: **ilk sürüm teslim**, 2026-11-19 (API + ekranlar + SQL karşılaştırması). Kaynak: 6 firma veritabanı (tıpış tıpış `Verim_21`, Adım, DB Mobilya, Elitra, Zelmira, Brango). Yalnız `SELECT`.

## 1. Veri analizi

| | tıpış tıpış | Adım | DB Mobilya | Elitra | Zelmira | Brango |
|---|---|---|---|---|---|---|
| Alış faturası | 1.679 | 3.751 | 778 | 2.816 | 991 | 5.177 |
| Dövizli | 2 | 69 | 180 | 488 | 2 | 97 |
| Alış iadesi | 93 | 1 | 10 | 43 | 6 | 7 |
| Tedarikçi | 135 | 189 | 35 | 198 | 72 | 275 |
| İlk 5 tedarikçinin payı | %34 | %41 | %63 | %52 | %60 | %52 |
| Stok satırı tutarı (TL) | 49,2 mn | 37,1 mn | 10,1 mn | 62,7 mn | 37,2 mn | 315,7 mn |
| **Gider / hizmet satırı** (TL) | 4,2 mn | 24,3 mn | 2,7 mn | 43,6 mn | 2,1 mn | 137,0 mn |
| Birden çok alınan stok / fiyatı değişen | 1.106 / 556 | 172 / 160 | 113 / 107 | 510 / 414 | 132 / 113 | 472 / 298 |
| Faturalanmamış alış irsaliyesi | – | 198 satır, 1,57 mn | – | – | – | – |
| Verilen sipariş → faturalanan | – | – | – | 687 → 616 | – | – |

- **Alış türleri:** `FT_Alis`, `FT_AlisIK`, `FT_Mustahsil` (alış); `FT_AlisIade` (iade, miktar `CIKANMIKTAR`).
- **Tutar:** satır `SatirEderiTL` (KDV hariç, iskonto sonrası, TL; dövizli faturada da TL). Başlık ile satır toplamı 73 tıpış tıpış alış faturasında farklı ([Fatura](fatura.md)); alış raporları satırdan hesaplanır, bu yüzden stok/gider ayrımı yapılabilir.
- **Birim fiyat:** `SatirEderiTL / GIRENMIKTAR` = ana birim başına TL, KDV hariç, iskontolu. `GIRENMIKTAR` ana birimdedir (`MIKTARI × REFCARP`); satırların %99'unda hesaplanabiliyor.
- **Gider satırları:** stok kartı olmayan satırlar `INDMASHIZ` (indirim/masraf/hizmet kartı, ad `ACIKLAMA`) kartlarına bağlı. Örnekler:
    - tıpış tıpış: kargo bedeli, komisyon, ciro primi.
    - Elitra: maaş, SGK, vergi, kira, servis.
    - Brango: personel maaşı, fason işçilik, şantiye giderleri.

    Brango'da tedarikçilerin yarısı (137) personel carisi.
- **Fiyat değişimi:** son/ilk fiyat değişiminin ortalaması bazı firmalarda %1.900–%8.900 gibi uç değerler veriyor → birim ya da miktar giriş hataları. Raporda min/max oranı 10'u ya da değişim %300'ü aşan stoklar **şüpheli** olarak işaretlenir.
- **Vade** alış faturalarında neredeyse hiç dolu değil → vade analizi yapılmaz (cari modülündeki vade analizi tedarikçi bakiyesi için kullanılabilir).
- **Yetki:** `FT_AlisIzleme` (ve iade için `FT_AlisIadeIzleme`). Gider satırları (maaş vb.) Verim'de alış faturasında zaten görünüyor; ek kısıt yok.

## 2. Raporlar

| # | Rapor | Uç |
|---|---|---|
| 1 | **Alış özeti**: stok alışı, gider, iade, net; tedarikçi sayısı; aylık stok alışı ve gider trendi; ilk 5 tedarikçi payı; faturalanmamış irsaliye | `GET /rapor/alis/ozet` |
| 2 | **Tedarikçi analizi**: fatura adedi, stok alışı, gider, iade, net, pay, ürün çeşidi, son alış, güncel bakiye (borcumuz) | `GET /rapor/alis/tedarikci` |
| 3 | **Ürün bazlı alış**: miktar, tutar, ortalama/ilk/son/en düşük/en yüksek birim fiyat, değişim %, tedarikçi sayısı, son tedarikçi, şüpheli işareti. "Fiyatı en çok artan" sıralaması | `GET /rapor/alis/urun` |
| 4 | **Fiyat geçmişi (stok)**: her alış satırı (tarih, fatura, tedarikçi, miktar, birim fiyat) → fiyat grafiği | `GET /rapor/alis/fiyat/{stokId}` |
| 5 | **Gider analizi**: hizmet/masraf kartına göre tutar ve adet, aylık; kartsız gider satırları | `GET /rapor/alis/gider` |
| 6 | **Faturalanmamış alış irsaliyeleri** | `GET /rapor/alis/irsaliye` |

## 3. Kontrol planı

- Stok alışı + gider (satırlar) ↔ fatura modülündeki alış satır toplamı; başlık farkı bilinen 73 fatura.
- Tedarikçi toplamları ↔ SQL; tedarikçi bakiyesi ↔ cari modülü.
- Ürün bazlı ortalama fiyat ↔ satırlardan doğrudan SQL; son alış fiyatı ↔ Verim `FN$SonAlisSatisKdvsi`.
- Gider kartı toplamı ↔ SQL.

## 4. Teslim (2026-11-19)

**API** (`api/src/VerimApi/Moduller/Alis/`): `GET /rapor/alis/ozet`, `/tedarikci`, `/urun` (`siralama`: tutar, miktar, artis, dusus, son; `supheliHaric`), `/fiyat/{stokId}`, `/gider`, `/irsaliye`.

**Ekranlar** (`api/web`): **Alış Raporları**, beş görünüm:

- **Özet:** stok alışı, gider, iade, net; aylık yığılmış grafik; en büyük 5 tedarikçi; faturasız irsaliye uyarısı.
- **Tedarikçiler:** tutarlar, pay, ürün çeşidi, son alış, güncel bakiye; tıklayınca cari kartı açılır.
- **Ürünler ve fiyat:** ortalama, ilk, son, en düşük ve en yüksek fiyat, değişim %, şüpheli işareti; "fiyatı en çok artan/düşen" sıralamaları, şüphelileri gizleme seçeneği.
- **Giderler:** aylık grafik, dağılım halkası, kalem tablosu.
- **Faturasız irsaliye:** faturası bağlanmamış alış irsaliyeleri.

**Stok kartına "Alış fiyatları" sekmesi** eklendi: fiyat geçmişi grafiği ve alışlar; satıra tıklayınca fatura detayı açılır.

**SQL ile karşılaştırma** (yerel `Verim_21`, 2026):

| Kontrol | Sonuç |
|---|---|
| Özet ↔ SQL (stok alışı 49.188.141,38, gider 4.144.675,74, iade 732.640,90, 1.669 fatura) | Birebir |
| Net (satırdan) ↔ net (fatura başlığından) | −544.385 TL; başlığı satırlarla tutmayan alış faturalarından ([Fatura](fatura.md), Kontroller) |
| Tedarikçi toplamı ↔ özet net | Aynı (52.600.176,22 TL) |
| 20 tedarikçi: net ve güncel bakiye ↔ SQL / CARIKART | Fark yok |
| 100 ürün: miktar, tutar, en düşük/yüksek fiyat ↔ SQL | Fark yok |
| Son alım ↔ Verim `FN$SonAlisSatisKdvsi` (100 ürün, son alış tarihi) | Fark yok |
| Gider ↔ SQL | Birebir |
| Süre | Özet 0,2 sn, tedarikçi 0,09 sn, ürün 0,1 sn, fiyat 0,04 sn, gider 0,14 sn |

**Fiyat tanımı farkı:** Verim'in "son alış fiyatı" (`FN$SonAlisSatisKdvsi`) satırdaki belge birim fiyatıdır (`DVZBIRIMFIYAT`; iskonto öncesi, belge biriminde). Rapordaki birim fiyat iskonto sonrası, KDV hariç, ana birim başına TL'dir; iki rakam bu yüzden farklı olabilir. Seçilen "son alım satırı" ise aynıdır.

**Bulgular (proje sahibine):**

1. **Gider:** Alış faturaları gider defteri olarak da kullanılıyor. Elitra'da maaş 23,7 milyon, SGK 5,3 milyon TL; Brango'da personel maaşı ve fason işçilik; tıpış tıpış'ta kargo ve komisyon. Gider raporu bunları kalem kalem gösteriyor.
2. **Gelir kalemleri (proje sahibi, 2026-11-19: "gelir diye biliyorum"):** alış faturalarındaki "Komisyon Geliri", "MP Kargo Destek Geliri" gibi kalemler gelir olarak ayrıldı. Hizmet kartının türü (`TURU`) ayırt etmiyor, hepsi "Hizmet"; kural ada göre: **adında "gelir" geçen hizmet kartı, "gelir vergisi" hariç** (Brango'da "GELİR VERGİSİ-MUHTASAR" giderdir).
    - Gelir, gider toplamına ve net alışa girmez; özette uyarı, tedarikçide ayrı sütun, gider sayfasında ayrı tablo olarak görünür.
    - tıpış tıpış 2026: 6 kalem, 1.319.450,75 TL. Gider 4.144.675,74 → 2.825.224,99; net alış 52.600.176,22 → 51.280.725,47 TL.
    - Kontrol: stok alışı + gider + gelir = 53.332.817,12 TL, ayrımdan önceki toplamla aynı; tedarikçi toplamı = net alış.
    - Diğer firmalarda bu kurala uyan alış satırı yok.
    - Kural yanlış çıkarsa tek yerden değiştirilir (`AlisSorgulari.Gelir`).
3. **Şüpheli fiyatlar:** Bazı stoklarda alış fiyatı %6.000'in üzerinde değişiyor (muhtemelen birim/miktar giriş hatası). Ürün raporunda "şüpheli" olarak işaretli; "şüphelileri gizle" ile gerçek fiyat artışları görülür.
