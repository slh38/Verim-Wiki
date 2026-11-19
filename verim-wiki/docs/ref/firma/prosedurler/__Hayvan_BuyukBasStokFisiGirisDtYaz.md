# __Hayvan_BuyukBasStokFisiGirisDtYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Büyükbaş kesimde parça girişlerini yazar: hayvanın stoğuna ait parçalama reçetesinin (__URETIMRCT 'Parcalama') her satırı için kesim giriş fişine (ST_UretimGiris) bir STOKFISIDT satırı ekler. Satırlar kulak numarasını (LOKASYON), reçete satırını (OzelKod3_FID) ve müstahsil satırını (FFFaturaDT_FID) taşır. GeraPOSWeb 'api/Hayvan/HayvanBuyukBasStokFisiDetayGirisYaz' çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kulakNumarasi` | varchar(50) |  |
| 2 | `@cikisMiktar` | decimal(18,6) |  |
| 3 | `@firmaId` | int |  |
| 4 | `@depoId` | int |  |

## Açıklama

## Parametreler

| Parametre | Anlam |
|---|---|
| `@kulakNumarasi` | Hayvanın kulak numarası |
| `@cikisMiktar` | Her parça satırına yazılan ilk miktar (adı "çıkış" ama `GIRENMIKTAR`'a yazılır) |
| `@firmaId` | Kullanılmıyor |
| `@depoId` | Kullanılmıyor; depo reçete satırından alınır |

## Adımlar

1. Bulunanlar:
   - **Fiş:** `IRSALIYENO LIKE @kulakNumarasi` ve 'Üretim Giriş' olan `STOKFISI`.
   - **Stok:** Müstahsil satırının (`FATURADT.LOKASYON = kulak no`, `FT_Mustahsil`) stoğu.
   - **Satır, fatura ve tarih:** Aynı müstahsil satırının ID'si, faturası ve fatura tarihi.
2. Stoğun ilk 'Parcalama' reçetesinin satırlarını (`__URETIMRCTDT`) cursor ile dolaşır. Her satır için bir `STOKFISIDT` ekler:
   - **Stok bilgisi:** Stok, ad, birim ve kod reçete satırından alınır. Depo da reçete satırının deposudur.
   - **Miktar:** `GIRENMIKTAR = MIKTARI = @cikisMiktar`.
   - **Kesim izi:** `LOKASYON` = kulak no, `ISLEMKODU = 'ST_UretimGiris'`.
   - **Bağlar:** `FATURA_FID` müstahsil makbuzuna, `FFFaturaDT_FID` müstahsil satırına bağlanır.
   - **Reçete izi:** `OZELKOD2` = reçete satırının `MIKTARTIPI`'si, `OzelKod3_FID` = reçete satırı ID.
3. Parça ağırlıkları sonradan `__Hayvan_BuyukBasStokFisiDtGuncelle` ile tek tek güncellenir.

## Sorunlar (düzeltme önerisi)

1. **Geçici şişen stok:** Bütün parçalara aynı miktar yazılıyor. Tartım güncellenene kadar her parça hayvanın tamamı kadar stok girişi gösterir.
2. **Tekil alt sorgular:** Aynı kulak numarası birden çok `FATURADT` ya da `STOKFISI` satırında geçiyorsa (yeniden kullanılmış numara, alış + müstahsil) alt sorgu hata verir. `LIKE` kulak numarasındaki `%`/`_`'i joker sayar.
3. **Reçete seçimi:** `TOP 1` sırasız ve 'Orjinal'/'Aktif' süzgeci yok (aktarım prosedürü süzüyor). Birden çok parçalama reçetesi olan stokta yanlış reçete seçilebilir.
4. **Transaction yok:** Cursor yarıda kesilirse eksik parçalı fiş kalır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMI, CARIADI, CARIKODU, DONEM, Depolar_FID, FFFaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, IR_SATIR, ISLEMKODU, ISLEMTARIHI, IS_IRSALIYEDEN, KARSILOKASYON, KODU, LOKASYON, MIKTARI, OZELKOD2, OzelKod3_FID, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZI, StokFisi_FID, StokKart_FID, TEVKIFAT, TURU`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, TARIH`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, ISLEMKODU, LOKASYON, StokKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `IRSALIYENO, ISLEMTIPI, StokFisi_ID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `OZELKOD, StokKart_FID, UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, BARKOD, BIRIMFIREMIKTARI, BIRIMFIYAT, BIRIMI, DVZBIRIMFIYAT, DVZBIRIMFIYAT1, Deger1, Deger1HS, Deger2, Deger2HS, Deger3, Deger3HS, Deger4, Deger4HS, Depolar_FID, DetaySatir, FireYansit, GOSTERIM, GRUP, GosterilecekAsama, HAMSTOKADI, HAMSTOKKODU, HESAPSABLONU, HarcananMiktar, IndMasHiz_FID, Inisiyatif, KDV, KDVTL, MIKTARI, MIKTARTIPI, MaliyetDurum, ORAN, OZELKOD, PARABIRIMI, REFBIRIMI, REFCARP, ReferansMiktar, SATIR` …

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:52 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a824b321d4)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_BuyukBasStokFisiGirisDtYaz]
    	@kulakNumarasi varchar(50),
    	@cikisMiktar decimal(18, 6),
    	@firmaId int,
    	@depoId int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare
    	 @bugununTarihi date = dateadd(day, 0, getdate()) --bugün
    	,@saat time = (select CONVERT(varchar(10), GETDATE(),108))
    	,@fisId int = (SELECT StokFisi_ID FROM STOKFISI WITH (NOLOCK) where IRSALIYENO like @kulakNumarasi and ISLEMTIPI='Üretim Giriş')
    	,@stokId int = (SELECT StokKart_FID FROM FATURADT WITH (NOLOCK) where LOKASYON= @kulakNumarasi and ISLEMKODU = 'FT_Mustahsil')
    
    	declare
    	-- @stokAdi varchar(100) = (select STOKADI from STOKKART with (nolock) where StokKart_ID = @stokId)
    	--,@stokBirimi varchar(100) = (select STOKADI from STOKKART with (nolock) where StokKart_ID = @stokId)
    	--,@stokKodu varchar(100) = (select STOKADI from STOKKART with (nolock) where StokKart_ID = @stokId)
    	@faturaDtId int = (select FaturaDT_ID from FATURADT with (nolock) where LOKASYON = @kulakNumarasi)
    	,@faturaId int = (select Fatura_FID from FATURADT with (nolock) where LOKASYON = @kulakNumarasi)
    
    	declare
    	 @faturadanTarih date = (select TARIH from FATURA with (nolock) where Fatura_ID = @faturaId)
    
    	 declare @uretimRctDtId_Var int
    
    	 declare
    	 @kartId varchar(50),
    	 @stogunAdi varchar(50),
    	 @stogunBirimi varchar(50),
    	 @stogunKodu varchar(50),
    	 @stogunOzelkod2si varchar(10),
    	 @stogunDeposu int
    
    select * into #tempTable from __URETIMRCTDT with (nolock) where UretimRct_FID = (select top 1 UretimRct_ID from __URETIMRCT with (nolock) where __URETIMRCT.StokKart_FID = @stokId and OZELKOD = 'Parcalama') order by UretimRctDT_ID
    
    declare cursorUretimRctDt cursor for
    
    select UretimRctDT_ID from #tempTable
    
    open cursorUretimRctDt
    FETCH next from cursorUretimRctDt into @uretimRctDtId_Var while @@FETCH_STATUS = 0
    begin
    
    
     set @kartId = (select StokKart_FID from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
      set @stogunAdi = (select HAMSTOKADI from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
       set @stogunBirimi = (select BIRIMI from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
        set @stogunKodu = (select HAMSTOKKODU from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
    	 set @stogunOzelkod2si = (select MIKTARTIPI from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
    	  set @stogunDeposu = (select Depolar_FID from #tempTable where UretimRctDT_ID = @uretimRctDtId_Var)
    
    	 	INSERT INTO STOKFISIDT
    	(
    	 StokFisi_FID
    	,StokKart_FID
    	,Depolar_FID
    	,ISLEMTARIHI
    	,DONEM
    	,TURU
    	,CARIKODU
    	,ACIKLAMA
    	,GIRENMIKTAR
    	,MIKTARI
    	,REFBIRIMI
    	,REFCARP
    	,BIRIMI
    	,PARABIRIMI
    	,KODU
    	,IR_SATIR
    	,TEVKIFAT
    	,LOKASYON
    	,KARSILOKASYON
    	,CARIADI
    	,STOKDOVIZI
    	,IS_IRSALIYEDEN
    	,ISLEMKODU
    	,GC_Tipi
    	,FATURA_FID
    	,FFFaturaDT_FID
    	,OZELKOD2
    	,OzelKod3_FID
    	)
    	VALUES
    	(
    	 @fisId			--StokFisi_FID
    	,@kartId			--StokKart_FID
    	,@stogunDeposu			--Depolar_FID
    	,@faturadanTarih		--ISLEMTARIHI
    	,''						--DONEM
    	,'Stok'					--TURU
    	,''						--CARIKODU
    	,@stogunAdi				--ACIKLAMA
    	,@cikisMiktar			--CIKANMIKTAR
    	,@cikisMiktar			--MIKTARI
    	,@stogunBirimi			--REFBIRIMI
    	,1						--REFCARP
    	,@stogunBirimi			--BIRIMI
    	,'TL'					--PARABIRIMI
    	,@stogunKodu				--KODU
    	,''						--IR_SATIR
    	,0						--TEVKIFAT
    	,@kulakNumarasi			--LOKASYON
    	,''						--KARSILOKASYON
    	,''						--CARIADI
    	,'TL'					--STOKDOVIZI
    	,1						--IS_IRSALIYEDEN
    	,'ST_UretimGiris'		--ISLEMKODU
    	,1						--GC_Tipi
    	,@faturaId			--FATURA_FID
    	,@faturaDtId		--FFFaturaDT_FID
    	,@stogunOzelkod2si			--@OZELKOD2
    	,@uretimRctDtId_Var
    	)
    
    FETCH next from cursorUretimRctDt into @uretimRctDtId_Var
    
    end
    
    drop table #tempTable
    close cursorUretimRctDt
    deallocate cursorUretimRctDt
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_BuyukBasStokFisiGirisDtYaz.md`</small>
