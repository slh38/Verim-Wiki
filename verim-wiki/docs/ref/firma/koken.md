# Köken haritası: Verim çekirdek ve yerel geliştirme (`__`)

- 🟦 **Verim çekirdek**: Verim ERP'nin standart nesneleri (adı `__` ile başlamayanlar). Nispeten daha doğru çalışır.
- 🟧 **Yerel geliştirme**: Adı `__` ile başlayan tablo, trigger, SP, view ve fonksiyonlar; yerel yazılımcı tarafından eklenmiştir (restoran/POS, pazar yeri, mezbaha, üretim eklentileri…). Çekirdek nesneleri tetikledikleri için hataya daha açıktır.
- ⚠️ Yerel geliştirme bazı durumlarda **çekirdek tabloların boş/kullanılmayan kolonlarını kendi amacı için** kullanmıştır (ör. `FATURA.PerFatura_FID` = masa, `FATURA.Rota` = vardiya, `STOKKART.OZELKOD3` = buton rengi). Bu yüzden aynı kolon farklı sektörlerde farklı veri taşır: [Sektöre göre kolonlar](sektor-kolonlari.md).
- ⚠️ Adı çekirdek gibi görünen bazı nesneler de sonradan değiştirilmiş olabilir; müşteriye göre farklı tanımlar için [Sürüm farkları](surum-farklari.md).

## Sayılar

| Tür | 🟦 Çekirdek | 🟧 `__` |
|---|---:|---:|
| Tablolar | 296 | 213 |
| View'lar | 97 | 39 |
| Stored Procedure'ler | 65 | 129 |
| Trigger'lar | 154 | 74 |
| Fonksiyonlar | 86 | 20 |

## Çekirdek tablolara eklenmiş `__` trigger'lar

Bu trigger'lar Verim'in standart tablolarına sonradan eklenmiştir; tabloya yapılan **her** yazmada çekirdek trigger'lara ek olarak çalışırlar.

