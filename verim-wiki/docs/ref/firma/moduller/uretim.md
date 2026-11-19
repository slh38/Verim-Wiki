# Modül: Üretim / Reçete / Fason / Kalite

!!! info "Modül özeti"
    Reçete (ürün ağacı), iş emri, aşama (iş istasyonu) takibi, stok giriş/çıkışı, fason ve planlama. **Verim'in çekirdek `URETIM*` tabloları hiçbir müşteride kullanılmıyor**; üretim tamamen yerel geliştiricinin 🟧 `__URETIM*` yapısıyla yürüyor. Asıl prosedür: `__UretimGirisCikisYap` (mamul girişi + reçeteden orantılı hammadde çıkışı). Müşteriye göre çok farklı: elitra (mobilya) sipariş satırına özel reçete kopyası, brango (çelik kapı) ölçü formüllü parametrik reçete, adım fason, mezbaha karkas parçalama.
    Ayrıntı: **[Üretim](../../../akislar/uretim.md)**.


## Tablolar (67)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md) | Çekirdek: alt stoklu (beden/renk) mamulün üretim satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md) | Çekirdek: reçete satırının alt stok (beden/renk) kırılımı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md) | Çekirdek: üretim satırının alt stok kırılımı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASAMARCT](../tablolar/ASAMARCT.md) | Çekirdek: reçetenin aşamaları. Boş; yerine 🟧 __ASAMAURTRCT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASAMAURT](../tablolar/ASAMAURT.md) | Çekirdek: üretim emrinin aşamaları. Boş; yerine 🟧 __ASAMAURT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FASON](../tablolar/FASON.md) | Çekirdek: fason (dışarıya yaptırılan iş) başlığı. Boş; yerine 🟧 __FASON. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FASONDT](../tablolar/FASONDT.md) | Çekirdek: fason satırları; silinince TGR_FasonDT_After_Delete bağlı dekont ve stok fişini siler. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEHATAKOD](../tablolar/KALITEHATAKOD.md) | Çekirdek: kalite hata kodları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROL](../tablolar/KALITEKONTROL.md) | Çekirdek: kalite kontrol kaydı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md) | Çekirdek: kalite kontrol hareketleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROLRESIM](../tablolar/KALITEKONTROLRESIM.md) | Çekirdek: kalite kontrol fotoğrafları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIM](../tablolar/URETIM.md) | Çekirdek üretim emri. Hiçbir müşteride kullanılmıyor (0 satır); üretim 🟧 __URETIM ile yürüyor. Trigger'ları (TGR_Uretim_*) sipariş satırının | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMASAMA](../tablolar/URETIMASAMA.md) | Çekirdek: üretim aşama hareketi. Boş; yerine 🟧 __URETIMASAMA. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) | Çekirdek: aşama adları. Boş; yerine 🟧 __URETIMASAMAADI. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMBANDI](../tablolar/URETIMBANDI.md) | Çekirdek: üretim bandı/hattı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMDT](../tablolar/URETIMDT.md) | Çekirdek: üretim emri satırları. Boş; yerine 🟧 __URETIMDT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMGOREVSIRA](../tablolar/URETIMGOREVSIRA.md) | Çekirdek: üretim görev sırası. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md) | Çekirdek: üretimde kullanılan lotlar; trigger'ları LOT/LOTHAREKET'i günceller. Boş (lot takibi hiçbir müşteride yok). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMMAMUL](../tablolar/URETIMMAMUL.md) | Çekirdek: üretimin çoklu mamul çıktıları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLAN](../tablolar/URETIMPLAN.md) | Çekirdek: üretim planı başlığı. Boş; Elitra 🟧 __URETIMPLANLAMA kullanıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLANDT](../tablolar/URETIMPLANDT.md) | Çekirdek: üretim planı satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLANMAMUL](../tablolar/URETIMPLANMAMUL.md) | Çekirdek: planın mamulleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCT](../tablolar/URETIMRCT.md) | Çekirdek üretim reçetesi. Yalnız Elitra'da 308 satır (eski kullanım); asıl reçeteler 🟧 __URETIMRCT'de. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 308 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTDT](../tablolar/URETIMRCTDT.md) | Çekirdek reçete satırları. Yalnız Elitra'da 334 satır. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 334 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) | Çekirdek: reçete satırının alt satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md) | Çekirdek: reçetenin yan ürünleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTSURECLER](../tablolar/URETIMRCTSURECLER.md) | Çekirdek: reçete süreçleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md) | Çekirdek: üretim ↔ sipariş bağlantısı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSIRASI](../tablolar/URETIMSIRASI.md) | Çekirdek: üretim sırası. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSTOKDETAY](../tablolar/URETIMSTOKDETAY.md) | Çekirdek: üretim stok detayı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSURECI](../tablolar/URETIMSURECI.md) | Çekirdek: üretim süreci şablonu. Boş; yerine 🟧 __URETIMSURECI. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSURECIDT](../tablolar/URETIMSURECIDT.md) | Çekirdek: süreç aşamaları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md) | Çekirdek: aşama başlangıç/bitiş hareketi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ASAMADT](../tablolar/__ASAMADT.md) | 🟧 Aşama detayı (Elitra 7, Brango 5 satır). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 | – | 5 |
| ✏️ | 🟧 | [__ASAMAURT](../tablolar/__ASAMAURT.md) | 🟧 İş emrinin aşamaları (aşama adı, sıra, süre); emir açılınca reçetenin __ASAMAURTRCT satırlarından kopyalanır. Tamamlanınca __URETIM_INSERT | 0 | 0 | 0 | 0 | 0 | 1 | 47 | 0 | 17.458 | – | 6.357 |
| ✏️ | 🟧 | [__ASAMAURTRCT](../tablolar/__ASAMAURTRCT.md) | 🟧 Reçetenin aşamaları (aşama adı, sıra, birim süre). Elitra 86.911, Brango 46.971. Mezbahada aşama adı operatör adı olarak kullanılmış. | 0 | 0 | 6 | 0 | 2 | 2 | 197 | 0 | 86.911 | – | 46.971 |
| ✏️ | 🟧 | [__CALISMASURESI](../tablolar/__CALISMASURESI.md) | 🟧 Aşama başına çalışma takvimi/süre (__CalismaSuresiKalan okur). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTALEPURETIM](../tablolar/__DEPOTALEPURETIM.md) | 🟧 Üretim için depo talebi bağlantısı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASON](../tablolar/__FASON.md) | 🟧 Fason fişi: verilen (UR_VerilenFason: hammaddeyi fasoncuya gönder) / alınan (UR_AlınanFason); cari, mamul, miktar, fason ücreti, hizmet ka | 0 | 0 | 0 | 0 | 0 | 0 | 1.252 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONATAMA](../tablolar/__FASONATAMA.md) | 🟧 Fason fişi ↔ üretim emri ataması. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md) | 🟧 Fasoncudan geri çekilen mamul (giriş stok fişi satırı, fatura satırı, fason ücreti). Insert trigger'ı emrin GERCEKLESENURT'unu, sipariş re | 0 | 0 | 0 | 0 | 0 | 0 | 1.251 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md) | 🟧 Fasoncuya verilen hammadde satırları (stok, miktar, birim fiyat). adım 4.660. | 0 | 0 | 0 | 0 | 0 | 0 | 4.660 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLON](../tablolar/__KALITEKONTROLSABLON.md) | 🟧 Kalite kontrol şablonu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLONDT](../tablolar/__KALITEKONTROLSABLONDT.md) | 🟧 Kalite kontrol şablonu maddeleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLONDTVERI](../tablolar/__KALITEKONTROLSABLONDTVERI.md) | 🟧 Kalite kontrol maddesi seçenekleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSONUC](../tablolar/__KALITEKONTROLSONUC.md) | 🟧 Kalite kontrol sonuçları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__RECETEMALIYET](../tablolar/__RECETEMALIYET.md) | 🟧 Reçete maliyet geçmişi (reçete, tarih, maliyet). Elitra 1.670, adım 257, Brango 71. | 0 | 0 | 0 | 0 | 0 | 0 | 257 | 0 | 1.670 | – | 71 |
| ✏️ | 🟧 | [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md) | 🟧 Toplu üretim partisi: sipariş (takım) satırı ↔ parti no. Elitra 6.765 ('8-3' hafta-sıra), Brango 449 ('27-HAFTA'). Emir silinince __TGR_Ur | 0 | 0 | 5 | 0 | 0 | 1 | 0 | 0 | 6.765 | – | 449 |
| ✏️ | 🟧 | [__URETIM](../tablolar/__URETIM.md) | 🟧 Üretim emri (iş emri) başlığı: hangi reçeteyle hangi mamulden ne kadar üretilecek, ne kadarı gerçekleşti, hangi sipariş satırı için, hangi | 0 | 0 | 1 | 0 | 4 | 1 | 160 | 0 | 33.866 | – | 1.477 |
| ✏️ | 🟧 | [__URETIMASAMA](../tablolar/__URETIMASAMA.md) | 🟧 Üretim aşama hareketi: bir iş emrinin bir aşamada ne kadar işlendiği, operatör, başlangıç/bitiş zamanı. __UretimGirisCikisYap 'GCFIS' satı | 0 | 0 | 0 | 0 | 0 | 1 | 48 | 0 | 31.138 | – | 1.518 |
| ✏️ | 🟧 | [__URETIMASAMAADI](../tablolar/__URETIMASAMAADI.md) | 🟧 Aşama (iş istasyonu) sözlüğü: KUMAŞ KESİM, MONTAJ, BOYAHANE, KASA KAPLAMA… Elitra 16, Brango 8; mezbahada PARÇALAMA ve operatör adları. | 0 | 0 | 6 | 0 | 5 | 1 | 5 | 0 | 16 | – | 8 |
| ✏️ | 🟧 | [__URETIMBANDI](../tablolar/__URETIMBANDI.md) | 🟧 Üretim bandı (Brango 1). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 1 |
| ✏️ | 🟧 | [__URETIMBITTI](../tablolar/__URETIMBITTI.md) | 🟧 Tamamlanan emir × aşama (Uretim_FID, Asama_FID). __URETIM_INSERT/UPDATE yazar (sevkiyat türü 'Tartılı Sevkiyat' değilse ve gerçekleşen ≥ p | 0 | 0 | 5 | 0 | 0 | 0 | 40 | 0 | 16.861 | – | 30 |
| ✏️ | 🟧 | [__URETIMDT](../tablolar/__URETIMDT.md) | 🟧 İş emrinin hammadde satırları (emir açılınca reçeteden kopyalanır): stok/hizmet/alt reçete, miktar, birim, fiyat, ölçü değerleri. __Uretim | 0 | 0 | 0 | 0 | 0 | 1 | 882 | 0 | 465.395 | – | 13.678 |
| ✏️ | 🟧 | [__URETIMKONTROL](../tablolar/__URETIMKONTROL.md) | 🟧 Üretim kontrol kaydı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMLOKASYON](../tablolar/__URETIMLOKASYON.md) | 🟧 Üretim lokasyonları (yalnız mezbaha V3, 4). | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMOLCUTIPISABLON](../tablolar/__URETIMOLCUTIPISABLON.md) | 🟧 Ölçü tipi şablonu (pervaz ölçü tipleri; Elitra 1, Brango 1). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | – | 1 |
| ✏️ | 🟧 | [__URETIMOLCUTIPISABLONDT](../tablolar/__URETIMOLCUTIPISABLONDT.md) | 🟧 Ölçü tipi şablonu satırları ('DIŞ PERVAZDAN…'). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | – | 5 |
| ✏️ | 🟧 | [__URETIMPLANLAMA](../tablolar/__URETIMPLANLAMA.md) | 🟧 Üretim planlaması: sipariş satırı, sıra, üretim parti no, satın alma onayı ve tarihi. Elitra 7.364. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.364 | – | 7 |
| ✏️ | 🟧 | [__URETIMRCT](../tablolar/__URETIMRCT.md) | 🟧 Üretim reçetesi (ürün ağacı) başlığı: hangi mamul, hangi süreç (aşama şablonu), parametrik ölçüler (DEGER1-15), maliyet. Çekirdek URETIMRC | 0 | 0 | 3 | 0 | 11 | 2 | 392 | 0 | 55.387 | – | 19.930 |
| ✏️ | 🟧 | [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) | 🟧 Reçete satırı: hammadde (stok), masraf/hizmet ya da alt reçete; miktar, birim, fiyat, ölçü formülü. Elitra 460.038, Brango 212.837. İş emr | 0 | 0 | 3 | 0 | 33 | 3 | 1.246 | 0 | 460.038 | – | 212.837 |
| ✏️ | 🟧 | [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md) | 🟧 Reçete satırının alt satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMRCTHESAPSABLONU](../tablolar/__URETIMRCTHESAPSABLONU.md) | 🟧 Ana reçete → alt reçete ölçü formülleri (Deger1-15Sablon: '[Kapı_En]-[…]', '[İç Pervaz Sağ]'). Yalnız Brango (7.565): alt parçaların ölçül | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 7.565 |
| ✏️ | 🟧 | [__URETIMRCTSURECLER](../tablolar/__URETIMRCTSURECLER.md) | 🟧 Reçete süreçleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMSURECI](../tablolar/__URETIMSURECI.md) | 🟧 Üretim süreci (aşama dizisi şablonu): kod, ad ('ÇELİK KAPI', 'KIRLENT ÜRETİM'). Reçetenin UretimSureci_FID'i. | 0 | 0 | 3 | 0 | 4 | 1 | 7 | 0 | 11 | – | 4 |
| ✏️ | 🟧 | [__URETIMSURECIDT](../tablolar/__URETIMSURECIDT.md) | 🟧 Sürecin sıralı aşamaları (SiraNo, aşama). | 0 | 0 | 6 | 0 | 7 | 1 | 5 | 0 | 20 | – | 20 |
| ✏️ | 🟧 | [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md) | 🟧 Aşama başlama/bitiş olayları (emir, aşama, sıra, zaman, önceki zaman, durum, miktar); __UrtAsamaHareketiKaydet yazar, __UretimDetayli okur | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | – | 0 |

