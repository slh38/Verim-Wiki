---
ozet: Stok fişi satırları — giren/çıkan miktar, maliyet, depo/lokasyon; eklenince STOKKART giren/çıkan ve maliyetini artımlı günceller, depo transferinde karşı depoya ayna satır yazar.
durum: taslak
kolonlar:
  StokFisiDT_ID:
    genel: Birincil anahtar.
  StokFisi_FID:
    genel: Başlık → STOKFISI.
  StokFisiDT_FID:
    genel: "Depo transferinde ayna satırın asıl satırı (asıl satırda NULL/0)."
  StokKart_FID:
    genel: Stok.
  ISLEMKODU:
    genel: "Fiş türü (başlıktan kopya). V8'de kod yerine metin ('Sair Çıkış') yazılmış satırlar var."
  GIRENMIKTAR:
    genel: Giriş miktarı (ana birim).
  CIKANMIKTAR:
    genel: Çıkış miktarı (ana birim).
  MIKTARI:
    genel: Satır biriminde miktar.
  REFCARP:
    genel: Birim çarpanı.
  Depolar_FID:
    genel: Depo.
  Depolar_FID2:
    genel: Transferde karşı depo.
  LOKASYON:
    genel: Depo lokasyonu.
    sektor:
      mezbaha: "Dolu (%94). 'OBBKK…' = hayvanın kulak (küpe) numarası (proje sahibi). 'PB-091126-1-2' biçimi bilinmiyor (muhtemelen parça/parti kodu). Kesim fişlerinin bütün satırları hayvanın kulak numarasını taşır; mezbaha prosedürleri ve GeraPOSWeb satırları LOKASYON ile bulur."
  TURU:
    genel: "'Stok' / 'Masraf'."
  ACIKLAMA:
    genel: Stok adı (kopya).
    sektor:
      mezbaha: "Karkas/parça adı ('DANA', 'DERİ BÜYÜKBAŞ', 'CİGER BÜYÜKBAŞ')."
      toptan: "'BEYANNAME'."
  KODU:
    genel: Stok kodu (kopya).
  BIRIMI:
    genel: Birim (mezbahada Kg).
  DVZBIRIMMALIYETI:
    genel: Birim maliyet — giriş fişlerinde STOKKART.ALISFIYATI'nı günceller.
  DVZTOPLAMMALIYET:
    genel: Toplam maliyet → STOKKART.DovizToplamMaliyet.
  IS_IRSALIYEDEN:
    genel: İrsaliye/faturadan üretilmiş satır.
  Fatura_FID:
    genel: Bağlı fatura (mezbahada %66).
  FaturaDT_FID:
    genel: Bağlı fatura satırı (negatifse geçici; trigger çözer).
  SiparisDT_FID:
    genel: 🟧 Bağlı sipariş satırı (üretim/takım fişleri).
  SiparisTakimDT_FID:
    genel: 🟧 Takım bileşeni.
  UretimDT_FID:
    genel: Üretim reçete satırı → URETIMDT.HarcananMiktar artar.
  DepoTalepDT_FID:
    genel: Depo talep satırı → DEPOTALEPDT.Gerceklesen yeniden hesaplanır.
  IndMasHiz_FID:
    genel: İndirim/masraf/hizmet kartı → INDMASHIZ borç/alacak.
  OZELKOD2:
    genel: Özel kod 2.
    sektor:
      mezbaha: "Kesim giriş satırında reçete satırının MIKTARTIPI'si (__Hayvan_BuyukBasStokFisiGirisDtYaz). Kod yorumuna göre karkas parçasında '1' veya '2', diğer parçalarda boş (muhtemelen sağ/sol yarım karkas). V3'te '1' (%13). GeraPOSWeb imha ederken parçayı 'AD-OZELKOD2' biçiminde arar."
  OzelKod3_FID:
    genel: Özel kod 3 → OZELLIST.
    sektor:
      mezbaha: "OZELLIST'e değil **__URETIMRCTDT.UretimRctDT_ID**'ye bakar: kesim giriş satırının geldiği parçalama reçetesi satırı (__Hayvan_BuyukBasStokFisiGirisDtYaz). V3 %53 dolu."
  FFFaturaDT_FID:
    genel: Bağlı fatura satırı (mezbaha prosedürlerinin kullandığı ikinci bağ).
    sektor:
      mezbaha: "Hayvanın müstahsil makbuzu satırı (FATURADT, kulak numarasıyla bulunur). V3 %66."
  Miktar2:
    genel: İkinci miktar.
    sektor:
      mezbaha: "Kesim giriş satırında birim kanca ağırlığı (__Hayvan_Kucukbas_DetaylariGuncelle)."
  Miktar3:
    genel: Üçüncü miktar.
    sektor:
      mezbaha: "Kancalı ağırlık (V3: 22, 33, 44)."
  URETICIKODU:
    genel: Üretici kodu.
    sektor:
      mezbaha: "Parçanın cinsi (__Hayvan_BuyukBasStokFisiDtGuncelle @cins)."
