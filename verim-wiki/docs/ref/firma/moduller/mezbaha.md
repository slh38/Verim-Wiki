# Modül: Mezbaha / Hayvan

!!! info "Modül özeti"
    Hayvan alımı, müstahsil makbuzu ve kesim/parçalama. Tamamen yerel geliştiricinin 🟧 `__Hayvan_*` prosedürleriyle yürüyor: ön liste (`SIPARIS`) → müstahsil makbuzu (`FATURA`/`FATURADT` `FT_Mustahsil`) → kesim tartımı → kesim fişleri (`STOKFISI` `ST_UretimCikis` canlı hayvan −, `ST_UretimGiris` parçalar +, parçalama reçetesi `__URETIMRCT 'Parcalama'`). Hayvanın kimliği **kulak numarasıdır**; bütün belgelerde `LOKASYON` (fişte `IRSALIYENO`) kolonunda taşınır ve prosedürler satırları bununla bulur. Çekirdek `MUSTAHSIL` kesinti tablosu kullanılmıyor (tutarlar 0). Elimizdeki tek mezbaha kaynağı V3 test verisi (14 fatura); gerçek müşteri yedeği bekleniyor.
    Ayrıntı: **[Mezbaha](../../../akislar/mezbaha.md)**.


## Tablolar (3)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [MUSTAHSIL](../tablolar/MUSTAHSIL.md) | Çekirdek: müstahsil makbuzu kesintileri (stopaj, SSDF, Bağ-Kur, borsa oranları ve tutarları, matrah); fatura başına bir satır. V3'te 2.230 s | 0 | 1 | 0 | 0 | 2.230 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUSTAHSILPM](../tablolar/MUSTAHSILPM.md) | Çekirdek: müstahsil makbuzu kişi kaydı (TC no, baba adı, doğum yeri/tarihi, cins, miktar, stopaj/borsa/Bağ-Kur kesintileri). Bütün kaynaklar | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__DARALAR](../tablolar/__DARALAR.md) | 🟧 Dara tanımları (ad, miktar, aktif, sıra). Bütün kaynaklarda boş; GeraPOSWeb kullanmıyor. Kesimde dara ağırlığı tartımdan (FATURADT.Miktar2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Stored Procedure'ler (17)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md) | 🟧 Kesim çıkış fişine 0 miktarlı canlı hayvan satırı ekler (KG, açıklama müstahsil satırından, KODU = stok kodu). Giriş eşinden farklı olarak |
| ✏️ | 🟧 | [__HayvanGirisStokFisiDTKaydet](../prosedurler/__HayvanGirisStokFisiDTKaydet.md) | 🟧 Kesim giriş fişine 0 miktarlı bir parça satırı ekler (KG, LOKASYON = kulak no, FATURA_FID/FFFaturaDT_FID = müstahsil satırı); ağırlık sonr |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md) | 🟧 Büyükbaş kesimde canlı hayvanın stoktan çıkışını yazar: çıkış fişine tek STOKFISIDT satırı (hayvanın stoğu, CIKANMIKTAR = @cikisMiktar, LO |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiCikisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md) | 🟧 Büyükbaş kesim çıkış fişi başlığı (STOKFISI 'ST_UretimCikis', GC 2); giriş başlığıyla aynı alanlar. GeraPOSWeb 'api/Hayvan/HayvanBuyukBasS |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiDtGuncelle](../prosedurler/__Hayvan_BuyukBasStokFisiDtGuncelle.md) | 🟧 Kesim fişinde bir parçanın tartımını günceller: GIRENMIKTAR, MIKTARI, Miktar2, Miktar3, URETICIKODU (cins), depo. @ozelkod2 &gt; 0 ise yal |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md) | 🟧 Büyükbaş kesimde parça girişlerini yazar: hayvanın stoğuna ait parçalama reçetesinin (__URETIMRCT 'Parcalama') her satırı için kesim giriş |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiGirisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md) | 🟧 Büyükbaş kesim giriş fişi başlığı (STOKFISI 'ST_UretimGiris', GC 1): IRSALIYENO = kulak no, FATURA_FID = müstahsil makbuzu, ACIKLAMA2 = ra |
| ✏️ | 🟧 | [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md) | 🟧 Kulak numarasına göre ağırlık günceller: FATURADT GIRENMIKTAR/MIKTARI = birim ağırlık, Miktar2 = kanca ağırlığı; çıkış fişi satırında CIKA |
| ✏️ | 🟧 | [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md) | 🟧 Kesimi bitirir: kulak numaralı FATURADT satırlarında OZELKOD3 = 'sıra-içsıra', EKALAN2 = 'Kesim Bitti', MIKTARI = GIRENMIKTAR = birim ağır |
| ✏️ | 🟧 | [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md) | 🟧 Küçükbaş tartımı: verilen giriş fişi satırıyla aynı kulak no + stoktaki giriş satırlarına kancasız ağırlık, birim kanca (Miktar2), kancalı |
| ✏️ | 🟧 | [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md) | 🟧 Küçükbaş hayvanın stok kartını değiştirir (ör. tür düzeltme): kulak numaralı bütün FATURADT satırlarında ve eski stoklu çıkış fişi satırın |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md) | 🟧 Mezbaha ön listesini müstahsil makbuzuna aktarır: siparişin 'SP_Bekliyor' satırlarını FATURADT'ye kopyalar (miktar 0; ağırlık kesimde yazı |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md) | 🟧 Ön listeden müstahsil makbuzu başlığı açar (FATURA, 'FT_Mustahsil', 'Müstahsil Makbuzu', bugünün tarihi). İki sürüm: A (V21, V1, V2, V8, d |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md) | 🟧 Ön listeye bir hayvan satırı ekler (SIPARISDT, 1 ADET / KG): LOKASYON = kulak no, TESLIMTARIHI = doğum tarihi, EKACIKLAMA = hayvan türü, E |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanSiparisYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md) | 🟧 Mezbaha ön listesinin başlığını açar: SIPARIS (ISLEMKODU 'FT_Mustahsil', ISLEMTIPI 'Müstahsil Makbuzu', DURUMKODU 'SP_Bekliyor'). OZELKOD  |
| ✏️ | 🟧 | [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md) | 🟧 Kesim çıkış fişi başlığı (eski/küçükbaş yolu): __Hayvan_StokFisiGiris'in 'ST_UretimCikis' (GC 2) karşılığı, Fason_FID yok. ID döndürür. Ge |
| ✏️ | 🟧 | [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md) | 🟧 Kesim giriş fişi başlığı (eski/küçükbaş yolu): bugünün tarihiyle STOKFISI 'ST_UretimGiris'; IRSALIYENO = kulak no, Fatura_FID = kulak numa |