| Çekirdek tablo | `__` trigger | Olaylar |
|---|---|---|
| [FATURA](tablolar/FATURA.md) | [__FATURA_INSERT](triggerlar/__FATURA_INSERT.md) | INSERT |
| [FATURA](tablolar/FATURA.md) | [__FATURA_UPDATE](triggerlar/__FATURA_UPDATE.md) | UPDATE |
| [FATURA](tablolar/FATURA.md) | [__J_FATURA_DELETE](triggerlar/__J_FATURA_DELETE.md) | DELETE |
| [FATURADT](tablolar/FATURADT.md) | [__J_FATURADT_DELETE](triggerlar/__J_FATURADT_DELETE.md) | DELETE |
| [FIYAT](tablolar/FIYAT.md) | [__FIYAT_Delete_fiyatModuluicin](triggerlar/__FIYAT_Delete_fiyatModuluicin.md) | DELETE |
| [FIYAT](tablolar/FIYAT.md) | [__FIYAT_Insert_fiyatModuluicin](triggerlar/__FIYAT_Insert_fiyatModuluicin.md) | INSERT |
| [FIYAT](tablolar/FIYAT.md) | [__FIYAT_Update](triggerlar/__FIYAT_Update.md) | UPDATE |
| [FIYAT](tablolar/FIYAT.md) | [__FIYAT_Update_fiyatModuluicin](triggerlar/__FIYAT_Update_fiyatModuluicin.md) | UPDATE |
| [IRSALIYE](tablolar/IRSALIYE.md) | [__J_IRSALIYE_DELETE](triggerlar/__J_IRSALIYE_DELETE.md) | DELETE |
| [LOKASYON](tablolar/LOKASYON.md) | [__LOKASYONINSERT](triggerlar/__LOKASYONINSERT.md) | INSERT |
| [OZELLIST](tablolar/OZELLIST.md) | [__MARKA_Delete](triggerlar/__MARKA_Delete.md) | DELETE |
| [OZELLIST](tablolar/OZELLIST.md) | [__MARKA_Insert](triggerlar/__MARKA_Insert.md) | INSERT |
| [OZELLIST](tablolar/OZELLIST.md) | [__MARKA_Update](triggerlar/__MARKA_Update.md) | UPDATE |
| [SEVKIYATBARKOD](tablolar/SEVKIYATBARKOD.md) | [__SEVKIYATBARKOD_UPDATE](triggerlar/__SEVKIYATBARKOD_UPDATE.md) | UPDATE |
| [SIPARIS](tablolar/SIPARIS.md) | [__SIPARIS_Delete](triggerlar/__SIPARIS_Delete.md) | DELETE |
| [SIPARISDT](tablolar/SIPARISDT.md) | [__SIPARISDT_DEL](triggerlar/__SIPARISDT_DEL.md) | DELETE |
| [STOKFISI](tablolar/STOKFISI.md) | [__STOKFISI_DELETE](triggerlar/__STOKFISI_DELETE.md) | DELETE |
| [STOKFISIDT](tablolar/STOKFISIDT.md) | [__STOKFISIDT_DELETE](triggerlar/__STOKFISIDT_DELETE.md) | DELETE |
| [STOKFISIDT](tablolar/STOKFISIDT.md) | [__STOKFISIDT_INSERT](triggerlar/__STOKFISIDT_INSERT.md) | INSERT |
| [STOKFISIDT](tablolar/STOKFISIDT.md) | [__STOKFISIDT_UPDATE](triggerlar/__STOKFISIDT_UPDATE.md) | UPDATE |
| [STOKKART](tablolar/STOKKART.md) | [__J_STOK_UPDATE](triggerlar/__J_STOK_UPDATE.md) | UPDATE |
| [STOKKART](tablolar/STOKKART.md) | [__STOKKART_Delete](triggerlar/__STOKKART_Delete.md) | DELETE |
| [STOKKART](tablolar/STOKKART.md) | [__STOKKART_Insert](triggerlar/__STOKKART_Insert.md) | INSERT |
| [STOKKART](tablolar/STOKKART.md) | [__STOKKART_Update](triggerlar/__STOKKART_Update.md) | UPDATE |
| [STOKKATEGORI](tablolar/STOKKATEGORI.md) | [__KATEGORI_Insert](triggerlar/__KATEGORI_Insert.md) | INSERT |
| [STOKKATEGORI](tablolar/STOKKATEGORI.md) | [__KATEGORI_Update](triggerlar/__KATEGORI_Update.md) | UPDATE |

## Çekirdek tablolara yazan `__` SP / fonksiyonlar

