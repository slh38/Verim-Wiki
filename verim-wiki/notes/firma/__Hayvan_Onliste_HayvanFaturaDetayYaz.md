---
ozet: "🟧 Mezbaha ön listesini müstahsil makbuzuna aktarır: siparişin 'SP_Bekliyor' satırlarını FATURADT'ye kopyalar (miktar 0; ağırlık kesimde yazılır), sonra siparişin bütün satırlarını ve başlığını siler. GeraPOSWeb 'api/Hayvan/HayvanOnlisteHayvanFaturaDetayYaz' çağırır. Transaction yok; hayvan sahibinin TC no'sunu IRSALIYENO'ya yazar."
durum: taslak
tanim_hash: 68f791f4de
sorular:
  - "Ön listede 'SP_Bekliyor' dışında durumda satır olabiliyor mu? Varsa aktarımda kopyalanmadan siliniyor."
kaynaklar:
  - "Tanım (tüm kaynaklarda aynı, hash 68f791f4de)"
  - "_ref GeraPOSWeb: HayvanController / HayvanTumIslemlerRepository.ProcedureHayvanOnListeHayvanFaturaDetayYaz"
---

## Parametreler

| Parametre | Anlam |
|---|---|
| `@fatura_id` | Az önce `__Hayvan_Onliste_HayvanFaturaYaz` ile açılan müstahsil makbuzu (`FATURA.Fatura_ID`) |
| `@siparisId` | Ön liste (`SIPARIS.Siparis_ID`, `ISLEMKODU = 'FT_Mustahsil'`) |

## Adımlar

1. `SIPARISDT`'nin `DURUMKODU = 'SP_Bekliyor'` satırlarını `FATURADT`'ye ekler:
   - `GIRENMIKTAR`, `MIKTARI`, `DVZBIRIMFIYAT` = 0. Ağırlık kesim tartımında (GeraPOSWeb `KarkasiFaturayaYazSirali`) yazılır.
   - `Depolar_FID`: stoğun aktif 'Orjinal' **parçalama reçetesinin** (`__URETIMRCT.OZELKOD = 'Parcalama'`) deposu.
   - `FATURANO` = siparişin `SIPARISNO`'su (parti no).
   - Hayvan bilgileri olduğu gibi taşınır: `LOKASYON` (kulak no), `EKALAN1` (hayvan sahibi), `EKACIKLAMA` (tür), `URETICIKODU` ('Analiz Takip'), `SATIR`.
   - `IRSALIYENO` ← `SIPARISDT.EKALAN2` = **hayvan sahibinin TC kimlik no**.
2. `SIPARISDT`'den siparişin **bütün** satırlarını, ardından `SIPARIS` başlığını siler.

## Sorunlar (düzeltme önerisi)

1. **Transaction yok:** Ekleme ile silme arasında hata olursa ön liste ya kalır ya kaybolur. Tekrar çalıştırılırsa satırlar iki kez faturaya yazılabilir.
2. **Kayıp satır:** Yalnız 'SP_Bekliyor' satırları kopyalanıyor, silme ise durum ayırt etmiyor.
3. **Depo alt sorgusu:** Stoğun birden çok aktif 'Orjinal' parçalama reçetesi varsa alt sorgu hata verir ve aktarım durur. Hiç yoksa depo NULL kalır.
4. **Fatura no uyumsuzluğu:** Başlığı yazan `__Hayvan_Onliste_HayvanFaturaYaz`'ın B sürümü (Altın, V3, adım) makbuz numarasını `FT_Mustahsil` serisinden alır. Satırlar ise sipariş numarasını taşır.
5. **Kişisel veri:** TC kimlik no'su irsaliye no kolonuna gidiyor. Raporlarda ve e-belgede irsaliye no olarak görünebilir.
