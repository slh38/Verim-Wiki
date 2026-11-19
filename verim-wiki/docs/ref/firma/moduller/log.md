# Modül: Log / Silinen / Gölge Tablolar

!!! info "Modül özeti"
    Denetim ve günlük tabloları: kayıt başına ekleyen/değiştiren (`TABLODEGKISI`), silinen kayıt listesi (`rpr_DELETEDRECORDS`), kim sildi (`SILINEN`, 🟧 `__SILINENKAYITLAR`), silinen kayıtların tam kopyaları (`*_DEL`), güncelleme öncesi hâller (`CEKKART_upt`, `FIYAT_UPT`), 🟧 prosedür günlükleri (`__SQLLOG`, `__SQLHATALARI`) ve GeraPOSWeb Serilog tablosu (`__APILogs`). **V21'de `__SQLHATALARI` tek bir sonsuz döngüden 8,4 milyon satır.**
    Ayrıntı: **[Ayarlar, bakım ve günlükler](../../../akislar/sistem-log.md)**.


## Tablolar (36)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md) | Silinen banka işlemlerinin arşivi (TGR_BANKAISLEM_After_Delete). V2 993, V1 315, V21 245. | 252 | 57 | 315 | 993 | 0 | 63 | 31 | 2 | 95 | 2 | 102 |
| ✏️ | 🟦 | [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md) | Silinen çek bordrosu satırları arşivi. V1 16.319 (çok yoğun silme), Altın 144, V8 72. | 0 | 144 | 16.319 | 0 | 0 | 72 | 3 | 0 | 23 | 11 | 200 |
| ✏️ | 🟦 | [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md) | Silinen çek bordrosu başlıkları arşivi. V1 1.373. | 0 | 64 | 1.373 | 0 | 0 | 20 | 3 | 0 | 11 | 4 | 22 |
| ✏️ | 🟦 | [CEKKART_del](../tablolar/CEKKART_del.md) | Silinen çek kartları arşivi. V1 8.361. | 0 | 81 | 8.361 | 0 | 0 | 25 | 3 | 0 | 5 | 8 | 118 |
| ✏️ | 🟦 | [CEKKART_upt](../tablolar/CEKKART_upt.md) | Çek kartının her güncellemesinde eski hâli (TGR_CEKKART_After_Update). Çek durum geçmişi buradan izlenir. V1'de 491.900 satır (silinen 8.361 | 336 | 472 | 491.900 | 0 | 32 | 1.606 | 180 | 0 | 792 | 312 | 2.902 |
| ✏️ | 🟦 | [DEGISENFIYAT](../tablolar/DEGISENFIYAT.md) | Fiyat değişikliği geçmişi: stok, fiyat grubu, yeni fiyat, tarih/saat, birim. V21 26.309, V3 25. Yazan nesne veritabanında yok (masaüstü uygu | 26.438 | 0 | 0 | 0 | 25 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEGISENSATIR](../tablolar/DEGISENSATIR.md) | Değişen/silinen hareket satırları kuyruğu — StokFisiDTAfter* trigger'ları yazar; stok toplamlarının sonradan yeniden hesaplanması için. | 0 | 1 | 0 | 94 | 2 | 157 | 0 | 0 | 0 | 518 | 0 |
| ✏️ | 🟦 | [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md) | Silinen toplu dekont fişi başlıkları arşivi. | 0 | 1 | 23 | 0 | 15 | 3 | 33 | 0 | 5 | 3 | 3 |
| ✏️ | 🟦 | [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md) | Silinen dekont satırları arşivi. | 52 | 22 | 86 | 0 | 41 | 14 | 820 | 1 | 36 | 31 | 110 |
| ✏️ | 🟦 | [FATURADT_DEL](../tablolar/FATURADT_DEL.md) | Silinen fatura satırlarının tam kopyası (TGR_FaturaDT_After_Delete). V21 21.281, Altın 10.752. 🟧 __TabloSil buradan silinen stokları bulup t | 21.789 | 10.752 | 2.294 | 3.335 | 2.591 | 386 | 936 | 460 | 310 | 257 | 363 |
| ✏️ | 🟦 | [FATURALOG](../tablolar/FATURALOG.md) | Fatura tutar günlüğü (fatura, no, iki tutar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FATURA_DEL](../tablolar/FATURA_DEL.md) | Silinen fatura başlıkları arşivi. V21 801, V8 204, Altın 166. | 831 | 166 | 0 | 9 | 0 | 204 | 425 | 193 | 139 | 38 | 135 |
| ✏️ | 🟦 | [FIYAT_DEL](../tablolar/FIYAT_DEL.md) | Silinen fiyat satırları arşivi. V1 17.027, V21 5.792. | 8.633 | 1 | 17.027 | 0 | 0 | 0 | 0 | 6.482 | 10 | 0 | 0 |
| ✏️ | 🟦 | [FIYAT_UPT](../tablolar/FIYAT_UPT.md) | Fiyat satırının her güncellemede eski hâli. V21 15.700. | 15.905 | 243 | 272 | 131 | 1 | 0 | 0 | 1.425 | 572 | 0 | 0 |
| ✏️ | 🟦 | [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md) | Silinen irsaliyelerin arşivi (TGR_Irsaliye_After_Delete). | 829 | 176 | 0 | 9 | 1 | 206 | 340 | 167 | 139 | 35 | 137 |
| ✏️ | 🟦 | [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md) | Silinen kasa işlemleri arşivi. | 349 | 277 | 181 | 261 | 12 | 5 | 48 | 18 | 21 | 5 | 74 |
| ✏️ | 🟦 | [MUHFISIDT_DEL](../tablolar/MUHFISIDT_DEL.md) | Silinen muhasebe fişi satırları arşivi (boş; muhasebe kullanılmıyor). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISI_DEL](../tablolar/MUHFISI_DEL.md) | Silinen muhasebe fişi başlıkları arşivi (boş). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md) | Silinen POS taksit satırları arşivi. V1'de yalnız 1.189 (14.412 başlık silinmesine rağmen; trigger tek satır varsayıyor, bkz. Finans). | 0 | 0 | 1.189 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md) | Silinen POS tahsilat başlıkları arşivi. V1 14.412. | 0 | 0 | 14.412 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) | Silinen kayıt günlüğü: tablo adı, silinen kaydın ID'si, silinme zamanı. Çekirdek silme trigger'ları yazar (FATURA, FATURADT, FIYAT, DEKONTIS | 25.531 | 24.172 | 21.526 | 8.229 | 3.348 | 1.119 | 2.558 | 11.503 | 1.110 | 473 | 1.170 |
| ✏️ | 🟦 | [SILINEN](../tablolar/SILINEN.md) | Kim sildi günlüğü: belge adı, belge ID, silen kullanıcı, tarih/saat, işlem kodu, tutar, açıklama (V21'de pazar yeri sipariş no). V21 1.459,  | 1.498 | 1 | 0 | 2 | 1 | 286 | 1.472 | 1.640 | 6.874 | 142 | 2.181 |
| ✏️ | 🟦 | [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md) | Silinen sipariş satırları arşivi. | 234 | 0 | 0 | 0 | 7 | 103 | 343 | 828 | 505 | 0 | 70 |
| ✏️ | 🟦 | [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md) | Silinen sipariş başlıkları arşivi. | 64 | 0 | 0 | 0 | 3 | 6 | 333 | 4 | 92 | 0 | 29 |
| ✏️ | 🟦 | [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md) | Silinen stok fişi satırlarının arşivi. | 4.007 | 0 | 0 | 0 | 0 | 157 | 969 | 0 | 89 | 319 | 1 |
| ✏️ | 🟦 | [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md) | Silinen stok fişlerinin arşivi. | 96 | 0 | 0 | 0 | 0 | 14 | 195 | 0 | 34 | 151 | 0 |
| ✏️ | 🟦 | [TABLODEGKISI](../tablolar/TABLODEGKISI.md) | Kayıt düzeyinde ekleme/değiştirme izi: hangi tablo (DOSYAADI), hangi kayıt (Tablo_FID), ekleyen kullanıcı ve zaman, son değiştiren kullanıcı | 110.544 | 118.641 | 196 | 111.113 | 59 | 6.568 | 28.084 | 6.789 | 73.019 | 6.009 | 25.672 |
| ✏️ | 🟦 | [TAKSITPLANIDT_DEL](../tablolar/TAKSITPLANIDT_DEL.md) | Silinen taksit planı satırları arşivi (Altın 60). | 0 | 60 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md) | Silinen taksit planları arşivi (Altın 6). | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__APILogs](../tablolar/__APILogs.md) | 🟧 GeraPOSWeb API'sinin Serilog günlüğü (MSSqlServer sink; appsettings.json tableName = '__APILogs'): mesaj, şablon, seviye, zaman, istisna,  | – | 719 | 24 | 25 | 75 | – | – | – | – | – | – |
| ✏️ | 🟧 | [__HB_LOG](../tablolar/__HB_LOG.md) | 🟧 Hepsiburada toplu işlem takibi (oluşturma tarihi, ID listesi, yeniden deneme sayısı). V21'de 1 satır. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KULLANILIYOR](../tablolar/__KULLANILIYOR.md) | 🟧 Kayıt kilidi: hangi kullanıcı hangi ekranda (SevkiyatPlanlama, HAYVANGIRISON) hangi kaydı açtı, giriş/çıkış zamanı, aktif. İki kullanıcını | 0 | 0 | 92 | 0 | 2.784 | 0 | 0 | 0 | 9.720 | – | 0 |
| ✏️ | 🟧 | [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md) | 🟧 Silinen stok rezervleri arşivi (__REZERVDELETE). V1 6.725. | 0 | 0 | 6.725 | 0 | 0 | 1 | 1 | 0 | 1.638 | – | 1.193 |
| ✏️ | 🟧 | [__SILINENKAYITLAR](../tablolar/__SILINENKAYITLAR.md) | 🟧 Kart silme günlüğü: tablo (CARIKART, STOKKART, KASAKART), silinen kayıt, silen kullanıcı, tarih/saat. 🟧 __CARISIL, __STOKSIL, __KASAKARTSI | 13 | 129 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SQLHATALARI](../tablolar/__SQLHATALARI.md) | 🟧 Yerel prosedürlerin CATCH bloklarında yakalanan SQL hataları (kod, şiddet, prosedür, satır, mesaj, tarih). Hatayı çağırana iletmek yerine  | 8.363.088 | 220.224 | 5 | 1 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SQLLOG](../tablolar/__SQLLOG.md) | 🟧 Yerel prosedürlerin adım adım metin günlüğü (sorgu adı, mesaj, zaman). Neredeyse tamamı __FaturaIslemleri'nden: her POS satışı birkaç satı | 269.644 | 7.584.648 | 128 | 48 | 154 | 534 | 0 | 0 | 0 | – | 0 |
