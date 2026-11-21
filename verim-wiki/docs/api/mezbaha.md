# Mezbaha modülü

!!! success "Durum: ilk sürüm, SQL ile doğrulandı, kararlar onaylandı (2026-11-21)"
    Gerçek mezbaha müşterisinin tam yedekleri (21.11.2026 gecesi) yerelde `eminhelal_*` önekiyle açıldı: `eminhelal_VerimSQL`, `eminhelal_Verim_1012` (2024), `eminhelal_Verim_1016` (2026). Ekranlar bu iki yılla yazıldı ve doğrudan SQL ile karşılaştırıldı (aşağıda). Varsayılan kararlar proje sahibi tarafından onaylandı (2026-11-21).

Akışın kendisi: [Mezbaha](../akislar/mezbaha.md) (ön liste → müstahsil makbuzu → kesim tartımı → kesim fişleri → onay/imha). Bütün yazma işi 🟧 `__Hayvan_*` prosedürleri ve GeraPOSWeb ile yapılıyor; rapor yalnız okur.

## Veri (gerçek müşteri)

| | 2024 (`Verim_1012`) | 2026 (`Verim_1016`, 19 Kasım'a kadar) |
|---|---|---|
| Müstahsil makbuzu | 2.347 (hepsi onaylı) | 2.397 (10 onaysız) |
| Kesilen hayvan (karkas > 0) | 30.923 (büyükbaş 19.485, küçükbaş 11.438) | 49.321 (büyükbaş 38.271, küçükbaş 11.050) |
| Karkas | 5.974.884 kg | 11.031.962 kg |
| Canlı ağırlığı girilen | 18.422 hayvan | 17.242 hayvan (büyükbaşın %45'i) |
| Randıman (karkas ÷ canlı) | %52,4 | %51,9 |
| Getiren cari | | 353 |

Doğrulanan kolon anlamları (2026 verisi):

- **Bir satır = bir hayvan:** Kulak no (`FATURADT.LOKASYON`) satır başına tekil; 49.321 satır, 49.321 farklı numara.
- **Karkas = `MIKTARI`:** Kesim giriş fişindeki iki yarım karkasın (`OZELKOD2` '1' / '2') toplamına eşit. Örnek: 146,8 + 145,0 = 291,8.
- **Canlı = `Miktar4`:** Yalnız canlı tartılan büyükbaşta dolu; küçükbaşta hiç yok.
- **Dara = `Miktar2`:** Ortalama 3,2 kg (kanca).
- **Grup = `EKACIKLAMA`:** 'B' / 'K'.
- **Tür = stok kartı adı:** DANA, İNEK, DÜVE, MANDA CANLI (büyükbaş); SÜT KUZU, KIVIRCIK, KEÇİ (küçükbaş).
- **Kesim sırası = `OZELKOD3`.**
- **Tarih:** Makbuz tarihi = satır tarihi (49.321 satırın 49.320'sinde aynı gün).
- **`EKALAN2 = 'Kesim Bitti'`:** Yalnız küçükbaşta (eski yol, akış sayfası).
- **`DeleteDateTime`:** Silme değil; kesim sırasıyla artan saat damgası, muhtemelen tartım zamanı. Satırların %74'ünde dolu; silinmiş satır sayılmaz.
- **TC kimlik no (`FATURADT.IRSALIYENO`):** Bu müşteride hiç dolu değil. Kodda yine seçilmez.
- **Kesim fişleri:** `STOKFISIDT.FFFaturaDT_FID` → müstahsil satırı.
    - Çıkış (`ST_UretimCikis`): canlı hayvan.
    - Giriş (`ST_UretimGiris`): yarım karkaslar ('1/2 Karkas Depo 1'; küçükbaşta '1/4 Karkas Depo 1'), deri ('Deri Depo'), imha ('İMHA' deposu).
    - Kulak no eşleşmesi tam: 49.321 hayvanın hepsinin çıkış fişi var.

## Uç noktalar ve ekranlar

Yetki: **`FT_MustahsilIzleme`** (Verim'in müstahsil makbuzu izleme yetkisi). Müşteride 25 kullanıcıda var; olmayan kullanıcıya 403 (denendi). Şube kısıtı makbuzun `Sube_FID`'sine uygulanır.

| Uç | Ekran | İçerik |
|---|---|---|
| `GET /rapor/mezbaha/ozet` | Mezbaha → Özet | Göstergeler, günlük ya da aylık kesim grafiği, tür tablosu, kesimden çıkan ürün tablosu. Göstergeler: kesilen hayvan (B/K), karkas kg, randıman, ortalama karkas, kesim günü, getiren cari, onaysız makbuz, tartımı olmayan. Grafik 92 günden uzun dönemde aylık toplanır. Ürün tablosu: yarım karkas, deri, imha; depo bazında. |
| `GET /rapor/mezbaha/hayvan` | Hayvanlar | Tarih, sıra, kulak no, tür, grup, canlı, karkas, randıman, dara, cari, makbuz, onay. Süzgeç: grup, durum (kesilen / onaysız / tartımsız / tümü), tür, cari, arama (kulak no, makbuz no, cari). En çok 20.000 satır (API sınırı 60.000). |
| `GET /rapor/mezbaha/hayvan/{id}` | Hayvan kartı | Makbuz satırı, kesim fişleri (canlı çıkış, yarım karkas, deri, depo), aynı kulak no'lu diğer satırlar. |
| `GET /rapor/mezbaha/cari` | Getiren cari | Cari başına makbuz, hayvan (B/K), karkas, ortalama karkas, randıman, ilk/son kesim. |
| `GET /rapor/mezbaha/kontrol` | Kontroller | Satır başına sorun: karkas canlıdan ağır, randıman düşük/yüksek, tartım yok, makbuz onaysız, kulak no başka satırda da var, kesim fişi yok. 2026'da: 2 karkas > canlı, 246 düşük, 73 yüksek randıman, 21 onaysız makbuz satırı; kulak no tekrarı ve fişsiz hayvan yok. |

Kod: `verim-rapor/src/VerimApi/Moduller/Mezbaha/`, `web/src/sayfalar/MezbahaRaporu.tsx`, `HayvanKarti.tsx`. Geliştirme sunucusu: `--launch-profile mezbaha` (5083).

**Kişisel veri:** Hayvan sahibinin TC kimlik no'su (`SIPARISDT.EKALAN2`, `FATURADT.IRSALIYENO`) ve adı (`EKALAN1`) hiçbir uçtan dönmez.

## Kararlar (proje sahibi onayı: 2026-11-21)

1. **Kesilen hayvan:** Karkas ağırlığı girilmiş satır (`MIKTARI > 0`). Makbuz onayı ayrı gösterilir; onaysız makbuzdaki tartılmış hayvan da sayılır.
2. **Esas ağırlık:** Karkas (`MIKTARI`). Canlı yalnız randıman için ve yalnız girildiği hayvanlarda kullanılır.
3. **Randıman:** Σ karkas ÷ Σ canlı, yalnız canlı ağırlığı girilen hayvanlarda. Dara düşülmez, çünkü karkasın daralı mı net mi olduğu bilinmiyor.
4. **Kontrol aralığı:** %35 – %75; uçta `alt`/`ust` ile değişir. Veride en düşük %5,7, en yüksek %109,8.
5. **Tarih:** Makbuz tarihi (`FATURA.TARIH`).
6. **Cari:** Makbuzdaki cari = hayvanı getiren.
7. **Yetki:** `FT_MustahsilIzleme`.

## SQL karşılaştırması (2026-11-21)

API sonucu, ayrı yazılmış SQL ile karşılaştırıldı. SQL CTE'siz, eski stil join ile yazıldı; aynı kurallar (karkas > 0, iptal hariç, makbuz tarihi) uygulandı. 15 ölçü:

- hayvan, büyükbaş, küçükbaş;
- karkas kg, canlı kg, randıman;
- cari sayısı, kesim günü;
- ürün kg, ürün satırı;
- iç tutarlılık: tür toplamı, gün toplamı ve cari toplamı = hayvan;
- liste satır sayısı ve liste karkas toplamı.

| Firma / dönem | Sonuç |
|---|---|
| 2026 yılı | 15/15 |
| 2026 Ekim | 15/15 |
| 2024 yılı | 15/15 |
| 2024 Haziran | 15/15 |

Yetkisiz kullanıcı (yetkisi olmayan 3 kullanıcıdan biri) bütün uçlarda 403 alıyor.

## Test kurulumu

`Kur.ps1 -Ornek Mezbaha -SistemVeritabani eminhelal_VerimSQL -VeritabaniKalibi eminhelal_Verim_{0} -Port 8445`:
- Hizmet: `VerimRapor-Mezbaha`.
- SQL kullanıcısı: `verim_rapor_mezbaha`.
- Adres: https://192.168.1.132:8445.

Ağ adresinden gerçek kullanıcı girişi ve özet denendi.

## Açık sorular

1. **Karkas kg:** Daralı mı, net mi? (`Miktar2` dara düşülmüş mü?)
2. **`Miktar3` ("ilk ölçüm"):** Ortalaması karkastan düşük (dana 294 / 319 kg). Soğuk karkas mı? Anlamı bilinmediği için ekranda yok. `[veri karşılaştırması]`
3. **`DeleteDateTime`:** Tartım saati mi? Doğrulanırsa saatlik kesim hızı raporu yapılabilir.
4. **Kulak no öneki menşe mi?** TR, DE, BR, CZ, DK ülke kodu gibi; OBK / OKK otomatik numaralar. Menşe raporu istenir mi?
5. **Fason kesim:** Fason kesim ile kendi alımı ayrılmalı mı? Cari listesinde büyük kurumlar (et kombinası, zincir market) en çok hayvan getirenler.
6. **Tutar:** Müstahsil satırlarında tutar yok (`SatirEderiTL` boş). Kesim ücreti / alış bedeli başka yerde mi tutuluyor?
