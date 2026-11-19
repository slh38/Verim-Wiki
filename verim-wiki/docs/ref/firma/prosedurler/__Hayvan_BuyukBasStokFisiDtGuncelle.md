# __Hayvan_BuyukBasStokFisiDtGuncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kesim fişinde bir parçanın tartımını günceller: GIRENMIKTAR, MIKTARI, Miktar2, Miktar3, URETICIKODU (cins), depo. @ozelkod2 > 0 ise yalnız o yarım karkas satırı (OZELKOD2 = 1/2), değilse fiş + stoktaki bütün satırlar. UPDATE WITH (READPAST): kilitli satır sessizce atlanır. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@girenMiktar` | decimal(18,6) |  |
| 2 | `@miktari` | decimal(18,6) |  |
| 3 | `@miktar2` | decimal(18,6) |  |
| 4 | `@miktar3` | decimal(18,6) |  |
| 5 | `@stokfisi_Fid` | varchar(50) |  |
| 6 | `@stokkart_Fid` | varchar(50) |  |
| 7 | `@ozelkod2` | int |  |
| 8 | `@cins` | varchar(50) |  |
| 9 | `@depoId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `Depolar_FID, GIRENMIKTAR, MIKTARI, Miktar2, Miktar3, URETICIKODU`

## Okuduğu tablolar / view'lar

—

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e9ba101531)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_BuyukBasStokFisiDtGuncelle]
    	@girenMiktar decimal(18,6),
    	@miktari decimal(18,6),
    	@miktar2 decimal(18,6),
    	@miktar3 decimal(18,6),
    	@stokfisi_Fid varchar(50),
    	@stokkart_Fid varchar(50),
    	@ozelkod2 int,
    	@cins varchar(50),
    	@depoId int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	if(@ozelkod2 > 0) --gönderilen bilgiler karkas parçasına ait ise ozelkod2 bölümünde 1 veya 2 olur yoksa null olur (null yerine de 0 gönderiliyor) )
    	begin
    	update STOKFISIDT with (readpast) set GIRENMIKTAR = @girenMiktar, MIKTARI = @miktari, Miktar2 = @miktar2, Miktar3 = @miktar3, URETICIKODU = @cins, Depolar_FID = @depoId where StokFisi_FID = @stokfisi_Fid and StokKart_FID = @stokkart_Fid and OZELKOD2 = @ozelkod2
    	end
    	else
    	begin
    	update STOKFISIDT with (readpast) set GIRENMIKTAR = @girenMiktar, MIKTARI = @miktari, Miktar2 = @miktar2, Miktar3 = @miktar3, URETICIKODU = @cins, Depolar_FID = @depoId where StokFisi_FID = @stokfisi_Fid and StokKart_FID = @stokkart_Fid
    	end
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_BuyukBasStokFisiDtGuncelle.md`</small>