| Çekirdek tablo | Yazan `__` nesneler |
|---|---|
| [ALTSTOK](tablolar/ALTSTOK.md) | [__AltStokIslemleri](prosedurler/__AltStokIslemleri.md), [__BarkodlaAltStokKaydi](prosedurler/__BarkodlaAltStokKaydi.md), [__FaturaDTDelete](prosedurler/__FaturaDTDelete.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md) |
| [BAKIMONARIM](tablolar/BAKIMONARIM.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md) |
| [BANKAISLEM](tablolar/BANKAISLEM.md) | [__BankaIslemAl](prosedurler/__BankaIslemAl.md), [__BankaIslemInsert](prosedurler/__BankaIslemInsert.md), [__FaturaIptal](prosedurler/__FaturaIptal.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__PaketServisKrediKapat](prosedurler/__PaketServisKrediKapat.md) |
| [BANKAKART](tablolar/BANKAKART.md) | [__GeraPOSHuginBankaEsitle](prosedurler/__GeraPOSHuginBankaEsitle.md) |
| [BARKOD](tablolar/BARKOD.md) | [__StokSil](prosedurler/__StokSil.md) |
| [BELGENOTU](tablolar/BELGENOTU.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md) |
| [CARIKART](tablolar/CARIKART.md) | [__CariSil](prosedurler/__CariSil.md) |
| [DEPOSAY](tablolar/DEPOSAY.md) | [__DepoSayimTekrarlanan](prosedurler/__DepoSayimTekrarlanan.md) |
| [DEPOSAYDT](tablolar/DEPOSAYDT.md) | [__DepoSayimTekrarlanan](prosedurler/__DepoSayimTekrarlanan.md) |
| [FATURA](tablolar/FATURA.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaDelete](prosedurler/__FaturaDelete.md), [__FaturaInsert](prosedurler/__FaturaInsert.md), [__FaturaIptal](prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__FaturaUpdate](prosedurler/__FaturaUpdate.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Onliste_HayvanFaturaYaz](prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md), [__PaketServisKrediKapat](prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](prosedurler/__PaketServisParcaliKapat.md), [__TabloSil](prosedurler/__TabloSil.md) |
| [FATURADT](tablolar/FATURADT.md) | [__AlisFaturasiGirisCikislariniYap](prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaDTDelete](prosedurler/__FaturaDTDelete.md), [__FaturaDTInsert](prosedurler/__FaturaDTInsert.md), [__FaturaDTIslemleri](prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__TabloSil](prosedurler/__TabloSil.md) |
| [FIYAT](tablolar/FIYAT.md) | [__TopluFiyatGuncelleme](prosedurler/__TopluFiyatGuncelleme.md) |
| [IRSALIYE](tablolar/IRSALIYE.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__IrsaliyeInsert](prosedurler/__IrsaliyeInsert.md), [__IrsaliyeUpdate](prosedurler/__IrsaliyeUpdate.md), [__TabloSil](prosedurler/__TabloSil.md) |
| [KASAISLEM](tablolar/KASAISLEM.md) | [__FaturaIptal](prosedurler/__FaturaIptal.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__KasadanBankaya](prosedurler/__KasadanBankaya.md), [__KasaIslemAl](prosedurler/__KasaIslemAl.md), [__KasaIslemInsert](prosedurler/__KasaIslemInsert.md), [__PaketServisNakitKapat](prosedurler/__PaketServisNakitKapat.md) |
| [KASAKART](tablolar/KASAKART.md) | [__KasaKartSil](prosedurler/__KasaKartSil.md) |
| [LOKASYON](tablolar/LOKASYON.md) | [__UretimGirisCikisYap](prosedurler/__UretimGirisCikisYap.md) |
| [LOKASYONDETAY](tablolar/LOKASYONDETAY.md) | [__UretimGirisCikisYap](prosedurler/__UretimGirisCikisYap.md) |
| [SEVKIYATBARKOD](tablolar/SEVKIYATBARKOD.md) | [__KarsilanmisSiparislerinSevkBarkodlari](prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md), [__SevkiyatBarkodGuncelle](prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodInsert](prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatBarkodSilGuncelle](prosedurler/__SevkiyatBarkodSilGuncelle.md), [__UrunToplamaOnayiVer](prosedurler/__UrunToplamaOnayiVer.md) |
| [SIPARIS](tablolar/SIPARIS.md) | [__Hayvan_Onliste_HayvanFaturaDetayYaz](prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisYaz](prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md), [__SiparisGuncelle](prosedurler/__SiparisGuncelle.md), [__SiparisInsert](prosedurler/__SiparisInsert.md), [__SiparisWebIslemleri](prosedurler/__SiparisWebIslemleri.md) |
| [SIPARISDT](tablolar/SIPARISDT.md) | [__DigerTablolardaStokKoduVeAdiDegistir](prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisDetayYaz](prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md), [__SevkiyatBarkodGuncelle](prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodSilGuncelle](prosedurler/__SevkiyatBarkodSilGuncelle.md), [__SevkiyatOnayiVer](prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisWebIslemleri](prosedurler/__SiparisWebIslemleri.md), [__UrunToplamaOnayiVer](prosedurler/__UrunToplamaOnayiVer.md) |
| [SIPARISSTOKDETAY](tablolar/SIPARISSTOKDETAY.md) | [__SiparisWebIslemleri](prosedurler/__SiparisWebIslemleri.md) |
| [SIPARISTAKIMDT](tablolar/SIPARISTAKIMDT.md) | [__DigerTablolardaStokKoduVeAdiDegistir](prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__SiparisWebIslemleri](prosedurler/__SiparisWebIslemleri.md) |
| [SPSEVKIYAT](tablolar/SPSEVKIYAT.md) | [__SevkiyatPlanlamaGuncelleme](prosedurler/__SevkiyatPlanlamaGuncelleme.md), [__UrunToplamaSevk](prosedurler/__UrunToplamaSevk.md) |
| [SPSEVKIYATDT](tablolar/SPSEVKIYATDT.md) | [__SPSevkiyatDtInsert](prosedurler/__SPSevkiyatDtInsert.md), [__UrunToplamaSevk](prosedurler/__UrunToplamaSevk.md) |
| [STOKFISI](tablolar/STOKFISI.md) | [__CikisStokFisiKaydet](prosedurler/__CikisStokFisiKaydet.md), [__FaturaDTDelete](prosedurler/__FaturaDTDelete.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__GeraPOSBagliUretimSil](prosedurler/__GeraPOSBagliUretimSil.md), [__GeraPOSUretimEmrindenGirisCikisYap](prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiKaydet](prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_BuyukBasStokFisiCikisYaz](prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md), [__Hayvan_BuyukBasStokFisiGirisYaz](prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md), [__Hayvan_StokFisiCikis](prosedurler/__Hayvan_StokFisiCikis.md), [__Hayvan_StokFisiGiris](prosedurler/__Hayvan_StokFisiGiris.md), [__HizliUretim](prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiKaydet](prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__StokFisiDTDelete](prosedurler/__StokFisiDTDelete.md), [__UretimGirisCikisYap](prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](prosedurler/__UretimIcinCikisDTInsert.md) |
| [STOKFISIDT](tablolar/STOKFISIDT.md) | [__AlisFaturasiGirisCikislariniYap](prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__CikisStokFisiDTKaydet](prosedurler/__CikisStokFisiDTKaydet.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__GeraPOSUretimEmrindenGirisCikisYap](prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiDTKaydet](prosedurler/__GirisStokFisiDTKaydet.md), [__HayvanCikisStokFisiDTKaydet](prosedurler/__HayvanCikisStokFisiDTKaydet.md), [__HayvanGirisStokFisiDTKaydet](prosedurler/__HayvanGirisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiDtGuncelle](prosedurler/__Hayvan_BuyukBasStokFisiDtGuncelle.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__HizliUretim](prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiDTKaydet](prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__StokFisiDTDelete](prosedurler/__StokFisiDTDelete.md), [__StokFisiDTInsertUpdate](prosedurler/__StokFisiDTInsertUpdate.md), [__TekliCikisStokFisiDTKaydet](prosedurler/__TekliCikisStokFisiDTKaydet.md), [__UretimGirisCikisYap](prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](prosedurler/__UretimIcinCikisDTInsert.md) |
| [STOKKART](tablolar/STOKKART.md) | [__FaturaDTIslemleri](prosedurler/__FaturaDTIslemleri.md), [__StokSil](prosedurler/__StokSil.md) |
| [TABLODEGKISI](tablolar/TABLODEGKISI.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md), [__BankaIslemAl](prosedurler/__BankaIslemAl.md), [__FaturaDTIslemleri](prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](prosedurler/__FaturaWebIslemleri.md), [__KasadanBankaya](prosedurler/__KasadanBankaya.md), [__KasaIslemAl](prosedurler/__KasaIslemAl.md), [__PaketServisKrediKapat](prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](prosedurler/__PaketServisParcaliKapat.md), [__SiparisWebIslemleri](prosedurler/__SiparisWebIslemleri.md) |
| [TAKIMURUN](tablolar/TAKIMURUN.md) | [__DigerTablolardaStokKoduVeAdiDegistir](prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md) |
| [TMP](tablolar/TMP.md) | [__BAKIMONARIMFATURALANDIR](prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaIslemleri](prosedurler/__FaturaIslemleri.md) |

## `__` nesnelerine dokunan çekirdek nesneler

Çekirdek kodun yerel geliştirmeye bağımlı olması beklenmez; buradakiler muhtemelen yerel yazılımcı tarafından değiştirilmiş çekirdek nesnelerdir.

- [SP$BakimStokKartToplamlariTek](prosedurler/SP$BakimStokKartToplamlariTek.md)