## View'lar (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_URETIM](../viewler/View_URETIM.md) | Çekirdek URETIM listesi (özel kod, sipariş, bant). Çekirdek tablo boş olduğu için boş döner. |
| ✏️ | 🟦 | [View_URETIMASAMAOZET](../viewler/View_URETIMASAMAOZET.md) | Çekirdek aşama özeti (boş tablolardan). |
| ✏️ | 🟦 | [View_URETIMPLAN](../viewler/View_URETIMPLAN.md) | Çekirdek üretim planı listesi (boş). |
| ✏️ | 🟦 | [View_URETIMRCT](../viewler/View_URETIMRCT.md) | Çekirdek reçete listesi. |
| ✏️ | 🟦 | [View_URETIMSURECIDT](../viewler/View_URETIMSURECIDT.md) | Çekirdek süreç aşamaları listesi (boş). |
| ✏️ | 🟦 | [View_URETIMSURELERI](../viewler/View_URETIMSURELERI.md) | Çekirdek aşama süreleri (boş). |

## Stored Procedure'ler (18)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$UretimHarcananRezerve](../prosedurler/SP$UretimHarcananRezerve.md) | Çekirdek: üretim satırı için harcanan rezerve miktarı ST_UretimRezerve stok fişi satırlarına yazar. |
| ✏️ | 🟧 | [__HizliUretim](../prosedurler/__HizliUretim.md) | 🟧 Restoran/GeraPOS 'günün ürünü' hızlı üretimi: satılan reçeteli ürün için üretim stok fişi (giriş + hammadde çıkışı) açar, alt reçetelerde  |
| ✏️ | 🟧 | [__UretimDelete](../prosedurler/__UretimDelete.md) | 🟧 __URETIM emrini siler (silme trigger'ı stok fişlerini de siler). |
| ✏️ | 🟧 | [__UretimDTDelete](../prosedurler/__UretimDTDelete.md) | 🟧 __URETIMDT satırını siler (uygulama katmanı yardımcısı). |
| ✏️ | 🟧 | [__UretimDTInsert](../prosedurler/__UretimDTInsert.md) | 🟧 __URETIMDT satırı ekler (tüm kolonlar parametre). |
| ✏️ | 🟧 | [__UretimDTUpdate](../prosedurler/__UretimDTUpdate.md) | 🟧 __URETIMDT satırını günceller. |
| ✏️ | 🟧 | [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md) | 🟧 Üretim bildirimi: bir iş emri (__URETIM) için üretilen miktarı stoğa işler. Emrin giriş fişine mamul girişi (ST_UretimGiris), çıkış fişine |
| ✏️ | 🟧 | [__UretimGirisCikisYapAltUretimli](../prosedurler/__UretimGirisCikisYapAltUretimli.md) | 🟧 GeraPOSWeb 'UretimAsamaIlerlet' giriş noktası: emri (ve izin varsa alt üretimleri) __UretimGirisCikisYap ile bildirir. |
| ✏️ | 🟧 | [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md) | 🟧 Bir __URETIMDT satırı için hammadde çıkışı STOKFISIDT satırı yazar: miktar = MIKTARI ÷ URETIMCARPANI × bildirilen; stok yoksa masraf/hizme |
| ✏️ | 🟧 | [__UretimInsert](../prosedurler/__UretimInsert.md) | 🟧 __URETIM emri ekler (tüm kolonlar parametre). |
| ✏️ | 🟧 | [__UretimRCTDelete](../prosedurler/__UretimRCTDelete.md) | 🟧 Reçeteyi siler. |
| ✏️ | 🟧 | [__UretimRCTDTDelete](../prosedurler/__UretimRCTDTDelete.md) | 🟧 Reçete satırını siler. |
| ✏️ | 🟧 | [__UretimRCTDTInsert](../prosedurler/__UretimRCTDTInsert.md) | 🟧 Reçete satırı ekler. |
| ✏️ | 🟧 | [__UretimRCTDTUpdate](../prosedurler/__UretimRCTDTUpdate.md) | 🟧 Reçete satırını günceller. |
| ✏️ | 🟧 | [__UretimRCTInsert](../prosedurler/__UretimRCTInsert.md) | 🟧 Reçete ekler. |
| ✏️ | 🟧 | [__UretimRCTUpdate](../prosedurler/__UretimRCTUpdate.md) | 🟧 Reçeteyi günceller. |
| ✏️ | 🟧 | [__UretimUpdate](../prosedurler/__UretimUpdate.md) | 🟧 __URETIM emrini günceller. |
| ✏️ | 🟧 | [__UrtAsamaHareketiKaydet](../prosedurler/__UrtAsamaHareketiKaydet.md) | 🟧 Aşama başlat/bitir olayını __URTASAMAHAREKETI'ne yazar (önceki olayın durumuna göre). |

## Trigger'lar (24)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTSTOKRECETE_After_Insert](../triggerlar/TGR_ALTSTOKRECETE_After_Insert.md) | Çekirdek ALTSTOKRECETE insert trigger'ı (boş tablo). |
| ✏️ | 🟦 | [TGR_ALTSTOKURETIM_After_Insert](../triggerlar/TGR_ALTSTOKURETIM_After_Insert.md) | Çekirdek ALTSTOKURETIM insert trigger'ı (boş tablo). |
| ✏️ | 🟦 | [TGR_FasonDT_After_Delete](../triggerlar/TGR_FasonDT_After_Delete.md) | Çekirdek FASONDT silinince bağlı dekont ve stok fişini siler (boş tablo). |
| ✏️ | 🟦 | [TGR_UretimAsamaAdi_After_Delete](../triggerlar/TGR_UretimAsamaAdi_After_Delete.md) | Çekirdek; aşama silinince bant kaydını temizler. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Delete](../triggerlar/TGR_UretimDT_After_Delete.md) | Çekirdek URETIMDT silme trigger'ı. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Insert](../triggerlar/TGR_UretimDT_After_Insert.md) | Çekirdek URETIMDT ekleme trigger'ı. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Update](../triggerlar/TGR_UretimDT_After_Update.md) | Çekirdek URETIMDT güncelleme trigger'ı. |
| ✏️ | 🟦 | [TGR_URETIMDT_InsteadOf_Delete](../triggerlar/TGR_URETIMDT_InsteadOf_Delete.md) | Çekirdek URETIMDT silmesi; alt stok ve lot hareketlerini de siler. |
| ✏️ | 🟦 | [TGR_URETIMLOTHAREKET_After_Delete](../triggerlar/TGR_URETIMLOTHAREKET_After_Delete.md) | Çekirdek; lot hareketini geri alır. |
| ✏️ | 🟦 | [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md) | Çekirdek; lot hareketi yazar. |
| ✏️ | 🟦 | [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md) | Çekirdek reçete satırı silme; alt satırları da siler. |
| ✏️ | 🟦 | [TGR_UretimRct_InsteadOf_Delete](../triggerlar/TGR_UretimRct_InsteadOf_Delete.md) | Çekirdek reçete silme; satırlarını da siler. |
| ✏️ | 🟦 | [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md) | Çekirdek URETIM eklenince sipariş satırının üretimdeki miktarını (SP$StokUretimdekiMiktarToplami) ve satırları günceller. Tablo boş. |
| ✏️ | 🟦 | [TGR_Uretim_After_Update](../triggerlar/TGR_Uretim_After_Update.md) | Çekirdek URETIM güncellemesinde sipariş satırını günceller. |
| ✏️ | 🟦 | [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md) | Çekirdek URETIM silmesi; stok fişlerini, aşamaları, satırları ve lot hareketlerini siler, sipariş satırını günceller. |
| ✏️ | 🟧 | [__FASONDELETE](../triggerlar/__FASONDELETE.md) | 🟧 __FASON silinince emrin FASONMIKTARI'nı düşer, aşama hareketinin GIREN'ini geri artırır. Tek satır varsayar. |
| ✏️ | 🟧 | [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md) | 🟧 Çekilen fason satırı silinince gerçekleşen miktarı, sipariş rezervini ve SIPARISDT.URETIMMIKTARI'nı geri alır; bağlı stok fişi satırı/fişi |
| ✏️ | 🟧 | [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md) | 🟧 Fasondan çekilen miktarı emrin GERCEKLESENURT'una, __SIPARISURETIM.Karsilanan'a, __REZERVSTOK.StokSevkMiktari'na ve SIPARISDT.URETIMMIKTAR |
| ✏️ | 🟧 | [__TGR_URETIMDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMDT_InsteadOf_Delete.md) | 🟧 __URETIMDT silmesi; alt stok ve lot hareketlerini de siler. |
| ✏️ | 🟧 | [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md) | 🟧 Reçete satırı silmesi; alt stok reçetesi ve alt satırları da siler. |
| ✏️ | 🟧 | [__TGR_UretimRct_InsteadOf_Delete](../triggerlar/__TGR_UretimRct_InsteadOf_Delete.md) | 🟧 Reçete silinince satırlarını siler. Tek satır varsayar. |
| ✏️ | 🟧 | [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md) | 🟧 Emir silinince giriş/çıkış stok fişlerini (tüm bildirimleriyle), lot hareketlerini, aşamalarını (__ASAMAURT), satırlarını ve aynı stok + p |
| ✏️ | 🟧 | [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md) | 🟧 Emir eklenince gerçekleşen ≥ planlanan ise (ve sevkiyat türü 'Tartılı Sevkiyat' değilse) emrin tüm aşamalarını __URETIMBITTI'ye yazar. Sev |
| ✏️ | 🟧 | [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md) | 🟧 __URETIM_INSERT'in güncelleme karşılığı; bildirimle tamamlanan emirde aşamaları bitti işaretler. |

