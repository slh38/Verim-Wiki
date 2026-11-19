# Modül: Sevkiyat / Ürün Toplama / Kargo / Rota

!!! info "Modül özeti"
    Sevkiyat tarafı neredeyse tamamen yerel geliştirme (`__`): koli barkodu (SEVKIYATBARKOD), ürün toplama onayı, sevkiyat onayı, sevkiyat fişi (SPSEVKIYAT/DT). Kargo/rota tabloları çekirdekte var ama boş; e-ticarette kargo firması SIPARIS.URTGRUBU'nda tutulur. TASIYICI e-İrsaliye taşıyıcısıdır.
    Ayrıntı: **[Sipariş → rezerv → sevkiyat](../../../akislar/siparis.md)**.


## Tablolar (28)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ARACLAR](../tablolar/ARACLAR.md) | Araç tanımları (sevkiyat/rota). | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGO](../tablolar/KARGO.md) | Kargo firması tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOBILGISI](../tablolar/KARGOBILGISI.md) | Belgenin kargo gönderi bilgisi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOPAKET](../tablolar/KARGOPAKET.md) | Kargo paket tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOUCRETI](../tablolar/KARGOUCRETI.md) | Kargo ücret tarifesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTA](../tablolar/ROTA.md) | Dağıtım rotası başlığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTADT](../tablolar/ROTADT.md) | Rota durakları (cariler). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTADTKA](../tablolar/ROTADTKA.md) | Rota durağı ziyaret kayıtları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTAKART](../tablolar/ROTAKART.md) | Rota kartı tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKADRES](../tablolar/SEVKADRES.md) | Eski sevk adresi tablosu — kullanılmıyor; SevkAdres_FID kolonları ADRES'e bakar. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) | Sevkiyat (koli/paket) barkodları — sipariş satırının her kolisine üretilen etiket; okutularak ürün toplama ve sevkiyat yapılır. Barkod içind | 0 | 0 | 0 | 0 | 0 | 31 | 36.860 | 0 | 17.823 | 0 | 45 |
| ✏️ | 🟦 | [SEVKIYATPLANI](../tablolar/SEVKIYATPLANI.md) | Eski sevkiyat planı tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKKONTROL](../tablolar/SEVKKONTROL.md) | Fatura satırlarının sevk kontrolü (sevk edilen miktar); değişince FATURA.SevkDurumu (tamamı sevk edildi mi) güncellenir. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) | Sevkiyat başlığı — bir cariye yapılan toplu sevk (tarih, açıklama 'Mobil' / 'Urun Toplamadan Oluşturuldu'), oluşturulan fatura/irsaliye/stok | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 1.080 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) | Sevkiyat satırları — okutulan sevkiyat barkodu, sipariş satırı, stok, kullanıcı, paket adedi. | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 11.154 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) | Sevkiyat planı başlığı (planlanan sevk). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md) | Sevkiyat planı satırları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TASIYICI](../tablolar/TASIYICI.md) | Taşıyıcı firmalar/şoförler (tür FIRMA/SAHIS, ünvan, VKN, ad-soyad, plaka, adres) — e-İrsaliye taşıyıcı bilgisi. | 4 | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 2 | 0 | 0 |
| ✏️ | 🟦 | [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md) | Toplu barkod etiketi yazdırma kuyruğu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__KARGODETAY](../tablolar/__KARGODETAY.md) | Kargo gönderi detayı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KARGOFIRMALARI](../tablolar/__KARGOFIRMALARI.md) | Kargo firmaları listesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__LOKASYONSEVKIYATBARKOD](../tablolar/__LOKASYONSEVKIYATBARKOD.md) | Sevkiyat barkodunun depo lokasyonu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATONAY](../tablolar/__SEVKIYATONAY.md) | Sevkiyat onayı başlığı (tarih, araç plakası, konteyner no, cari). | 0 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 1.054 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATONAYDT](../tablolar/__SEVKIYATONAYDT.md) | Sevkiyat onayına giren sipariş satırları. | 0 | 0 | 23 | 0 | 0 | 0 | 0 | 0 | 3.227 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATURUNTOPLAMADETAY](../tablolar/__SEVKIYATURUNTOPLAMADETAY.md) | Toplanan her koli barkodu — cari, sevk barkodu, parça açıklaması, araç plakası, konteyner, toplama oturumu (UUID). | 0 | 0 | 1.243 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md) | Sevkiyat barkodunun hangi belge satırına (TabloAdi='FATURA', TabloDT_FID) hangi operatörce okutulduğu; eklenince barkod için seri/seri harek | 0 | 0 | 0 | 0 | 0 | 27 | 15.620 | 0 | 11.456 | – | 0 |
| ✏️ | 🟧 | [__URUNTOPLAMAONAY](../tablolar/__URUNTOPLAMAONAY.md) | Ürün toplama (picking) onayı başlığı — tarih, araç plakası, konteyner no, cari. V1'de 2.583. | 0 | 0 | 2.583 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md) | Ürün toplama onayına giren sipariş satırları (V1'de 27.811). | 0 | 0 | 27.811 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_ROTA](../viewler/View_ROTA.md) | Rota listesi. |
| ✏️ | 🟦 | [View_ROTADT](../viewler/View_ROTADT.md) | Rota durakları. |
| ✏️ | 🟦 | [View_ROTADTKA](../viewler/View_ROTADTKA.md) | Rota ziyaretleri. |
| ✏️ | 🟦 | [View_ROTAKART](../viewler/View_ROTAKART.md) | Rota kartları. |
| ✏️ | 🟦 | [View_SEVKIYAT](../viewler/View_SEVKIYAT.md) | Sevkiyat listesi. |
| ✏️ | 🟦 | [View_SEVKIYATDT](../viewler/View_SEVKIYATDT.md) | Sevkiyat satırları. |
| ✏️ | 🟦 | [View_SPSEVKIYATPLANI](../viewler/View_SPSEVKIYATPLANI.md) | Sevkiyat planları. |
| ✏️ | 🟦 | [View_SPSEVKIYATPLANIDT](../viewler/View_SPSEVKIYATPLANIDT.md) | Sevkiyat planı satırları. |

