# Modül: Muhasebe / e-Defter / Bilanço

!!! info "Modül özeti"
    Hesap planı, muhasebe (yevmiye) fişleri, mizan, bilanço ve e-Defter dökümleri, ayrıca KDV/ÖTV muafiyeti ve ihracat ek bilgileri. **Verim muhasebesi hiçbir müşteride kullanılmıyor** (MUHFISI boş; hesap planı yalnız standart 3 haneli liste). Canlı kullanılan kısım e-Faturaya giden vergi bilgileri: `KDVMUAFIYETI` (V21 mikro ihracat, kod 301) ve `IHRACATEVRAK`. 🟧 `__HIZMETESLESTIR` gelen fatura satırlarını masraf/hizmet kartlarına eşliyor.
    Ayrıntı: **[Muhasebe, KDV, e-Defter](../../../akislar/muhasebe.md)**.


## Tablolar (16)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [HESAPPLANI](../tablolar/HESAPPLANI.md) | Muhasebe hesap planı (Tekdüzen). Altın, V1 ve V8'de aynı 308 satırlık standart plan var (yalnız 3 haneli ana hesaplar: 100 KASA … 9xx); V21, | 0 | 308 | 308 | 0 | 0 | 308 | 308 | 308 | 310 | 308 | 308 |
| ✏️ | 🟦 | [HESAPSABLONU](../tablolar/HESAPSABLONU.md) | Muhasebe hesap şablonu başlığı (kod, açıklama, tür) — belge türüne göre otomatik muhasebeleştirme şablonu. Tüm DB'lerde boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [HESAPSABLONUDT](../tablolar/HESAPSABLONUDT.md) | Hesap şablonu satırı: hangi hesap (MUHASEBEKODU) borç/alacak (HESAPDURUMU) tarafında, indeks ve uygunluk koşulu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [IHRACATEVRAK](../tablolar/IHRACATEVRAK.md) | İhracat faturası başlık ek bilgisi (IBAN/SWIFT, ödeme şekli/kanalı, teslim şartı, gönderim şekli, kap, navlun, sigorta, CIF). GeraPOSWeb Uyu | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [IHRACATSTOK](../tablolar/IHRACATSTOK.md) | İhracat faturası satır ek bilgisi (GTİP no, kap cinsi/markası/no, teslim adresi, ülke, brüt/net kg, navlun, sigorta). Yalnız V8'de 1 satır.  | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVMATRAH](../tablolar/KDVMATRAH.md) | Fatura başına KDV oranına göre matrah, KDV tutarı, girilen KDV farkı, tevkifat ve ÖTV dökümü. Tüm DB'lerde boş (oran bazlı toplam her seferi | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVMUAFIYETI](../tablolar/KDVMUAFIYETI.md) | Fatura (satır) başına KDV muafiyet/istisna kodu ve sebebi; e-Fatura XML'inde TaxExemptionReasonCode/Reason olarak gönderilir. V21'de 5.064 s | 5.315 | 0 | 0 | 0 | 0 | 31 | 2 | 13 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVORAN](../tablolar/KDVORAN.md) | KDV oranı seçim listesi (0, 1, 10, 20; eski 8, 18). V21'de kullanıcı hatası olarak girilmiş 122 ve 1225 değerleri de var; API oran doğrulama | 10 | 4 | 7 | 4 | 5 | 1 | 6 | 6 | 13 | 5 | 6 |
| ✏️ | 🟦 | [MUHBAGLANTISI](../tablolar/MUHBAGLANTISI.md) | Muhasebe bağlantı kuralları: belge kodu/grubu, marka, depo, KDV oranı ve cari hesap koduna göre hangi muhasebe hesabının kullanılacağı (MUHH | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHDTOZELKOD](../tablolar/MUHDTOZELKOD.md) | MUHFISIDT.OZELKOD2-12 kolonlarının ekran başlıkları (alan adı ↔ özel kod). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHENVDEFTERI](../tablolar/MUHENVDEFTERI.md) | Envanter defteri dökümü için geçici tablo (aktif/pasif tarafı sıra no, hesap kodu/adı, tutar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISI](../tablolar/MUHFISI.md) | Muhasebe (yevmiye) fişi başlığı: tür (MH_AcilisFisi, MH_MahsupFisi, MH_TahsilFisi, MH_TediyeFisi, MH_KapanisFisi), fiş/yevmiye no, toplam bo | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISIDT](../tablolar/MUHFISIDT.md) | Muhasebe (yevmiye) fişi satırı: hesap kodu, borç/alacak, kaynak belge (BelgeIslemKodu, Belge_FID, BelgeDT_FID). Insert/update/delete trigger | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHHAREKET](../tablolar/MUHHAREKET.md) | Muhasebeye aktarılmayı bekleyen belge hareketleri: her finans/fatura belgesi için yevmiye karşılığı borç/alacak satırları (Kasa, Banka, Cari | 0 | 16 | 131 | 0 | 0 | 10 | 0 | 0 | 50 | 0 | 24 |
| ✏️ | 🟦 | [OTVMUAFIYETI](../tablolar/OTVMUAFIYETI.md) | Fatura (satır) başına ÖTV muafiyet kodu ve sebebi (KDVMUAFIYETI'nin ÖTV karşılığı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__HIZMETESLESTIR](../tablolar/__HIZMETESLESTIR.md) | 🟧 Gelen fatura satırı adı → masraf/hizmet kartı (INDMASHIZ) eşleme sözlüğü. Pazar yeri komisyon, kargo, reklam faturaları ve gider faturalar | 1.332 | 0 | 0 | 0 | 0 | 0 | 1.593 | 551 | 0 | – | 66 |

## View'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BilancoListesi](../viewler/View_BilancoListesi.md) | HESAPPLANI'den bilanço listesi: TABLODURUMU 'B' hesaplarda BORCBAKIYE, 'A' hesaplarda ALACAKBAKIYE (TABLOTUTARI). TABLODURUMU NULL olan hesa |
| ✏️ | 🟦 | [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md) | Muhasebe fişlerini dış muhasebe programına aktarım biçiminde döner (Türkçe büyük harf kolonlar: FIS_TIPI 1 tahsil / 2 tediye / 3 mahsup, car |
| ✏️ | 🟦 | [View_MUHFISI](../viewler/View_MUHFISI.md) | MUHFISI listesi: işlem kodu açıklaması (VerimSQL.ISLEMKODU), özel kod, kaynak belge türü adı ve 'YYYY-A' dönem metni ile. |

## Trigger'lar (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Delete](../triggerlar/TGR_MuhFisiDT_After_Delete.md) | MUHFISIDT silinince HESAPPLANI'de kodun her kırılımından borç/alacağı düşer ve satırı MUHFISIDT_DEL'e arşivler. Tek satır varsayar (InsteadO |
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Insert](../triggerlar/TGR_MuhFisiDT_After_Insert.md) | MUHFISIDT eklenince borç/alacağı HESAPPLANI'de hesap kodunun her kırılımına ekler. Tek satır varsayar. |
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Update](../triggerlar/TGR_MuhFisiDT_After_Update.md) | Hesap kodu değişirse eski kodun kırılımlarından düşüp yenisine ekler; kod aynıysa farkı (yeni − eski) ekler. Hesap kodu NULL'dan değere ya d |
| ✏️ | 🟦 | [TGR_MuhFisiDT_InsteadOf_Delete](../triggerlar/TGR_MuhFisiDT_InsteadOf_Delete.md) | Silinen MUHFISIDT satırlarını imleçle tek tek siler, böylece After_Delete her satır için çalışır. |
| ✏️ | 🟦 | [TGR_MuhFisi_After_Delete](../triggerlar/TGR_MuhFisi_After_Delete.md) | Silinen muhasebe fişi başlığını MUHFISI_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_MuhFisi_InsteadOf_Delete](../triggerlar/TGR_MuhFisi_InsteadOf_Delete.md) | Fiş silinince önce satırlarını, sonra başlığı siler. Tek satır varsayar: toplu silmede yalnız bir fiş silinir (diğerleri sessizce kalır). Aç |