## Fonksiyonlar (13)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AltReceteListesi](../fonksiyonlar/FN$AltReceteListesi.md) | Çekirdek reçetenin alt reçetelerini özyinelemeli listeler (URETIMRCT; boş). |
| ✏️ | 🟦 | [FN$UretimAltReceteler](../fonksiyonlar/FN$UretimAltReceteler.md) | Çekirdek reçetenin alt reçeteleri (URETIMRCT; boş). |
| ✏️ | 🟧 | [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md) | 🟧 Bir sipariş satırının (ya da takım satırının) reçetelerine göre aşama başına toplam süre (__ASAMAURTRCT.Sure × miktar). Termin hesabı için |
| ✏️ | 🟧 | [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md) | 🟧 Sipariş listesi (__ID_Varchar_List tablo parametresi) için aşama başına toplam süre. |
| ✏️ | 🟧 | [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md) | 🟧 __AsamaSureToplu'nun teslim tarihi filtresiyle (__TESLIMTARIHI) içeriden seçen hâli. |
| ✏️ | 🟧 | [__CalismaSuresiKalan](../fonksiyonlar/__CalismaSuresiKalan.md) | 🟧 Aşamanın çalışma takviminden kalan süre ve bitiş tarihi (__CALISMASURESI). |
| ✏️ | 🟧 | [__CM](../fonksiyonlar/__CM.md) | Üretim aşaması çıkış toplamları (miktar, Miktar2, Miktar3) — üretim aşama takibi için. |
| ✏️ | 🟧 | [__G](../fonksiyonlar/__G.md) | Üretim aşaması giriş toplamları (Uretim_FID bazında GIREN, Miktar2, Miktar3). |
| ✏️ | 🟧 | [__UretimDetayli](../fonksiyonlar/__UretimDetayli.md) | 🟧 Bir emir/aşama için aşama hareketleri ayrıntısı (başlama/bitiş, operatör, süre); __URTASAMAHAREKETI ve __ASAMAURT'tan. |
| ✏️ | 🟧 | [__UretimDetayliOperatorBazli](../fonksiyonlar/__UretimDetayliOperatorBazli.md) | 🟧 Operatöre göre aşama hareketleri. |
| ✏️ | 🟧 | [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md) | 🟧 Tüm emirlerin aşama ayrıntısı (bitmemiş aşamalar). |
| ✏️ | 🟧 | [__UretimeAitSiparisAdi](../fonksiyonlar/__UretimeAitSiparisAdi.md) | 🟧 OZELKOD'dan ('&lt;SiparisDT_ID&gt;.&lt;SATIR&gt;') sipariş/takım satırının ürün adını döner. |
| ✏️ | 🟧 | [__UretimlereAitAsamaFiltreleri](../fonksiyonlar/__UretimlereAitAsamaFiltreleri.md) | 🟧 Emrin reçete satırlarından aşamada gösterilecek satırlar (GosterilecekAsama). |
