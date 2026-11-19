# __Hayvan_Onliste_HayvanFaturaDetayYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Mezbaha ön listesini müstahsil makbuzuna aktarır: siparişin 'SP_Bekliyor' satırlarını FATURADT'ye kopyalar (miktar 0; ağırlık kesimde yazılır), sonra siparişin bütün satırlarını ve başlığını siler. GeraPOSWeb 'api/Hayvan/HayvanOnlisteHayvanFaturaDetayYaz' çağırır. Transaction yok; hayvan sahibinin TC no'sunu IRSALIYENO'ya yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_id` | varchar(50) |  |
| 2 | `@siparisId` | varchar(50) |  |

## Açıklama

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

## Açık sorular

- Ön listede 'SP_Bekliyor' dışında durumda satır olabiliyor mu? Varsa aktarımda kopyalanmadan siliniyor.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CariKart_FID, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, EKACIKLAMA, EKALAN1, FATURANO, Fatura_FID, GC_Tipi, GIRENMIKTAR, IND, INDTL, IRSALIYENO, ISLEMKODU, ISLEMTARIHI, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, REFBIRIMI, REFCARP, SATIR, SATIRTUTARI, STOKDOVIZEDERI, STOKDOVIZI, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU, URETICIKODU`
- [SIPARIS](../tablolar/SIPARIS.md)
- [SIPARISDT](../tablolar/SIPARISDT.md)

## Okuduğu tablolar / view'lar

- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `Depolar_FID, DurumKodu, ISLEMKODU, OZELKOD, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 68f791f4de)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Onliste_HayvanFaturaDetayYaz]
    	@fatura_id varchar(50),
    	@siparisId varchar(50)
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	insert into FATURADT
    	 (
    	 Fatura_FID
    	 , StokKart_FID
    	 , CariKart_FID
    	 , Depolar_FID
    	 ,ISLEMTARIHI
    	 , TURU
    	 , CARIKODU
    	 , ACIKLAMA
    	 , GIRENMIKTAR
    	 , MIKTARI
    	 , REFBIRIMI
    	 , REFCARP
    	 , BIRIMI
    	 , BIRIMFIYAT
    	 , TOPLAM
    	 , IND
    	 , INDTL
    	 , KDV
    	 , KDVTL
    	 , FATURANO
    	 , DVZBIRIMFIYAT
    	 , STOKDOVIZEDERI
    	 , BIRIMMALIYET
    	 , TOPLAMMALIYET
    	 , KODU
    	 , DVZBIRIMMALIYETI
    	 , DVZTOPLAMMALIYET
    	 , SATIR
    	 , KDVSIZTOPLAM
    	 , LOKASYON
    	 , CARIADI
    	 , SATIRTUTARI
    	 , STOKDOVIZI
    	 , ISLEMKODU
    	 , GC_Tipi
    	 , EKALAN1
    	 , EKACIKLAMA
    	 , URETICIKODU
    	 , IRSALIYENO
    	 )
    	  select
    	   @fatura_id
    	  ,StokKart_FID
    	  , CariKart_FID
    	  , (SELECT Depolar_FID FROM __URETIMRCT with(nolock) where __URETIMRCT.OZELKOD = 'Parcalama' and __URETIMRCT.ISLEMKODU='Orjinal' and __URETIMRCT.DurumKodu = 'Aktif' and __URETIMRCT.StokKart_FID = SIPARISDT.StokKart_FID)
    	  , (select CONVERT(date, GetDate()))
    	  ,TURU
    	  , CARIKODU
    	  , ACIKLAMA
    	  , '0'
    	  , '0'
    	  , REFBIRIMI
    	  , REFCARP
    	  , BIRIMI
    	  , BIRIMFIYAT
    	  , TOPLAM
    	  , IND
    	  , INDTL
    	  , KDV
    	  , KDVTL
    	  , SIPARISNO
    	  , '0'
    	  , STOKDOVIZEDERI
    	  , BIRIMFIYAT
    	  , TOPLAM
    	  , KODU
    	  , '0'
    	  , TOPLAM
    	  , SATIR
    	  , KDVSIZTOPLAM
    	  , LOKASYON
    	  , CARIADI
    	  , SATIRTUTARI
    	  , STOKDOVIZI
    	  , ISLEMKODU
    	  , GC_Tipi
    	  , EKALAN1
    	  , EKACIKLAMA
    	  , URETICIKODU
    	  , EKALAN2
    
    			from SIPARISDT WITH (NOLOCK) where DURUMKODU ='SP_Bekliyor' and Siparis_FID= @siparisId
    
    			delete SIPARISDT where Siparis_FID = @siparisId
    			delete SIPARIS where Siparis_ID = @siparisId
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Onliste_HayvanFaturaDetayYaz.md`</small>
