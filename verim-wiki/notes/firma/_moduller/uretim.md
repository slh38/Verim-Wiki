!!! info "Modül özeti"
    Reçete (ürün ağacı), iş emri, aşama (iş istasyonu) takibi, stok giriş/çıkışı, fason ve planlama. **Verim'in çekirdek `URETIM*` tabloları hiçbir müşteride kullanılmıyor**; üretim tamamen yerel geliştiricinin 🟧 `__URETIM*` yapısıyla yürüyor. Asıl prosedür: `__UretimGirisCikisYap` (mamul girişi + reçeteden orantılı hammadde çıkışı). Müşteriye göre çok farklı: elitra (mobilya) sipariş satırına özel reçete kopyası, brango (çelik kapı) ölçü formüllü parametrik reçete, adım fason, mezbaha karkas parçalama.
    Ayrıntı: **[Üretim](../../../akislar/uretim.md)**.