## Fonksiyonlar (7)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$DonemselBilanco](../fonksiyonlar/FN$DonemselBilanco.md) | Ay numarasına kadar (MONTH(TARIH) &lt;= @Ay) MUHFISIDT toplamlarını 3 haneli ana hesaba göre bilanço tablosu olarak döner (TABLODURUMU 'B' → |
| ✏️ | 🟦 | [FN$EDefterDokumu](../fonksiyonlar/FN$EDefterDokumu.md) | Tarih aralığındaki muhasebe fişi satırlarını e-Defter (XBRL-GL) alan adlarıyla döner: EntryNumber = YEVMIYENO, DocumentType ('invoice', 'rec |
| ✏️ | 🟦 | [FN$HesapNoKirilimlari](../fonksiyonlar/FN$HesapNoKirilimlari.md) | Hesap kodunu noktalardan bölüp her kırılımı sırasıyla döner ('120.01.005' → 120 / 120.01 / 120.01.005, kirilimNo 1-3). MUHFISIDT trigger'lar |
| ✏️ | 🟦 | [FN$HesapOzeti](../fonksiyonlar/FN$HesapOzeti.md) | Bir hesabın (ön ek eşleşmesi) açılış satırı ve 12 ay için aylık borç/alacak ile yürüyen bakiyesi. Hatalı: @Yil yalnız ay adında kullanılır,  |
| ✏️ | 🟦 | [FN$HizliEDefterDokumu](../fonksiyonlar/FN$HizliEDefterDokumu.md) | FN$EDefterDokumu'nun büyük harf alan adlı, dönem tarihi ve VKN parametresi olmayan sürümü (DocumentReference = BELGENO). |
| ✏️ | 🟦 | [FN$IkıTarihArasiBilanco](../fonksiyonlar/FN$IkıTarihArasiBilanco.md) | İki tarih arası bilanço (FN$DonemselBilanco'nun tarih aralıklı hâli). Adında Türkçe 'ı' var ('Ikı'); çağırırken ada dikkat. |
| ✏️ | 🟦 | [FN$IkiTarihArasiMizan](../fonksiyonlar/FN$IkiTarihArasiMizan.md) | İki tarih arası mizan: HESAPPLANI'deki her hesap için MUHFISIDT'de kodu o hesapla başlayan satırların borç/alacak toplamı (imleçle). @kapani |
