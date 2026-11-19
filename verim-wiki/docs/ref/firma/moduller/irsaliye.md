# Modül: İrsaliye

!!! info "Modül özeti"
    İrsaliye başlığı IRSALIYE, satırları FATURADT'dedir (`Irsaliye_FID`). Faturalı satışta irsaliye otomatik açılır; bağımsız irsaliye (`IR_*`) sonradan faturalanır. 🟧 `__irsaliye*` SP'leri sipariş/takım ürün sevkiyatında üretim giriş-çıkış stok fişlerini üretir.
    Ayrıntı: **[İrsaliye ve stok fişi](../../../akislar/irsaliye-stokfisi.md)**.


## Tablolar (1)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [IRSALIYE](../tablolar/IRSALIYE.md) | İrsaliye başlığı — satırı ayrı tabloda değil FATURADT'dedir (FATURADT.Irsaliye_FID). Faturalı satışta fatura trigger'ı otomatik açar; tek ba | 76.950 | 13.985 | 69 | 14.345 | 13 | 3.524 | 17.190 | 10.101 | 3.973 | 1.756 | 6.267 |

## View'lar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_IRSALIYE](../viewler/View_IRSALIYE.md) | İrsaliye listesi ekranı — IRSALIYE + özel kod, plasiyer, işlem açıklaması, kalite kontrol. |

## Stored Procedure'ler (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md) | İrsaliyenin varyant (ALTSTOK) satırlarını UUID üzerinden FATURADT'ye bağlar, giren/çıkan miktarı düzeltir ve varyant sipariş satırlarının (A |
| ✏️ | 🟦 | [SP$IrsaliyeStokToplamlari](../prosedurler/SP$IrsaliyeStokToplamlari.md) | İrsaliyedeki stokların GIREN/CIKAN, alış miktarı, döviz maliyeti, konsinye, kalite, son satış/alış tarihi ve fiyatını FATURADT + STOKFISIDT  |
| ✏️ | 🟧 | [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md) | Sevkiyatı olan irsaliyede okutulan koli barkodlarından takım bileşenlerinin çıkış satırlarını (koli sayısı / STOKKOLI adedi) maliyetle yazar |
| ✏️ | 🟧 | [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md) | İrsaliyeye bağlı üretim çıkış stok fişi başlığı açar. |
| ✏️ | 🟧 | [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md) | İrsaliye kesildikten sonra sipariş tarafını kapatır — takım ürün varsa üretim giriş (ST_UretimGiris) ve çıkış (ST_UretimCikis) stok fişleri  |
| ✏️ | 🟧 | [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md) | İrsaliyeye bağlı üretim giriş stok fişi başlığı açar ('Sipariş ID … - Sipariş DT ID …'); depo olarak DEPOLAR'ın ilk kaydını alır. |
| ✏️ | 🟧 | [__IrsaliyeInsert](../prosedurler/__IrsaliyeInsert.md) | IRSALIYE başlığını tüm kolonlarıyla ekler; numara verilmemişse __SonSeriNoGetir ile üretir, yeni ID'yi döndürür. İki sürüm (restoran/mezbaha |
| ✏️ | 🟧 | [__IrsaliyeUpdate](../prosedurler/__IrsaliyeUpdate.md) | IRSALIYE başlığını tüm kolonlarıyla günceller. |

## Trigger'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_Irsaliye_After_Delete](../triggerlar/TGR_Irsaliye_After_Delete.md) | Silinen irsaliyeyi IRSALIYE_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md) | Faturalanmış satırı yoksa irsaliye satırlarını (FATURADT) siler; irsaliyeyi her durumda siler ve SPSEVKIYAT bağını kaldırır. Faturalı satırl |
| ✏️ | 🟧 | [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md) | Silinen irsaliyeye bağlı stok fişlerini satır satır siler (READPAST'li WHILE döngüsü — kilitte sonsuz döngü riski). |

## Fonksiyonlar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CarininIrsaliyeSevkToplami](../fonksiyonlar/FN$CarininIrsaliyeSevkToplami.md) | Bir carinin irsaliyelerinin sevk kontrol (SEVKKONTROL) toplamları. |
| ✏️ | 🟦 | [FN$IrsaliyeDetayi](../fonksiyonlar/FN$IrsaliyeDetayi.md) | Bir irsaliyenin satırlarını (FATURADT.Irsaliye_FID) işlem açıklamasıyla döndürür. |
| ✏️ | 🟦 | [FN$SevkIrsaliyeToplamlari](../fonksiyonlar/FN$SevkIrsaliyeToplamlari.md) | Bir irsaliyenin sevk kontrol toplamları (SEVKKONTROL). |
