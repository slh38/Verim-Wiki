# Modül: Proje

## Tablolar (3)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BAGLIPROJE](../tablolar/BAGLIPROJE.md) | Çekirdek: bir belgenin (kasa, banka, dekont, fatura, irsaliye, sipariş, stok fişi, çek) bağlı olduğu proje. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) | Çekirdek: belgenin projelere oran/tutar dağılımı (borç/alacak, TL). Finans ve fatura trigger'ları güncel tutar; boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PROJE](../tablolar/PROJE.md) | Çekirdek proje kartı (ad, durum, toplam borç/alacak/bakiye; BAGLIPROJEDT trigger'ları artımlı tutar). Hiçbir müşteride kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## View'lar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md) | Proje dağılımlarını kaynak belgeyle (fatura, kasa, banka, dekont, çek, cari ekstre) ve işlem kodu açıklamasıyla listeler. |

## Stored Procedure'ler (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$BakimProjeToplamlari](../prosedurler/SP$BakimProjeToplamlari.md) | PROJE toplamlarını BAGLIPROJEDT'den yeniden hesaplar. |

## Trigger'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Delete](../triggerlar/TGR_BAGLIPROJEDT_After_Delete.md) | Silinen proje dağılımını PROJE toplamından düşer. |
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Insert](../triggerlar/TGR_BAGLIPROJEDT_After_Insert.md) | Proje dağılımını PROJE toplamına ekler. |
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Update](../triggerlar/TGR_BAGLIPROJEDT_After_Update.md) | Proje dağılımı değişince PROJE toplamını düzeltir. |
