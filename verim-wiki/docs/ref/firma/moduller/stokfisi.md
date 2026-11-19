# Modül: Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)

!!! info "Modül özeti"
    Cari içermeyen stok hareketleri (devir, sayım, depo transferi, fire, sarf, üretim, sair). Satır trigger'ı STOKKART giren/çıkan/maliyetini artımlı günceller; depo transferinde karşı depoya ayna satır yazar. 🟧 trigger'lar üretim fişlerini sipariş rezervine bağlar.
    Ayrıntı: **[İrsaliye ve stok fişi](../../../akislar/irsaliye-stokfisi.md)**.


## Tablolar (2)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [STOKFISI](../tablolar/STOKFISI.md) | Stok fişi başlığı — cari içermeyen stok hareketleri (devir, sayım, depo transferi, fire, sarf, üretim giriş/çıkış, sair giriş/çıkış); satırl | 848 | 0 | 2 | 0 | 23 | 9 | 22.896 | 1.961 | 67.124 | 4.822 | 21 |
| ✏️ | 🟦 | [STOKFISIDT](../tablolar/STOKFISIDT.md) | Stok fişi satırları — giren/çıkan miktar, maliyet, depo/lokasyon; eklenince STOKKART giren/çıkan ve maliyetini artımlı günceller, depo trans | 25.751 | 0 | 0 | 0 | 53 | 26 | 77.148 | 5.381 | 505.652 | 10.319 | 2.870 |

## View'lar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_STOKFISI](../viewler/View_STOKFISI.md) | Stok fişi listesi — STOKFISI + özel kod, işlem açıklaması, üretim. |
| ✏️ | 🟦 | [View_STOKFISIDT](../viewler/View_STOKFISIDT.md) | Stok fişi satırları. |

## Stored Procedure'ler (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md) | Stok fişinin varyant (ALTSTOK) satırlarını UUID üzerinden STOKFISIDT'ye bağlar ve giren/çıkan miktarı düzeltir. SP$FisStokToplamlari çağırır |
| ✏️ | 🟦 | [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md) | Fişteki stokların GIREN/CIKAN, alış miktarı, döviz maliyeti, konsinye ve kalite toplamlarını tüm FATURADT + STOKFISIDT hareketlerinden yenid |
| ✏️ | 🟧 | [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md) | Faturanın sevkiyat barkodlarından takım bileşenlerinin çıkış satırlarını yazar ve __REZERVSTOK'u günceller. |
| ✏️ | 🟧 | [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md) | Fatura/irsaliyeye bağlı üretim çıkış stok fişi başlığı açar. |
| ✏️ | 🟧 | [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md) | Üretim giriş fişine sipariş satırının takım ürününü giriş satırı olarak yazar. |
| ✏️ | 🟧 | [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md) | Fatura/irsaliyeye bağlı (takım ürün) üretim giriş stok fişi başlığı açar. |
| ✏️ | 🟧 | [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md) | Bir stok fişinin tüm satırlarını ve fişi siler. |
| ✏️ | 🟧 | [__StokFisiDTInsertUpdate](../prosedurler/__StokFisiDTInsertUpdate.md) | STOKFISIDT satırını parametrelerle ekler ya da günceller (ID verilirse günceller). |
| ✏️ | 🟧 | [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md) | Sevkiyatı olmayan takım ürün satırı için bileşenlerin çıkış satırlarını (TAKIMURUN oranlarıyla) yazar. |

## Trigger'lar (13)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [StokFisiDTAfterDelete](../triggerlar/StokFisiDTAfterDelete.md) | Silinen satırı DEGISENSATIR kuyruğuna yazar. |
| ✏️ | 🟦 | [StokFisiDTAfterUpdate](../triggerlar/StokFisiDTAfterUpdate.md) | Stoğu değişen satırın eski stoğunu DEGISENSATIR kuyruğuna yazar. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md) | Silinen satırın etkisini STOKKART ve bağlı toplamlardan geri alır; ayna satırı siler; STOKFISIDT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md) | Depo transferinde karşı depoya ayna satır yazar; diğer fişlerde STOKKART giren/çıkan/maliyet, depo talebi gerçekleşen, üretim harcanan, indi |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md) | Satır değişince STOKKART ve bağlı toplamlara farkı uygular; transferde ayna satırı eşitler. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md) | Satır silinmeden önce ALTSTOK, SERIHRKT ve LOTHAREKET kayıtlarını siler (çok satır güvenli). |
| ✏️ | 🟦 | [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md) | Silinen stok fişini STOKFISI_DEL'e arşivler; üretim fişiyse URETIM'deki giriş/çıkış/rezerv fiş bağlarını ve gerçekleşen üretim miktarını düz |
| ✏️ | 🟦 | [TGR_STOKFISI_After_Insert](../triggerlar/TGR_STOKFISI_After_Insert.md) | ST_UretimRezerve fişi eklenince URETIM.RezerveStokFisi_FID'yi doldurur. |
| ✏️ | 🟦 | [TGR_StokFisi_InsteadOf_Delete](../triggerlar/TGR_StokFisi_InsteadOf_Delete.md) | Stok fişi silinirken önce satırlarını siler. |
| ✏️ | 🟧 | [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md) | Silinen üretim giriş satırının etkisini __URETIM, __URETIMASAMA, __SIPARISURETIM ve __REZERVSTOK'tan geri alır (__SECENEKLER.SevkiyatTuru'na |
| ✏️ | 🟧 | [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md) | İrsaliyeye bağlı olmayan üretim giriş fişinde üretilen miktarı sipariş üretimlerine (__SIPARISURETIM) dağıtır, __REZERVSTOK ve SIPARISDT üre |
| ✏️ | 🟧 | [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md) | Miktar farkını sipariş üretimlerine ve rezerve aynı mantıkla yansıtır. |
| ✏️ | 🟧 | [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md) | Silinen üretim fişinin __URETIM bağını ve ilgili sevkiyat barkodlarını, sair fişin __DEPOTRANSFER bağını temizler. |

## Fonksiyonlar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$StokFisiStokKontrol](../fonksiyonlar/FN$StokFisiStokKontrol.md) | Fişin sevk kontrol (SEVKKONTROL) toplamlarını döndürür. |