sorular:
  - "[veri karşılaştırması] Mezbahada LOKASYON'daki 'PB-…' biçimi neyi tutuyor? OZELKOD2 '1'/'2' sağ/sol yarım karkas mı? ('OBBKK…' = kulak numarası, çözüldü; OZELKOD2 kaynağı: reçete MIKTARTIPI)"
kaynaklar:
  - "proje sahibi: 'OBBKK…' kulak numarası olarak kullanılıyor"
  - TGR_STOKFISIDT_After_Insert/Update/Delete, TGR_STOKFISIDT_InsteadOf_Delete
  - __STOKFISIDT_INSERT/UPDATE/DELETE, StokFisiDTAfterDelete/Update
  - SP$StokFisiStokToplamlari, SP$DepoTransferiSatirlari
  - "__Hayvan_* prosedürleri ve GeraPOSWeb HayvanTumIslemlerRepository (mezbaha kolonları)"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_STOKFISIDT_After_Insert` 🟦 | Depo transferinde karşı depoya ayna satır (`StokFisiDT_FID` = asıl). Transfer dışı: STOKKART GIREN/CIKAN/AlisMiktari/DovizToplamMaliyet artımlı, ALISFIYATI son giriş maliyeti; DEPOTALEPDT.Gerceklesen; URETIMDT.HarcananMiktar (+`SP$UretimHarcananRezerve`); INDMASHIZ borç/alacak; negatif FaturaDT_FID çözümü |
| UPDATE / DELETE | `TGR_STOKFISIDT_After_Update/Delete` 🟦 | Aynı toplamların farkı |
| UPDATE / DELETE | `StokFisiDTAfterUpdate/Delete` 🟦 | `DEGISENSATIR` kuyruğuna yazar (toplam yeniden hesap için) |
| DELETE | `TGR_STOKFISIDT_InsteadOf_Delete` 🟦 | ALTSTOK, SERIHRKT, LOTHAREKET kayıtlarını siler, sonra satırı (imleçle, çok satır güvenli) |
| INSERT/UPDATE/DELETE | `__STOKFISIDT_INSERT/UPDATE/DELETE` 🟧 | Fiş irsaliyeye bağlı değilse: üretim giriş fişinde `__SIPARISURETIM.Karsilanan` ve `__REZERVSTOK` üretim sevk miktarları, `__URETIM.GERCEKLESENURT`, `__URETIMASAMA`; STOKFISI.TARIH'i ezer |

## Bilinen sorunlar

1. **Eski sürüm (V1, hash 5845aa238a) `SP$StokFisiStokToplamlari`:** FATURADT ve STOKFISIDT hareketlerini `UNION` ile birleştirip satır kimliğini almıyor → aynı gün, aynı stok, miktar ve fiyatlı hareketler **tek sayılır**, GIREN/CIKAN eksik çıkar. Ölçek fikri için: V21'de bu SP yok, ama V21 FATURADT'sinde böyle çakışan 9.549 grup / 28.526 fazla satır var — sorun gerçek veride sık görülür. **V8'deki yeni sürüm (c184a1f5c9) kimlik kolonu ekleyerek düzeltmiş** ve depo transferinde `SP$DepoTransferiSatirlari`'nı çağırıyor. Sürüm farkı: müşteriler aynı Verim sürümünde değil.
2. `TGR_STOKFISIDT_After_Insert` `AlisMiktari = GIREN + giren` yazıyor; toplu hesap (`SP$…StokToplamlari`) satış iadesini hariç tutuyor → artımlı ve toplu hesap farklı sonuç verir.
3. Tetikleyiciler tek satır varsayar (`SELECT @x = … FROM inserted`); satırları tek tek yazın.
