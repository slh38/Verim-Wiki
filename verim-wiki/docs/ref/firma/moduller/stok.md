# Modül: Stok Kartı / Varyant / Barkod / Fiyat / Kategori

!!! info "Modül özeti"
    Stok kartı, birim, barkod, fiyat listeleri, varyant (renk/beden), kategori, özel kodlar, takım ürün, resimler ve pazar yeri senkron tetikleyicileri. Stok miktarları FATURADT/STOKFISIDT trigger'larıyla tutulur; fiyatlar FN$FiyatGetir ile çözülür; her STOKKART/FIYAT değişikliği __AKTARIM kuyruğuna düşer.
    Uçtan uca anlatım: **[Stok, fiyat ve pazar yeri senkronu](../../../akislar/stok.md)**.


## Tablolar (77)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md) | Stokların alternatifleri (muadil ürünler); ekleme/silmede rpr_STOKALTERNATIFLERI ve STOKKART.miAlternatifiVar trigger'la güncellenir. | 804 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOK](../tablolar/ALTSTOK.md) | Varyant (renk × beden) bazında stok hareketleri — fatura/irsaliye/stok fişi satırlarının varyant kırılımı; varyant mevcudu bu tablodan hesap | 31.468 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBEDENTANIMI](../tablolar/ALTSTOKBEDENTANIMI.md) | Varyant beden tanımları (beden grubuna bağlı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) | Varyant şablonunun 1. boyut değerleri (ör. beden ya da renk listesi); ALTSTOK/BARKOD.BOYUT1_FID buraya bakar. | 601 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) | Varyant şablonunun 2. boyut değerleri; ALTSTOK/BARKOD.BOYUT2_FID buraya bakar. | 2.436 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md) | Depo talep satırlarının varyant kırılımı (talep, onay, karşılanan, bekleyen miktarlar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKDIKEY](../tablolar/ALTSTOKDIKEY.md) | Eski varyant dikey boyut tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKRENKTANIMI](../tablolar/ALTSTOKRENKTANIMI.md) | Varyant renk tanımları (renk grubuna bağlı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) | Varyant şablonu (ör. 'Renk-Beden', marka-sezon beden seti); STOKKART.AltStokSablonu_FID buraya bakar, boyut değerleri ALTSTOKBOYUT1/2'de. | 532 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKYATAY](../tablolar/ALTSTOKYATAY.md) | Eski varyant yatay boyut tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASORTI](../tablolar/ASORTI.md) | Asorti (beden seti/seri) başlığı — bir varyant şablonunda birlikte satılan beden dağılımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASORTIDT](../tablolar/ASORTIDT.md) | Asorti satırları (boyut × miktar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md) | Avantajlı ürün kampanya senaryoları (X alana Y indirim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BARKOD](../tablolar/BARKOD.md) | Stok barkodları — bir stoğun birden fazla barkodu olabilir; barkod birim ve (varyantlı üründe) renk/beden boyutuna bağlıdır, tartılı ürün ba | 94.893 | 1 | 239 | 2 | 16 | 2 | 1.570 | 4.512 | 7 | 319 | 1.345 |
| ✏️ | 🟦 | [BEDENGRUBU](../tablolar/BEDENGRUBU.md) | Beden grupları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BEDENTANIMI](../tablolar/BEDENTANIMI.md) | Beden tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) | Stoğa özel birim çarpanı istisnaları; değişince FIYAT.AnaBirimCarpani güncellenir. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BIRIMTANIM](../tablolar/BIRIMTANIM.md) | Birim seti başlığı (ör. 'Adet', 'Kg', 'Koli-Adet') — bir stoğun kullanabileceği birimlerin grubu; birimler ve çarpanları BIRIMTANIMDT'de. | 9 | 2 | 4 | 2 | 3 | 7 | 15 | 6 | 11 | 12 | 23 |
| ✏️ | 🟦 | [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) | Birim setindeki birimler, ana birime çarpanları ve e-Fatura (UN/ECE) birim kodları. | 11 | 2 | 8 | 2 | 5 | 11 | 84 | 8 | 491 | 12 | 30 |
| ✏️ | 🟦 | [ETIKETBASLIK](../tablolar/ETIKETBASLIK.md) | Ekran etiketlerinin (form/nesne başlıkları) kullanıcı tarafından yeniden adlandırılması. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIFODEGERI](../tablolar/FIFODEGERI.md) | FIFO maliyet hesaplama sonuçları (hareket bazında kalan miktar, FIFO değeri, hareketli ortalama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYAT](../tablolar/FIYAT.md) | Fiyat listesi satırları — stok × fiyat grubu × birim (ve isteğe bağlı cari / cari grubu / stok grubu) için birim fiyat, indirim/zam yüzdesi  | 232.950 | 127 | 2.701 | 372 | 32 | 619 | 3 | 12.206 | 7.796 | 11 | 0 |
| ✏️ | 🟦 | [FIYATBAGLA](../tablolar/FIYATBAGLA.md) | Fiyat bağlantısı (anlaşma/kontrat) başlığı — cariyle belirli dönem/miktar/tutar için sabit fiyat anlaşması. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) | Fiyat bağlantısı satırları (stok / stok grubu ve anlaşma fiyatı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md) | Fatura satırlarının hangi fiyat bağlantısından karşılandığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATGRUBU](../tablolar/FIYATGRUBU.md) | Fiyat listeleri (satış fiyatı, alış fiyatı, kanal fiyatları, KDV dahil/hariç listeler) — FIYAT satırları bir fiyat grubuna aittir. | 18 | 2 | 4 | 3 | 2 | 11 | 6 | 9 | 8 | 11 | 3 |
| ✏️ | 🟦 | [FIYATLST](../tablolar/FIYATLST.md) | Geçici fiyat listesi çalışma tablosu. Veri yok. | – | 0 | 0 | 0 | – | 0 | – | – | – | – | – |
| ✏️ | 🟦 | [GRPFIYAT](../tablolar/GRPFIYAT.md) | Eski grup fiyat hesaplama tablosu (cari grubu, çarpan, iskonto, yuvarlama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GUNLUKFIYAT](../tablolar/GUNLUKFIYAT.md) | Günlük piyasa fiyatı ve uygulanacak fiyat (ör. et/sebze gibi günlük değişen ürünler). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GUNLUKFIYATAYARLA](../tablolar/GUNLUKFIYATAYARLA.md) | Bir stoğun fiyatını başka stoğun günlük fiyatından formülle türetme tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [HEDIYEURUN](../tablolar/HEDIYEURUN.md) | Hediye ürün kampanya senaryoları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [INACTIVALTSTOK](../tablolar/INACTIVALTSTOK.md) | Pasif (satışa kapalı) varyant kombinasyonları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KTGRSTK](../tablolar/KTGRSTK.md) | Eski kategori ağacı tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MALIYET](../tablolar/MALIYET.md) | Maliyet raporu çalışma tablosu (alış-satış eşleştirme). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MEMSTOKMIKTAR](../tablolar/MEMSTOKMIKTAR.md) | Bellek içi stok miktarı çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [OZELLIST](../tablolar/OZELLIST.md) | Genel amaçlı sözlük/lookup tablosu — stok grubu, marka, özel kodlar, cari grubu, belge özel kodları gibi bütün "seçmeli kod" değerleri TURU  | 1.391 | 23 | 430 | 3 | 92 | 12 | 213 | 236 | 492 | 61 | 632 |
| ✏️ | 🟦 | [PROMOSYON](../tablolar/PROMOSYON.md) | Promosyon tanımları (şart miktarı/tutarı, hediye ürün, N al M öde, n. ürün indirimi). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RENKGRUBU](../tablolar/RENKGRUBU.md) | Renk grupları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RENKTANIMI](../tablolar/RENKTANIMI.md) | Renk tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md) | Varyant mevcutlarının matris raporu (satır = boyut1, Y01..Yn = boyut2) — SP$AltStokToplamlariniHesapla doldurur. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md) | Varyant mevcutlarının satır bazlı raporu (boyut1, boyut2, mevcut, birim, web'e gönderildi mi) — SP$AltStokToplamlariniHesapla2 doldurur. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md) | rpr_ALTSTOKTOPLAMLARI'nın bekleyen sipariş düşülmüş sürümü. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md) | rpr_ALTSTOKTOPLAMLARI2'nin bekleyen sipariş düşülmüş sürümü. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md) | Alternatif stok ilişkilerinin seviyeli düzleştirilmiş rapor tablosu (ALTERNATIFSTOK trigger'ları doldurur). V1'deki adı rpr_STOKALTERNATIFLE | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SABLONETIKETDEGER](../tablolar/SABLONETIKETDEGER.md) | Stok etiket şablonu alanlarının seçenek değerleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STALTDTY](../tablolar/STALTDTY.md) | Eski stok-varyant eşleşme tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKBOYUT](../tablolar/STOKBOYUT.md) | Stoğun fiziksel ölçüleri (en, boy, yükseklik, ağırlık, alan, hacim, birim) — toptanda ebatlı ürünler, kargo/desi hesabı. | 1 | 0 | 7 | 0 | 3 | 241 | 31 | 0 | 58 | 0 | 71 |
| ✏️ | 🟦 | [STOKDETAYSABLON](../tablolar/STOKDETAYSABLON.md) | Stoğa özel teknik detay konu/açıklama çiftleri (ör. AYAKLIK=METAL). | 0 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 370 | 0 | 0 |
| ✏️ | 🟦 | [STOKETIKETSABLON](../tablolar/STOKETIKETSABLON.md) | Stok özellik (etiket) şablonu başlığı — ürün özellik setleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKETIKETSABLONDT](../tablolar/STOKETIKETSABLONDT.md) | Etiket şablonu alanları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [StokGrupDurum](../tablolar/StokGrupDurum.md) | Stok grubu satış durumu rapor tablosu (son satış günü, satış miktarı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKART](../tablolar/STOKKART.md) | Stok (ürün/hizmet malzeme) kartı — ürünün kimliği, birimi, KDV'si, kategorisi, özel kodları ve trigger'larla tutulan toplam giriş/çıkış ve m | 35.699 | 124 | 2.044 | 232 | 107 | 934 | 1.277 | 2.651 | 7.269 | 1.272 | 7.562 |
| ✏️ | 🟦 | [STOKKARTETIKETDEGER](../tablolar/STOKKARTETIKETDEGER.md) | Stokların etiket şablonu alan değerleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKATEGORI](../tablolar/STOKKATEGORI.md) | Hiyerarşik stok kategori ağacı (web kategorisi / POS menü grubu); STOKKART.StokKategori_FID, StokKategori2_FID, StokKategori3_FID buraya bak | 209 | 10 | 15 | 22 | 9 | 1 | 1 | 20 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKOLI](../tablolar/STOKKOLI.md) | Stoğun koli/paket parçaları (ör. mobilyada SOL/SAĞ parça) ve ölçüleri — sevkiyatta koli barkodu için. | 0 | 0 | 564 | 0 | 0 | 0 | 0 | 0 | 471 | 0 | 0 |
| ✏️ | 🟦 | [STOKMALFAZLASI](../tablolar/STOKMALFAZLASI.md) | Mal fazlası kuralları (X alana Y bedava). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [STOKMFMIKTAR](../tablolar/STOKMFMIKTAR.md) | Stok bazında mal fazlası miktarları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 | – |
| ✏️ | 🟦 | [STOKMUHKOD](../tablolar/STOKMUHKOD.md) | Stoğa özel muhasebe hesap kodları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKNOT](../tablolar/STOKNOT.md) | Stoğa ait uzun notlar. | 39 | 0 | 4 | 0 | 0 | 0 | 7 | 0 | 8 | 0 | 0 |
| ✏️ | 🟦 | [STOKRES](../tablolar/STOKRES.md) | Eski stok resmi tablosu (binary). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKRESIM](../tablolar/STOKRESIM.md) | Ürün (ve kategori) resimleri — dosya adı ve klasör bilgisi; vitrin resmi, varyant (renk) resmi ve web yayın durumu. | 84.265 | 0 | 2 | 0 | 0 | 0 | 0 | 139 | 545 | 3 | 1.474 |
| ✏️ | 🟦 | [STOKURETICIKODU](../tablolar/STOKURETICIKODU.md) | Tedarikçiye göre üretici/tedarikçi ürün kodları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKUYARI](../tablolar/STOKUYARI.md) | Stok seçildiğinde gösterilecek uyarı mesajları. | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKIMURUN](../tablolar/TAKIMURUN.md) | Takım (set/paket) ürün bileşenleri — bir takım stoğunun hangi alt stoklardan, hangi miktarda ve birim fiyatla oluştuğu. | 0 | 0 | 3 | 0 | 0 | 0 | 4.287 | 0 | 2.539 | 191 | 0 |
| ✏️ | 🟦 | [YENIFIYAT](../tablolar/YENIFIYAT.md) | Toplu fiyat güncelleme ekranının çalışma tablosu (önceki/yeni alış, son satış, ortalama maliyet, yeni fiyat). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ALTSTOKSABLONTANIM](../tablolar/__ALTSTOKSABLONTANIM.md) | Varyant şablon türleri sözlüğü (5 sabit kayıt, tüm DB'lerde aynı). | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | – | 5 |
| ✏️ | 🟧 | [__BARKODFIYAT](../tablolar/__BARKODFIYAT.md) | Barkoda özel fiyatlar (barkod × fiyat grubu). | 42 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BARKODYAZDIR](../tablolar/__BARKODYAZDIR.md) | Barkod etiketi yazdırma kuyruğu (stok, barkod, tür, adet). | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) | Verim fiyat grubu ↔ web sitesi/pazar yeri fiyat alanı eşlemesi (VerimFiyat → ProFiyat, ör. 'AmazonFiyati'). | 15 | 0 | 0 | 0 | 0 | 0 | 5 | 5 | 0 | – | 0 |
| ✏️ | 🟧 | [__SABLONETIKETDEGER_WIZARDLOOKUPS](../tablolar/__SABLONETIKETDEGER_WIZARDLOOKUPS.md) | Etiket değerlerinin pazar yeri ürün sihirbazı seçenekleriyle eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKETIKETDT_WIZARDITEMS](../tablolar/__STOKETIKETDT_WIZARDITEMS.md) | Etiket alanlarının pazar yeri sihirbaz alanlarıyla eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKETIKETSABLON_WIZARDGROUPS](../tablolar/__STOKETIKETSABLON_WIZARDGROUPS.md) | Etiket şablonlarının pazar yeri sihirbaz gruplarıyla eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTETIKETDEGER_WIZARDVALUES](../tablolar/__STOKKARTETIKETDEGER_WIZARDVALUES.md) | Stok etiket değerlerinin pazar yeri sihirbaz değerleriyle eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTTAKIMALTERNATIF](../tablolar/__STOKKARTTAKIMALTERNATIF.md) | Takım ürün bileşenleri için alternatif stoklar. | 0 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLIDETAY](../tablolar/__STOKKOLIDETAY.md) | Koli içeriği (koli × stok × miktar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLI_ICERIK](../tablolar/__STOKKOLI_ICERIK.md) | Koli içerik listesi (stok kodu/adı, miktar, barkod). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLI_PAKETLEME](../tablolar/__STOKKOLI_PAKETLEME.md) | Üretimde koli paketleme takibi (paketlenen/paketlenecek/kalan). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.050 | – | 0 |

