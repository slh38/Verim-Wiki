# OZELLIST

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Genel amaçlı sözlük/lookup tablosu — stok grubu, marka, özel kodlar, cari grubu, belge özel kodları gibi bütün "seçmeli kod" değerleri TURU alanıyla ayrılarak burada tutulur.

## Açıklama

## TURU değerleri (gözlenen)

| TURU | Kullanan kolon |
|---|---|
| `StokKart_StokGrubu_FID` | STOKKART.StokGrubu_FID |
| `Stokkart_Markasi_FID` | STOKKART.Markasi_FID (pazar yerine marka olarak gider) |
| `StokKart_OzelKod1_FID` … `OzelKod5_FID` | STOKKART.OzelKod1–5_FID |
| `CariKart_CariGrubu_FID` | CARIKART.CariGrubu_FID |
| `CariKart_OzelKod1_FID` … `OzelKod4_FID` | CARIKART.OzelKod*_FID |
| `CariKart_IL` | Cari il listesi |
| `Siparis_OzelKod_FID`, `Siparis_OzelKod2/3_FID` | SIPARIS özel kodları |
| `Fatura_OzelKod_FID`, `Fatura_OzelKod2_FID` | FATURA.OzelKod_FID (e-ticarette pazar yeri) |
| `Irsaliye_OzelKod_FID`, `StokFisi_Ozelkod_FID` | İrsaliye / stok fişi özel kodu |
| `BankaKart_OzelKod_FID`, `KasaKart_OzelKod_FID` | Banka / kasa kartı |
| `IndMasHiz_Grubu_FID` | INDMASHIZ.Grubu_FID |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__MARKA_Insert` | TURU marka ise `__AKTARIM`'a (Oncelik 1) 'ticimax' ve 'woo' insert işi |
| UPDATE | `__MARKA_Update` | Marka için ticimax/woo update işi |
| DELETE | `__MARKA_Delete` | Bekleyen marka işlerini siler |
| UPDATE | `TGR_Ozellist_InsteadOf_Update` (sadece V2) | UPDATE'i TURU/OZELKOD/ACIKLAMA/TIPI/Upt_Flg ile sınırlar |

## API için

- Bir `_FID` kolonunun değer listesini almak: `SELECT OzelList_ID, OZELKOD FROM OZELLIST WHERE TURU = 'StokKart_StokGrubu_FID'`.
- Yeni değer eklerken TURU **tam olarak** ilgili kolon adıyla yazılmalı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `OzelList_ID` 🔑 identity | int |  | Birincil anahtar. Diğer tablolardaki OzelKod*_FID, StokGrubu_FID, Markasi_FID, CariGrubu_FID, Grubu_FID kolonları buraya bakar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `TURU` | varchar(40) | ✓ | Değerin hangi tablonun hangi kolonu için olduğu: '&lt;Tablo&gt;_&lt;Kolon&gt;' (ör. 'StokKart_StokGrubu_FID', 'Stokkart_Markasi_FID', 'CariKart_CariGrubu_FID', 'Fatura_OzelKod_FID'). Büyük/küçük harf tutarsız ama collation duyarsız olduğu için eşleşir. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `OZELKOD` | varchar(50) | ✓ | Görünen kod/değer (ör. marka adı, grup adı, 'TRD').<br>**eticaret:** Pazar yeri kodları (TRD, HB, N11…), markalar, stok grupları.<br>**restoran:** 'GERAPOS', 'Paket' gibi kanal/grup değerleri.<br>**siparis:** İl adları (TURU='CariKart_IL').<br>**mezbaha:** 'İMHA', 'KENDİSİ' gibi sınıflandırmalar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** |
| 4 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama. | 3.6 | **87.0** | 1.4 | **66.7** | · | 16.7 | 9.9 | 10.2 | **57.9** | 1.6 | 2.4 |
| 5 | `TIPI` | varchar(10) | ✓ | 'Ortak' = tüm firmalarda ortak değer (seyrek). | 1.0 | · | 0.9 | · | · | 8.3 | 12.7 | 3.8 | 1.2 | · | · |
| 6 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı; TGR_Ozellist_InsteadOf_Update özel geçiş kuralıyla yönetir. | **95.5** | **78.3** | **78.4** | 33.3 | **80.4** | **83.3** | **80.8** | **94.9** | **52.2** | **100.0** | **96.7** |
| 7 | `KOD` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 8 | `Url_Link` | varchar(150) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (110):**

- [ANIMSAT](../tablolar/ANIMSAT.md).`Grubu_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`OzelKod2_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`OzelKod3_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`OzelKod_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Kategori_Tutar_Icin_Marka_OzelList_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Marka_Tutar_Icin_OzelList_FID`
- [BANKAFISI](../tablolar/BANKAFISI.md).`OzelKod_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`OzelKod_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`OzelKod_FID`
- [BANKAKART](../tablolar/BANKAKART.md).`OzelKod_FID`
- [BARKOD](../tablolar/BARKOD.md).`Grubu_FID`
- [CARIGORUSME](../tablolar/CARIGORUSME.md).`OzelKod2_FID`
- [CARIGORUSME](../tablolar/CARIGORUSME.md).`OzelKod_FID`
- [CARIKART](../tablolar/CARIKART.md).`CariGrubu_FID`
- [CARIKART](../tablolar/CARIKART.md).`OZelKod4_FID`
- [CARIKART](../tablolar/CARIKART.md).`OzelKod1_FID`
- [CARIKART](../tablolar/CARIKART.md).`OzelKod2_FID`
- [CARIKART](../tablolar/CARIKART.md).`OzelKod3_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`OzelKod_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`OzelKod_FID`
- [CEKKART](../tablolar/CEKKART.md).`OzelKod_FID`
- [CEKKART_del](../tablolar/CEKKART_del.md).`OzelKod_FID`
- [CEKKART_upt](../tablolar/CEKKART_upt.md).`OzelKod_FID`
- [DEKONTFISI](../tablolar/DEKONTFISI.md).`OzelKod_FID`
- [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md).`OzelKod_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`OzelKod_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`OzelKod_FID`
- [FASON](../tablolar/FASON.md).`OzelKod_FID`
- [FATURA](../tablolar/FATURA.md).`OzelKod2_FID`
- [FATURA](../tablolar/FATURA.md).`OzelKod_FID`
- [FATURADT](../tablolar/FATURADT.md).`OzelKod2_FID`
- [FATURADT](../tablolar/FATURADT.md).`OzelKod3_FID`
- [FATURADT](../tablolar/FATURADT.md).`OzelKod_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`OzelKod2_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`OzelKod3_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`OzelKod_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`OzelKod_FID`
- [FIYAT](../tablolar/FIYAT.md).`CariGrubu_FID`
- [FIYAT](../tablolar/FIYAT.md).`StokGrubu_FID`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md).`StokGrubu_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`CariGrubu_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`StokGrubu_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`CariGrubu_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`StokGrubu_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Kategori_Tutar_Icin_Marka_OzelList_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Marka_Tutar_Icin_OzelList_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`Grubu_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`OzelKod2_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`OzelKod3_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`OzelKod4_FID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md).`OzelKod_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`OzelKod_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`OzelKod_FID`
- [KASAFISI](../tablolar/KASAFISI.md).`OzelKod_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`OzelKod_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`OzelKod_FID`
- [KASAKART](../tablolar/KASAKART.md).`OzelKod_FID`
- [MUHBAGLANTISI](../tablolar/MUHBAGLANTISI.md).`Markasi_FID`
- [MUHFISI](../tablolar/MUHFISI.md).`OzelKod_FID`
- [MUHFISI_DEL](../tablolar/MUHFISI_DEL.md).`OzelKod_FID`
- [MUHHAREKET](../tablolar/MUHHAREKET.md).`OzelKod_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`Grubu_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`OzelKod2_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`OzelKod_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`OzelKod_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`Ozelkod2_FID`
- [PLASORANI](../tablolar/PLASORANI.md).`OzelKod1_FID`
- [PLASORANI](../tablolar/PLASORANI.md).`StokGrubu_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`OzelKod_FID`
- [PROJE](../tablolar/PROJE.md).`Ozelkod2_FID`
- [PROJE](../tablolar/PROJE.md).`Ozelkod_FID`
- [PROMOSYON](../tablolar/PROMOSYON.md).`CariGrubu_FID`
- [PROMOSYON](../tablolar/PROMOSYON.md).`StokGrubu_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`OzelKod2_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`OzelKod3_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`OzelKod_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`OzelKod2_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`OzelKod3_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`OzelKod_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`OzelKod2_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`OzelKod3_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`OzelKod_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`OzelKod2_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`OzelKod3_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`OzelKod_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`OzelKod_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`OzelKod2_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`OzelKod3_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`OzelKod_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`OzelKod2_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`OzelKod3_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`OzelKod_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`OzelKod_FID`
- [STOKKART](../tablolar/STOKKART.md).`Markasi_FID`
- [STOKKART](../tablolar/STOKKART.md).`OzelKod1_FID`
- [STOKKART](../tablolar/STOKKART.md).`OzelKod2_FID`
- [STOKKART](../tablolar/STOKKART.md).`OzelKod3_FID`
- [STOKKART](../tablolar/STOKKART.md).`OzelKod4_FID`
- [STOKKART](../tablolar/STOKKART.md).`OzelKod5_FID`
- [STOKKART](../tablolar/STOKKART.md).`StokGrubu_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`OzelList_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`OzelKod_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`OzelKod_FID`
- [URETIM](../tablolar/URETIM.md).`OzelKod_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`OzelKod_FID`
- [URETIMRCT](../tablolar/URETIMRCT.md).`OzelKod_FID`
- [__ASAMADT](../tablolar/__ASAMADT.md).`StokGrubu_FID`
- [__FASON](../tablolar/__FASON.md).`OzelKod_FID`
- [__URETIM](../tablolar/__URETIM.md).`OzelKod_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md).`OzelKod_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Ozellist_InsteadOf_Update](../triggerlar/TGR_Ozellist_InsteadOf_Update.md) | UPDATE | ✓ |
| [__MARKA_Delete](../triggerlar/__MARKA_Delete.md) | DELETE |  |
| [__MARKA_Insert](../triggerlar/__MARKA_Insert.md) | INSERT |  |
| [__MARKA_Update](../triggerlar/__MARKA_Update.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (3):** [__MARKA_Delete](../triggerlar/__MARKA_Delete.md), [__MARKA_Insert](../triggerlar/__MARKA_Insert.md), [__MARKA_Update](../triggerlar/__MARKA_Update.md)
- **Tabloya yazan `__` SP/fonksiyonlar (0):** —

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_Ozellist_InsteadOf_Update](../triggerlar/TGR_Ozellist_InsteadOf_Update.md)

**Okuyanlar (46):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [FN$GurubunaGoreHareketGoren](../fonksiyonlar/FN$GurubunaGoreHareketGoren.md), [View_ANIMSAT](../viewler/View_ANIMSAT.md), [View_BABS](../viewler/View_BABS.md), [View_BANKAISLEM](../viewler/View_BANKAISLEM.md), [View_BANKAKART](../viewler/View_BANKAKART.md), [View_BARKOD](../viewler/View_BARKOD.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_CARIGORUSME](../viewler/View_CARIGORUSME.md), [View_CARIKART](../viewler/View_CARIKART.md), [View_CEKKART](../viewler/View_CEKKART.md), [View_DEKONTISL](../viewler/View_DEKONTISL.md), [View_FATURA](../viewler/View_FATURA.md), [View_FaturaDokum](../viewler/View_FaturaDokum.md), [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md), [View_FIYAT](../viewler/View_FIYAT.md), [View_FiyatBagla](../viewler/View_FiyatBagla.md), [View_INDMASHIZ](../viewler/View_INDMASHIZ.md), [View_IRSALIYE](../viewler/View_IRSALIYE.md), [View_KASAISLEM](../viewler/View_KASAISLEM.md), [View_MUHFISI](../viewler/View_MUHFISI.md), [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md), [View_PERFATURA](../viewler/View_PERFATURA.md), [View_POSTAHSIL](../viewler/View_POSTAHSIL.md), [View_SIPARIS](../viewler/View_SIPARIS.md), [View_STOKFISI](../viewler/View_STOKFISI.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_STOKKART](../viewler/View_STOKKART.md), [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md), [View_STOKLIST](../viewler/View_STOKLIST.md), [View_STOKOZELLIST](../viewler/View_STOKOZELLIST.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [View_URETIM](../viewler/View_URETIM.md), [View_URETIMPLAN](../viewler/View_URETIMPLAN.md), [View_URETIMRCT](../viewler/View_URETIMRCT.md), [__AKAKCE](../viewler/__AKAKCE.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__ProductMarks](../viewler/__ProductMarks.md), [__Products](../viewler/__Products.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_OZELLIST | CLUSTERED | ✓ | ✓ | OzelList_ID |  |
| primary key | NONCLUSTERED |  | ✓ | OzelList_ID |  |
| PK__OZELLIST__8A62CFB359C55456 | CLUSTERED | ✓ | ✓ | OzelList_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "OzelList_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1391 | min `1` · max `42372` |
    | Rest·Altın | 100.0% | 23 | min `1` · max `23` |
    | Sip·V1 | 100.0% | 430 | min `1` · max `2443` |
    | Rest·V2 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 92 | min `1` · max `2096` |
    | Topt·V8 | 100.0% | 12 | min `1` · max `12` |
    | eTic·Adım | 100.0% | 213 | min `6` · max `218` |
    | eTic·DBMob | 100.0% | 236 | min `1` · max `236` |
    | Ürt·Elitra | 100.0% | 492 | min `2` · max `1532` |
    | Ürt·Zelmira | 100.0% | 61 | min `1` · max `63` |
    | Ürt·Brango | 100.0% | 632 | min `1` · max `635` |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 25 | `Stokkart_Markasi_FID` (447); `Stokkart_StokGrubu_FID` (343); `StokKart_StokGrubu_FID` (297); `StokKart_OzelKod1_FID` (125); `Stokkart_OzelKod1_FID` (81); `Siparis_OzelKod_FID` (20); `CariKart_CariGrubu_FID` (19); `Stokkart_OzelKod3_FID` (13) |
    | Rest·Altın | 100.0% | 3 | `StokKart_StokGrubu_FID` (17); `CariKart_CariGrubu_FID` (5); `CariKart_OzelKod3_FID` (1) |
    | Sip·V1 | 100.0% | 17 | `StokKart_OzelKod1_FID` (131); `CariKart_CariGrubu_FID` (97); `CariKart_IL` (71); `StokKart_StokGrubu_FID` (30); `CariKart_OzelKod2_FID` (29); `CariKart_OzelKod1_FID` (24); `StokKart_Markasi_FID` (14); `IndMasHiz_Grubu_FID` (13) |
    | Rest·V2 | 100.0% | 2 | `CariKart_CariGrubu_FID` (2); `CariKart_OzelKod3_FID` (1) |
    | Mezb·V3 | 100.0% | 14 | `IndMasHiz_Grubu_FID` (21); `StokKart_OzelKod2_FID` (18); `StokKart_OzelKod1_FID` (18); `Stokkart_StokGrubu_FID` (7); `CariKart_OzelKod1_FID` (7); `CariKart_OzelKod2_FID` (5); `CariKart_CariGrubu_FID` (4); `CariKart_OzelKod3_FID` (4) |
    | Topt·V8 | 100.0% | 7 | `StokKart_StokGrubu_FID` (3); `StokKart_OzelKod1_FID` (3); `CariKart_CariGrubu_FID` (2); `Siparis_OzelKod_FID` (1); `Stokkart_StokGrubu_FID` (1); `Fatura_OzelKod_FID` (1); `StokFisi_Ozelkod_FID` (1) |
    | eTic·Adım | 100.0% | 17 | `Stokkart_StokGrubu_FID` (44); `StokKart_StokGrubu_FID` (41); `StokKart_OzelKod2_FID` (31); `StokKart_OzelKod1_FID` (30); `StokKart_OzelKod3_FID` (19); `CariKart_CariGrubu_FID` (13); `IndMasHiz_Grubu_FID` (10); `Siparis_OzelKod_FID` (9) |
    | eTic·DBMob | 100.0% | 11 | `StokKart_StokGrubu_FID` (110); `StokKart_Markasi_FID` (76); `CariKart_CariGrubu_FID` (18); `IndMasHiz_Grubu_FID` (10); `Stokkart_Markasi_FID` (8); `Stokkart_StokGrubu_FID` (5); `Siparis_OzelKod_FID` (4); `Irsaliye_OzelKod_FID` (2) |
    | Ürt·Elitra | 100.0% | 21 | `Uretrct_OzelKod_FID` (199); `CariKart_OzelKod1_FID` (109); `UretimAciklama` (46); `Stokkart_OzelKod1_FID` (35); `Stokkart_StokGrubu_FID` (30); `IndMasHiz_Grubu_FID` (25); `CariKart_CariGrubu_FID` (14); `BankaKart_OzelKod_FID` (8) |
    | Ürt·Zelmira | 100.0% | 6 | `Stokkart_StokGrubu_FID` (24); `Stokkart_OzelKod1_FID` (23); `IndMasHiz_Grubu_FID` (5); `Stokkart_OzelKod2_FID` (4); `CariKart_OzelKod1_FID` (4); `StokFisi_Ozelkod_FID` (1) |
    | Ürt·Brango | 100.0% | 13 | `StokKart_OzelKod1_FID` (454); `IndMasHiz_Grubu_FID` (84); `StokKart_StokGrubu_FID` (26); `Stokkart_StokGrubu_FID` (19); `UretimAciklama` (13); `StokKart_OzelKod2_FID` (10); `Fatura_OzelKod_FID` (9); `Uretrct_OzelKod_FID` (7) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1261 | `N11` (5); `HB` (5); `TRD` (4); `GG` (4); `Globber` (3); `AYDINLAR` (3); `Akakçe` (3); `Eslenza` (2) |
    | Rest·Altın | 100.0% | 21 | `GERAPOS` (3); `Paket` (1); `Adisyon` (1); `Aksu` (1); `Menüler` (1); `Kahvaltı` (1); `HELVA` (1); `Dürümler` (1) |
    | Sip·V1 | 100.0% | 347 | `ŞANLIURFA` (3); `KİLİS` (3); `KAYSERİ` (3); `İSKENDERUN` (3); `DİYARBAKIR` (3); `BİTLİS` (3); `ANKARA` (3); `ADANA` (3) |
    | Rest·V2 | 100.0% | 2 | `GERAPOS` (2); `SAFA` (1) |
    | Mezb·V3 | 100.0% | 82 | `İMHA` (3); `KENDİSİ` (3); `TAMİR GİDERLERİ` (2); `ÖZEN CİĞERCİ` (2); `YILDIZ CİĞER` (2); `KESİM_K` (2); `KESİM_B` (2); `Canli` (2) |
    | Topt·V8 | 100.0% | 9 | `Mondi` (2); `Boytaş` (2); `Merkez Çelik` (2); `GERAPOS` (1); `Satis` (1); `test` (1); `ceha` (1); `G` (1) |
    | eTic·Adım | 100.0% | 194 | `N11` (3); `EPTT` (3); `CAPPUCİNO` (2); `HB` (2); `ELEKTRİK` (2); `KOLİ BANDI` (2); `IDEFIX` (2); `TRD` (2) |
    | eTic·DBMob | 100.0% | 229 | `TRD` (3); `HB` (3); `N11` (2); `GENEL` (2); `DÖNÜŞTÜRÜCÜ` (2); `OMIX` (1); `Rampage` (1); `PZRM` (1) |
    | Ürt·Elitra | 99.8% | 427 | `2` (5); `1` (5); `0031` (4); `0040` (4); `120 LİK FONT YARMALI` (4); `0032` (3); `0085` (3); `0014` (3) |
    | Ürt·Zelmira | 100.0% | 59 | `RAF` (3); `VİZYON` (1); `VİYANA` (1); `MİRA` (1); `ANGEL` (1); `BONNE` (1); `MOMMO` (1); `50*80` (1) |
    | Ürt·Brango | 100.0% | 621 | `İÇ PERVAZ` (5); `DIŞ PERVAZ` (5); `ROLSER MAKİNA GİDERLERİ` (2); `EŞİK SACI` (2); `GELİR VERGİSİ - MUHTASAR (STOPAJ` (2); `ŞUA İNŞAAT ŞANTİYE GİDERLERİ` (1); `HALDIZ İNŞAAT ŞANTİYE GİDERLERİ` (1); `İHRACAT` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.6% | 37 | `N11` (3); `HB` (3); `GG` (3); `TRD` (2); `IDEFIX` (2); `PZRM` (2); `TCMX` (2); `CCSEP` (2) |
    | Rest·Altın | 87.0% | 18 | `GERAPOS` (3); `Paket` (1); `Adisyon` (1); `Menüler` (1); `Kahvaltı` (1); `HELVA` (1); `Dürümler` (1); `İçecekler` (1) |
    | Sip·V1 | 1.4% | 6 | `Adisyon` (1); `Satis` (1); `GERAPOS` (1); `NAKİT` (1); `KREDİ KARTI` (1); `EVRAK` (1) |
    | Rest·V2 | 66.7% | 1 | `GERAPOS` (2) |
    | Topt·V8 | 16.7% | 2 | `GERAPOS` (1); `Satis` (1) |
    | eTic·Adım | 9.9% | 14 | `N11` (3); `EPTT` (3); `HB` (2); `IDEFIX` (2); `TRD` (2); `R` (1); `GR` (1); `IHRACAT` (1) |
    | eTic·DBMob | 10.2% | 19 | `TRD` (3); `HB` (3); `N11` (2); `PZRM` (1); `PAZARAMA` (1); `TRENDYOL` (1); `HEPSİBURADA` (1); `IHRACAT` (1) |
    | Ürt·Elitra | 57.9% | 261 | `155 LİK FONT YARMALI` (5); `RESMİ` (4); `180 LİK FONT YARMALI STD` (4); `G.RESMİ` (3); `120 LİK FONT YARMALI` (3); `TERRA KÖŞE MALZEME KUTUSU` (2); `LİVA KOLLU 2 Lİ MALZEME KUTUSU` (2); `ÇEK` (2) |
    | Ürt·Zelmira | 1.6% | 1 | `50*80` (1) |
    | Ürt·Brango | 2.4% | 10 | `BOMBELİ PERVAZ ZAVİYE KESİM` (2); `TURBO PERVAZ` (2); `BOMBELİ PERVAZ` (2); `DÜZ PERVAZ BOMBE ÇATIM` (2); `DÜZ PERVAZ` (2); `TAM SAC 0.5MM` (1); `119` (1); `RAMPA SACI` (1) |

??? abstract "TIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `Ortak` (14) |
    | Sip·V1 | 0.9% | 1 | `Ortak` (4) |
    | Topt·V8 | 8.3% | 1 | `Ortak` (1) |
    | eTic·Adım | 12.7% | 1 | `Ortak` (27) |
    | eTic·DBMob | 3.8% | 1 | `Ortak` (9) |
    | Ürt·Elitra | 1.2% | 1 | `-` (6) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.5% | 2 | `2` (812); `1` (517) |
    | Rest·Altın | 78.3% | 1 | `1` (18) |
    | Sip·V1 | 78.4% | 1 | `1` (337) |
    | Rest·V2 | 33.3% | 1 | `1` (1) |
    | Mezb·V3 | 80.4% | 2 | `1` (72); `2` (2) |
    | Topt·V8 | 83.3% | 1 | `1` (10) |
    | eTic·Adım | 80.8% | 1 | `1` (172) |
    | eTic·DBMob | 94.9% | 2 | `1` (222); `2` (2) |
    | Ürt·Elitra | 52.2% | 2 | `1` (225); `2` (32) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (61) |
    | Ürt·Brango | 96.7% | 2 | `1` (602); `2` (9) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1.391 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 23 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 430 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 3 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 92 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 12 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 213 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 236 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 492 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | 61 | 2026-01-05 11:06:16 |
| Ürt·Brango | uretim | 632 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/OZELLIST.md`</small>