## Stored Procedure'ler (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md) | Sevkiyat barkodunu günceller. |
| ✏️ | 🟧 | [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md) | Sipariş satırı için bir sevkiyat (koli) barkodu kaydı oluşturur (sipariş, satır, takım satırı, stok, açıklama, barkod, miktar tipi, paket sı |
| ✏️ | 🟧 | [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md) | Sevkiyat barkodlarını siler/siparişten ayırır. |
| ✏️ | 🟧 | [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md) | Sipariş satırına sevkiyat onayı verir — rezerv kontrolü yapar, gerekli koli barkod sayısını hesaplayıp eksikse üretir, satırı 'SP_Hazirlaniy |
| ✏️ | 🟧 | [__SevkiyatPlanlamaGuncelleme](../prosedurler/__SevkiyatPlanlamaGuncelleme.md) | Sevkiyat planlama ekranı güncellemesi (__KULLANILIYOR kilidiyle birlikte çalışır). |
| ✏️ | 🟧 | [__SPSevkiyatDtInsert](../prosedurler/__SPSevkiyatDtInsert.md) | Sevkiyat satırı ekler. |
| ✏️ | 🟧 | [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md) | Takım ürün sipariş satırı için bileşen bazında sevkiyat barkodlarını toplu üretir. |
| ✏️ | 🟧 | [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md) | Sipariş satırına ürün toplama onayı verir — rezerv tamamsa satırı UrunToplamaOnay=1 yapar, sevk edilmemiş barkodları siparişten ayırır. |
| ✏️ | 🟧 | [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md) | Toplanan barkod listesinden (TVP __IDList) cariye SPSEVKIYAT + SPSEVKIYATDT kaydı oluşturur ('Urun Toplamadan Oluşturuldu'). |

## Trigger'lar (14)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_SevkiyatBarkod_After_Delete](../triggerlar/TGR_SevkiyatBarkod_After_Delete.md) | Silinen sevkiyat barkodu için bağlı sipariş satırının hazır miktarını günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatBarkod_After_Insert](../triggerlar/TGR_SevkiyatBarkod_After_Insert.md) | Eklenen sevkiyat barkodu için bağlı sipariş satırının hazır miktarını/durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatPlaniDT_After_Delete](../triggerlar/TGR_SevkiyatPlaniDT_After_Delete.md) | Sevkiyat satırı silinince ilgili sipariş satırının sevk durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md) | Sevkiyat satırı eklenince ilgili sipariş satırının sevk durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md) | Sevk kontrol kaydı silinince FATURA.SevkDurumu'nu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md) | Sevk kontrol kaydı eklenince fatura miktarının tamamı sevk edildiyse FATURA.SevkDurumu=1 yapar. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md) | Sevk kontrol kaydı değişince FATURA.SevkDurumu'nu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANIDT_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Delete.md) | Sevkiyat planı satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANIDT_After_Update](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Update.md) | Sevkiyat planı satırı değişince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANI_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANI_After_Delete.md) | Sevkiyat planı silinince satırlarını temizler. |
| ✏️ | 🟧 | [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md) | Sevkiyat barkodu güncellenince bağlı kayıtları eşitler. |
| ✏️ | 🟧 | [__SEVKIYATONAYDTDELETE](../triggerlar/__SEVKIYATONAYDTDELETE.md) | Sevkiyat onay satırı silinince sipariş satırının onay durumunu geri alır. |
| ✏️ | 🟧 | [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md) | Okutulan sevkiyat barkodu için SERILER ve SERIHRKT kayıtları oluşturur (barkod = seri no). |
| ✏️ | 🟧 | [__URUNTOPLAMAONAYDTDELETE](../triggerlar/__URUNTOPLAMAONAYDTDELETE.md) | Ürün toplama onay satırı silinince sipariş satırının UrunToplamaOnay işaretini geri alır. |

## Fonksiyonlar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CarininSevkToplamlari](../fonksiyonlar/FN$CarininSevkToplamlari.md) | Bir carinin sevk edilen miktar toplamları. |
| ✏️ | 🟦 | [FN$SevkToplamlari](../fonksiyonlar/FN$SevkToplamlari.md) | Stok bazında sevk toplamları. |