## View'lar (26)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md) | Perkon fiyat gör cihazı/terminali için barkod → ürün adı ve satış fiyatı listesi (sadece V21). |
| ✏️ | 🟦 | [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md) | Perkon fiyat gör listesinin ikinci sürümü (sadece V21). |
| ✏️ | 🟦 | [View_BARKOD](../viewler/View_BARKOD.md) | Barkod listesi — barkod + stok kodu/adı + barkod grubu adı. |
| ✏️ | 🟦 | [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md) | Varyant mevcutları ve fiyatlarıyla sade stok listesi (web/mobil için; V1, V2 ve sonrası). |
| ✏️ | 🟦 | [View_BasitFiyatliStokListesi](../viewler/View_BasitFiyatliStokListesi.md) | Fiyatlarıyla sade stok listesi (web/mobil için; V1, V2 ve sonrası). |
| ✏️ | 🟦 | [View_BIRIMCARPANLISTESI](../viewler/View_BIRIMCARPANLISTESI.md) | Her stoğun kullanabileceği birimler ve çarpanları (STOKKART × BIRIMTANIMDT). |
| ✏️ | 🟦 | [View_FIYAT](../viewler/View_FIYAT.md) | Fiyat listesi ekranı — FIYAT + stok, cari, fiyat grubu ve özel kod adları. |
| ✏️ | 🟦 | [View_FIYATBAG](../viewler/View_FIYATBAG.md) | Fiyat bağlantıları (anlaşmalar) listesi ve gerçekleşen toplamları. |
| ✏️ | 🟦 | [View_FiyatBagla](../viewler/View_FiyatBagla.md) | Fiyat bağlantısı satırları — stok, grup ve gerçekleşen toplamlarla. |
| ✏️ | 🟦 | [View_FiyatBaglantisi](../viewler/View_FiyatBaglantisi.md) | Fiyat bağlantısı satırları + başlık bilgileri. |
| ✏️ | 🟦 | [View_FiyatBagToplam](../viewler/View_FiyatBagToplam.md) | Fiyat bağlantısı satırı bazında gerçekleşen giren/çıkan miktar ve tutarlar. |
| ✏️ | 🟦 | [View_FiyatBagTopOzet](../viewler/View_FiyatBagTopOzet.md) | Fiyat bağlantısı bazında gerçekleşen alış/satış miktar ve tutar özeti (FATURADT'den). |
| ✏️ | 🟦 | [View_SonAlisFiyatlari](../viewler/View_SonAlisFiyatlari.md) | Her stoğun son alış fiyatı ve tarihi (FATURADT FT_Alis). |
| ✏️ | 🟦 | [View_StokBakim](../viewler/View_StokBakim.md) | Stok bakım ekranı — kart toplamları ile hareketlerden hesaplanan toplamları yan yana gösterir (tutarsızlık tespiti). |
| ✏️ | 🟦 | [View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md) | Stok birimleri (çarpan istisnaları BIRIMCARPAN dahil) — satış/fatura ekranında birim seçimi için. |
| ✏️ | 🟦 | [View_StokDevir](../viewler/View_StokDevir.md) | Depo × lokasyon × stok bazında giren/çıkan toplamları (dönem devri için). |
| ✏️ | 🟦 | [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) | Tüm stok hareketleri — fatura/irsaliye satırları (FATURADT) ile stok fişi satırları (STOKFISIDT) birleşik; cari, plasiyer, özel kod ve işlem |
| ✏️ | 🟦 | [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) | Stok hareketlerinin hafif sürümü (FATURADT ∪ STOKFISIDT; stok, depo, işlem kodu, giren/çıkan). |
| ✏️ | 🟦 | [View_STOKKART](../viewler/View_STOKKART.md) | Stok kartı listesi ekranı — STOKKART + kategori, grup, özel kod, marka adları, ana barkod ve fiyat. |
| ✏️ | 🟦 | [View_StokKategorisi](../viewler/View_StokKategorisi.md) | Her stoğun 5 seviyeye kadar kategori yolu ('Ana.Alt.AltAlt'). |
| ✏️ | 🟦 | [View_STOKLIST](../viewler/View_STOKLIST.md) | Sade stok listesi (kod, ad, barkod, mevcut, ortalama maliyet, rezerv, net miktar, grup adları). |
| ✏️ | 🟦 | [View_STOKOZELLIST](../viewler/View_STOKOZELLIST.md) | Stoğun tüm OZELLIST bağlantılarının (özel kod 1–5, marka, grup) adları. |
| ✏️ | 🟦 | [View_STOKOZET](../viewler/View_STOKOZET.md) | Depo bazında stok hareket özeti (FATURADT ∪ STOKFISIDT; stok, depo, giren, çıkan). |
| ✏️ | 🟦 | [View_StokToplamlari](../viewler/View_StokToplamlari.md) | Stok bazında toplam giren/çıkan (depo transferleri hariç). |
| ✏️ | 🟦 | [View_TedarikciStoklar](../viewler/View_TedarikciStoklar.md) | Tedarikçiden (XML/dış kaynak) gelen ürünler ve resim sayıları (GELENSTOK, GELENRESIM). |
| ✏️ | 🟦 | [View_TumHareketler](../viewler/View_TumHareketler.md) | Tüm cari hareketleri (CARIEXTR benzeri, fatura/kasa/banka/dekont/çek birleşik) — genel hareket raporu. |

## Stored Procedure'ler (27)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md) | Bir stoğun varyant mevcut matrisini rpr_ALTSTOKTOPLAMLARI'na yazar (V1, V8 ve sonrası). |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md) | Bir stoğun varyant mevcutlarını satır bazlı rpr_ALTSTOKTOPLAMLARI2'ye yazar. |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md) | Varyant mevcut matrisini bekleyen siparişler düşülerek hesaplar. |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md) | Varyant mevcutlarını bekleyen siparişler düşülerek satır bazlı hesaplar. |
| ✏️ | 🟦 | [SP$StokAlternatifleriniYenidenYaz](../prosedurler/SP$StokAlternatifleriniYenidenYaz.md) | rpr_STOKALTERNATIFLERI'ni ve miAlternatifiVar bitlerini ALTERNATIFSTOK'tan sıfırdan yeniden oluşturur. |
| ✏️ | 🟦 | [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md) | Stok kodu/adı değişince belge satırlarındaki kopyaları (fatura, sipariş, üretim, reçete, periyodik fatura) günceller. |
| ✏️ | 🟦 | [SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md) | Stoğun üretimi süren miktarını (STOKKART.UretimiSuren) hesaplar. |
| ✏️ | 🟧 | [__AltStokIslemleri](../prosedurler/__AltStokIslemleri.md) | Bir belge satırının varyant kırılımını TVP (__GeraAltStok) ile ALTSTOK'a yazar (GeraPOS). |
| ✏️ | 🟧 | [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md) | Bir stoğun varyant bazında mevcut, sipariş ve barkod bilgisini döndürür (GeraPOS). |
| ✏️ | 🟧 | [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md) | Okutulan barkodun bağlı olduğu varyant boyutlarının stoğun şablonuyla tutarlı olup olmadığını kontrol eder. |
| ✏️ | 🟧 | [__BarkodFiyatlariOlustur](../prosedurler/__BarkodFiyatlariOlustur.md) | Bir barkod için __FIYATGRUPLARI'ndaki her fiyat grubunda __BARKODFIYAT kaydı oluşturur. |
| ✏️ | 🟧 | [__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md) | Bir stok/fiyat grubu/birim için barkod bazında fiyat listesi üretir (etiket yazdırma). |
| ✏️ | 🟧 | [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md) | Barkod okutularak eklenen fatura satırı için ilgili varyantın ALTSTOK kaydını oluşturur. |
| ✏️ | 🟧 | [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md) | Stok kodu/adı değişince sipariş, takım ve reçete tablolarındaki kopyaları günceller (GeraPOS). |
| ✏️ | 🟧 | [__fiyatDonustur](../prosedurler/__fiyatDonustur.md) | Bir fiyatı stoğun dövizine ve istenen KDV durumuna (dahil/hariç) çevirir (KURTBL kuru ile). |
| ✏️ | 🟧 | [__maliyetAl](../prosedurler/__maliyetAl.md) | Bir stoğun maliyetini KDV durumuna ve kura göre döndürür (fatura/üretim maliyet hesabı). |
| ✏️ | 🟧 | [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md) | SECENEK'teki maliyet tipine (son alış, ortalama, fiyat listesi…) göre bir stoğun birim maliyetini hesaplar (döviz kuru dahil). |
| ✏️ | 🟧 | [__sonHareketAl](../prosedurler/__sonHareketAl.md) | Bir stoğun son hareketindeki birim maliyeti KDV dahil/hariç döndürür. |
| ✏️ | 🟧 | [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md) | Bir stoğun hangi kanallarda aktif olduğuna bakıp __AKTARIM'a gerekli insert/update işlerini açar (elle senkron tetikleme). |
| ✏️ | 🟧 | [__StokListesi](../prosedurler/__StokListesi.md) | GeraPOS stok listesi (dinamik SQL; mevcut, fiyat, KDV, kategori) — DurumKodu filtresiyle. |
| ✏️ | 🟧 | [__StokListesiFiltreli](../prosedurler/__StokListesiFiltreli.md) | GeraPOS stok listesi — stok adına göre filtreli (GeraPOSWeb StokListesiGetir kullanıyor). |
| ✏️ | 🟧 | [__StokListesiFiltreliId](../prosedurler/__StokListesiFiltreliId.md) | GeraPOS stok listesi — tek stok ID'si için. |
| ✏️ | 🟧 | [__StokSil](../prosedurler/__StokSil.md) | Stok kartı güvenli silme SP'si — stoğun üretim, reçete, fatura, sipariş, stok fişi, alt stok vb. 30'dan fazla tabloda kullanılıp kullanılmad |
| ✏️ | 🟧 | [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md) | Bir takım ürünün bileşenlerini cariye göre fiyatlarıyla döndürür (sipariş/satış ekranı). |
| ✏️ | 🟧 | [__TopluBarkodFiyatiListesi](../prosedurler/__TopluBarkodFiyatiListesi.md) | Seçilen fiyat grubu ve stok filtrelerine (grup, özel kod 1–4, marka) göre barkod-fiyat listesi. |
| ✏️ | 🟧 | [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md) | TVP (__TopluFiyatBilgileri) ile çok sayıda stoğun fiyatını FIYAT tablosunda ekler/günceller. |
| ✏️ | 🟧 | [__TopluFiyatStokListesi](../prosedurler/__TopluFiyatStokListesi.md) | Toplu fiyat güncelleme ekranı için filtreli stok listesi ve her fiyat grubundaki fiyatlar. |

## Trigger'lar (44)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md) | Alternatif ilişkisi silinince rpr_STOKALTERNATIFLERI'nden siler, başka alternatifi kalmayan stokların miAlternatifiVar bitini 0 yapar. |
| ✏️ | 🟦 | [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md) | Alternatif ilişkisi eklenince iki yönlü ve dolaylı (seviyeli) alternatifleri rpr_STOKALTERNATIFLERI'ne yazar, miAlternatifiVar=1 yapar. |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Delete](../triggerlar/TGR_ALTSTOK_After_Delete.md) | Varyant hareketi silinince bağlı sipariş/depo talep varyant satırlarının karşılanan miktarını geri alır. |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md) | Varyant hareketinde negatif (geçici) satır ID'lerini gerçek FATURADT/STOKFISIDT ID'lerine çevirir, belge bağlarını doldurur; depo transferin |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md) | Varyant miktarı değişince sipariş/depo talep karşılamalarını ve kendi GIREN/CIKAN miktarlarını yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_AltStok_InsteadOf_Delete](../triggerlar/TGR_AltStok_InsteadOf_Delete.md) | Varyant hareketi silinirken karşı (transfer) kaydını da siler. |
| ✏️ | 🟦 | [TGR_ALTSTOK_InsteadOf_Update](../triggerlar/TGR_ALTSTOK_InsteadOf_Update.md) | ALTSTOK UPDATE'lerini satır satır sabit kolon listesiyle uygular (V21, V1, V2, V3, V8). |
| ✏️ | 🟦 | [TGR_ASORTIDT_After_Insert](../triggerlar/TGR_ASORTIDT_After_Insert.md) | Asorti satırındaki negatif geçici Asorti_FID'yi gerçek ID'ye çevirir, şablon bağını doldurur. |
| ✏️ | 🟦 | [TGR_ASORTI_After_Delete](../triggerlar/TGR_ASORTI_After_Delete.md) | Asorti silinince satırlarını (ASORTIDT) siler. |
| ✏️ | 🟦 | [TGR_ASORTI_After_Insert](../triggerlar/TGR_ASORTI_After_Insert.md) | Asortinin geçici varyant şablonu bağını gerçek ID'ye çevirir. |
| ✏️ | 🟦 | [TGR_BIRIMCARPAN_After_Insert](../triggerlar/TGR_BIRIMCARPAN_After_Insert.md) | Stoğa özel birim çarpanı eklenince o stok/birimin FIYAT.AnaBirimCarpani'nı günceller. |
| ✏️ | 🟦 | [TGR_BIRIMCARPAN_After_Update](../triggerlar/TGR_BIRIMCARPAN_After_Update.md) | Stoğa özel birim çarpanı değişince FIYAT.AnaBirimCarpani'nı günceller. |
| ✏️ | 🟦 | [TGR_FiyatGrubu_After_Update](../triggerlar/TGR_FiyatGrubu_After_Update.md) | Fiyat grubunun SiraNo'su değişince FIYAT.FiyatGrubuSiraNo kopyasını günceller. |
| ✏️ | 🟦 | [TGR_Fiyat_After_Delete](../triggerlar/TGR_Fiyat_After_Delete.md) | Silinen fiyatı FIYAT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_FIYAT_After_Update](../triggerlar/TGR_FIYAT_After_Update.md) | Fiyat değişince takım ürün bileşen fiyatlarını (TAKIMURUN) günceller ve eski fiyatı FIYAT_UPT'e (fiyat geçmişi) yazar. |
| ✏️ | 🟦 | [TGR_FIYAT_InsteadOf_Delete](../triggerlar/TGR_FIYAT_InsteadOf_Delete.md) | Fiyatları satır satır siler ve rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_Ozellist_InsteadOf_Update](../triggerlar/TGR_Ozellist_InsteadOf_Update.md) | OZELLIST UPDATE'ini satır satır uygular ve Upt_Flg geçişini özel kuralla yönetir (sadece V2). |
| ✏️ | 🟦 | [TGR_SABLONETIKETDEGER_After_Delete](../triggerlar/TGR_SABLONETIKETDEGER_After_Delete.md) | Silinen etiket değerini rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKETIKETSABLONDT_After_Delete](../triggerlar/TGR_STOKETIKETSABLONDT_After_Delete.md) | Silinen etiket şablonu alanını rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKETIKETSABLON_After_Delete](../triggerlar/TGR_STOKETIKETSABLON_After_Delete.md) | Silinen etiket şablonunu rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKKARTETIKETDEGER_After_Delete](../triggerlar/TGR_STOKKARTETIKETDEGER_After_Delete.md) | Silinen stok etiket değerini rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKKART_After_Delete](../triggerlar/TGR_STOKKART_After_Delete.md) | Stok silinince rpr_DELETEDRECORDS'a yazar ve ALTERNATIFSTOK ilişkilerini siler. |
| ✏️ | 🟦 | [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md) | Stok silinmeden önce FIYAT, BARKOD, STOKBOYUT ve TAKIMURUN kayıtlarını siler (cursor, çok satırı destekler). |
| ✏️ | 🟦 | [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md) | Resim silinince STOKKART.ResimSayisi'nı yeniden sayar, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKRESIM_After_Update](../triggerlar/TGR_STOKRESIM_After_Update.md) | Bir resim vitrin resmi yapılınca aynı stoğun diğer resimlerinin VitrinResim bitini 0 yapar. |
| ✏️ | 🟦 | [TGR_STOKRESIM_InsteadOf_Insert](../triggerlar/TGR_STOKRESIM_InsteadOf_Insert.md) | Resim eklerken kaydı yazar ve STOKKART.ResimSayisi'nı yeniden sayar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_Delete](../triggerlar/TGR_TAKIMURUN_After_Delete.md) | Takım bileşeni silinince otomatik oluşturulmuş (AutoCreated) takım fiyatını siler, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md) | TGR_TAKIMURUN_After_InsertUpdate'in aynısı (Altıntabak ve V2'de ikisi birlikte var) — takım fiyatını üretir, TakimUrun=1 yapar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md) | Takım bileşeni eklenince/değişince takım stoğu için AutoCreated FIYAT satırını oluşturur/günceller ve STOKKART.TakimUrun=1 yapar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_InsteadOf_Update](../triggerlar/TGR_TAKIMURUN_InsteadOf_Update.md) | TAKIMURUN UPDATE'lerini satır satır sabit kolon listesiyle uygular. |
| ✏️ | 🟦 | [TRG_BARKOD_After_Insert_Update](../triggerlar/TRG_BARKOD_After_Insert_Update.md) | Barkod değerindeki TAB/CR/LF karakterlerini kırpar (okuyucudan gelen kirli veri temizliği). |
| ✏️ | 🟧 | [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md) | Web/B2B carisine özel fiyat silinince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md) | Web/B2B carisine özel fiyat eklenince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__FIYAT_Update](../triggerlar/__FIYAT_Update.md) | Fiyat değişince stoğun yayında olduğu her kanal (Ticimax, N11, Trendyol, HB, EPTT, …) için __AKTARIM'a fiyat güncelleme işi açar. |
| ✏️ | 🟧 | [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md) | Web/B2B carisine özel fiyat değişince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md) | Stok durumu (Aktif/Pasif) değişince üretim reçetesinin durumunu eşitler; Trendyol/HB kuruluysa takım bileşenlerinin Aktarim bitini çevirerek |
| ✏️ | 🟧 | [__KATEGORI_Insert](../triggerlar/__KATEGORI_Insert.md) | Yeni kategori için __AKTARIM'a (Oncelik 2) 'ticimax' ve 'woo' insert işi açar. |
| ✏️ | 🟧 | [__KATEGORI_Update](../triggerlar/__KATEGORI_Update.md) | Kategori değişince __AKTARIM'a 'ticimax' ve 'woo' update işi açar/yeniler. |
| ✏️ | 🟧 | [__MARKA_Delete](../triggerlar/__MARKA_Delete.md) | Marka (OZELLIST TURU='Stokkart_Markasi_FID') silinince bekleyen woo marka işlerini __AKTARIM'dan siler. |
| ✏️ | 🟧 | [__MARKA_Insert](../triggerlar/__MARKA_Insert.md) | Yeni marka için __AKTARIM'a (Oncelik 1) 'ticimax' ve 'woo' insert işi açar. |
| ✏️ | 🟧 | [__MARKA_Update](../triggerlar/__MARKA_Update.md) | Marka değişince __AKTARIM'a 'ticimax' ve 'woo' update işi açar/yeniler. |
| ✏️ | 🟧 | [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md) | Stok silinince __AKTARIM işlerini ve tüm pazar yeri eşleştirme kayıtlarını (__TY_STOK, __HB_STOK, __N11_STOK, __AMAZONSTOK, …) siler. |
| ✏️ | 🟧 | [__STOKKART_Insert](../triggerlar/__STOKKART_Insert.md) | Yeni stok WebteYayinla=1 ise __AKTARIM'a (Oncelik 9) 'ticimax' insert işi açar. |
| ✏️ | 🟧 | [__STOKKART_Update](../triggerlar/__STOKKART_Update.md) | Stok kartı her güncellendiğinde, ürünün aktif olduğu tüm web/pazar yeri kanalları için __AKTARIM kuyruğuna senkron işi açan (küme tabanlı) t |

## Fonksiyonlar (33)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md) | Bir stoğun varyant hareketleri (boyut adları ve belge bilgileriyle). |
| ✏️ | 🟦 | [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md) | Bir stoğun varyant mevcutlarını (isteğe göre depo ve bekleyen sipariş düşülerek) matris olarak döndürür. |
| ✏️ | 🟦 | [FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md) | Seçilen yıl için aylık alış miktar/tutar ve ödeme dağılımı (nakit, çek/senet, havale, POS) özeti. |
| ✏️ | 🟦 | [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md) | Seçilen yıl için aylık satış miktarı, tutar, maliyet, kâr ve tahsilat dağılımı. |
| ✏️ | 🟦 | [FN$BirimSeti](../fonksiyonlar/FN$BirimSeti.md) | Bir birim setinin birimlerini eski üç birim (A/B/C) biçiminde döndürür. |
| ✏️ | 🟦 | [FN$BirimSetiOzeti](../fonksiyonlar/FN$BirimSetiOzeti.md) | Tüm birim setlerinin 'Birim=çarpan;' biçiminde metin özeti. |
| ✏️ | 🟦 | [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md) | Bir stok için cari, birim ve fiyat grubuna göre geçerli fiyatı ve uygulanacak indirimleri kademeli öncelik kuralıyla çözen ana fiyat fonksiy |
| ✏️ | 🟦 | [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md) | Bir stok/cari/birim için bütün geçerli fiyatları (her fiyat grubundan) listeler. |
| ✏️ | 🟦 | [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md) | İki tarih arası (isteğe göre plasiyer) günlük satış, indirim, KDV, maliyet ve kâr özeti. |
| ✏️ | 🟦 | [FN$GurubunaGoreHareketGoren](../fonksiyonlar/FN$GurubunaGoreHareketGoren.md) | Tarih aralığında belirli stok grubunda ve depoda satışı olan stoklar ve satış miktarları. |
| ✏️ | 🟦 | [FN$KategoriAgaci](../fonksiyonlar/FN$KategoriAgaci.md) | Bir kategorinin kök'e kadar yolunu ('Ana.Alt…') döndürür. |
| ✏️ | 🟦 | [FN$OrtMaliyetAl](../fonksiyonlar/FN$OrtMaliyetAl.md) | Bir stoğun hareketlerden hesaplanan ortalama maliyeti (toplam maliyet / giren miktar). |
| ✏️ | 🟦 | [FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md) | Bir stoğun son alış birim maliyeti (FATURADT alış + STOKFISIDT giriş; son tarihteki ağırlıklı ortalama). |
| ✏️ | 🟦 | [FN$SonAlisMaliyetiTarihli](../fonksiyonlar/FN$SonAlisMaliyetiTarihli.md) | Belirli bir tarihe kadarki son alış maliyeti. |
| ✏️ | 🟦 | [FN$SonAlisSatisKdvsi](../fonksiyonlar/FN$SonAlisSatisKdvsi.md) | Bir stoğun son alış ya da son satış fiyatı ve KDV durumu/oranı (@Tip = 'Satis'/'Alis'). |
| ✏️ | 🟦 | [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md) | Bir stoğun son satış fiyatı ve tarihi (FT_Satis, FT_Ihracat, FT_SatisIK). |
| ✏️ | 🟦 | [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md) | Bir stoğun kullanabileceği birimler, çarpanlar ve e-Fatura birim kodları (BIRIMCARPAN istisnaları dahil). |
| ✏️ | 🟦 | [FN$StokGrubunaHareketOzeti](../fonksiyonlar/FN$StokGrubunaHareketOzeti.md) | Bir stok grubunun seçilen yıl için aylık alış/satış/iade miktar ve tutar özeti. |
| ✏️ | 🟦 | [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md) | Bir stoğun tüm hareketleri (fatura/irsaliye ve stok fişi satırları birleşik, cari ve plasiyerle). |
| ✏️ | 🟦 | [FN$StokHareketOzeti](../fonksiyonlar/FN$StokHareketOzeti.md) | Bir stoğun seçilen yıl için aylık alış/satış/iade özeti. |
| ✏️ | 🟦 | [FN$StokHH](../fonksiyonlar/FN$StokHH.md) | Bir depodaki tüm stokların mevcudu (View_STOKOZET'ten). |
| ✏️ | 🟦 | [FN$StokIDleriGetir](../fonksiyonlar/FN$StokIDleriGetir.md) | Tüm stok ID'lerini parçalı virgüllü metin olarak döndürür (eski toplu işlem yardımcısı). |
| ✏️ | 🟦 | [FN$StokKategorisi](../fonksiyonlar/FN$StokKategorisi.md) | Bir stoğun kategori yolu. |
| ✏️ | 🟦 | [FN$StoklarKategoriListesi](../fonksiyonlar/FN$StoklarKategoriListesi.md) | Tüm stokların kategori yolları. |
| ✏️ | 🟦 | [FN$StokMevcut](../fonksiyonlar/FN$StokMevcut.md) | Bir stoğun belirli depodaki mevcudu (FATURADT + STOKFISIDT giren − çıkan). |
| ✏️ | 🟦 | [FN$StokSonHareket](../fonksiyonlar/FN$StokSonHareket.md) | Bir stoğun alış/giriş hareketleri ve birim maliyetleri (son hareket bulmak için). |
| ✏️ | 🟦 | [FN$TakimUrunFiyatHesapla](../fonksiyonlar/FN$TakimUrunFiyatHesapla.md) | Takım ürünün bileşen fiyatları × miktarlarından toplam fiyatını hesaplar. |
| ✏️ | 🟦 | [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md) | Belirli bir rowversion'dan sonra değişen stokların varyant mevcutları ve barkodları (pazar yerine artımlı stok gönderimi için). |
| ✏️ | 🟦 | [FN$YeniFiyatGetir](../fonksiyonlar/FN$YeniFiyatGetir.md) | FN$FiyatGetir'in CTE tabanlı, daha hızlı yeni sürümü (stok/cari/birim/fiyat grubu için fiyat). |
| ✏️ | 🟦 | [StokHareketleri](../fonksiyonlar/StokHareketleri.md) | FN$StokHareketleri'nin eski/adı farklı kopyası (sadece Altıntabak). |
| ✏️ | 🟦 | [Stok_Fifo](../fonksiyonlar/Stok_Fifo.md) | Belirli tarih itibarıyla FIFO yöntemine göre stok kalanı ve maliyeti. |
| ✏️ | 🟧 | [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md) | Bir stoğun her depo için varyant (boyut1 × boyut2) mevcutlarını barkodlarıyla döndürür. |
| ✏️ | 🟧 | [__SonHareketEderiAl](../fonksiyonlar/__SonHareketEderiAl.md) | Bir stoğun son hareket birim değeri (birim çarpanına ve KDV durumuna göre). |
