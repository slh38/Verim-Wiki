# __Hayvan_BuyukBasStokFisiGirisYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Büyükbaş kesim giriş fişi başlığı (STOKFISI 'ST_UretimGiris', GC 1): IRSALIYENO = kulak no, FATURA_FID = müstahsil makbuzu, ACIKLAMA2 = rapor no. ACIKLAMA'ya cari ID'si yazılır (metin kolonuna sayı). GeraPOSWeb 'api/Hayvan/HayvanBuyukBasStokFisiGirisYaz' çağırır; tarih ve rapor no faturadan alınır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@IRSALIYENO` | varchar(50) |  |
| 2 | `@TARIH` | date |  |
| 3 | `@Depolar_FID` | int |  |
| 4 | `@FaturaFID` | int |  |
| 5 | `@RAPORNO` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, DONEM, DONEMNO, Depolar_FID, Fatura_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KdvDurumKodu, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CariKart_FID, LOKASYON`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:53 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b56c2c7e27)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_BuyukBasStokFisiGirisYaz]
    	@IRSALIYENO varchar(50),
    	@TARIH date,
    	@Depolar_FID int,
    	@FaturaFID int,
    	@RAPORNO varchar(50)
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare /*@fatura_fid int = (select Siparis_ID from SIPARIS with (nolock) where SIPARISNO = @siparisNo)
    	,*/ @bugununTarihi date = dateadd(day, 0, getdate()) --bugün
    	,@saat time = (select CONVERT(varchar(10), GETDATE(),108)),
    	@cariKart_FID int = (SELECT CariKart_FID FROM FATURADT WITH (NOLOCK) where LOKASYON= @IRSALIYENO)
    
    	INSERT INTO STOKFISI
    	(
    	IRSALIYENO,
    	TARIH,
    	DONEM,
    	ACIKLAMA,
    	PARABIRIMI,
    	ISLEMTIPI,
    	Depolar_FID,
    	ISLEMKODU,
    	DONEMNO,
    	KdvDurumKodu,
    	GC_Tipi,
    	SAAT,
    	FATURA_FID,
    	ACIKLAMA2
    	)
    	VALUES
    	(
    	@IRSALIYENO, 			--IRSALIYENO,
    	@TARIH,					--TARIH,
    	'',						--DONEM,
    	@cariKart_FID,			--ACIKLAMA,
    	'TL',					--PARABIRIMI,
    	'Üretim Giriş',			--ISLEMTIPI,
    	@Depolar_FID,			--Depolar_FID,
    	'ST_UretimGiris',		--ISLEMKODU,
    	'',						--DONEMNO,
    	'Kdv_Haric',			--KdvDurumKodu,
    	1, 						--GC_Tipi,
    	@saat, 					--SAAT,
    	@FaturaFID, 			--FATURA_FID,
    	@RAPORNO				--ACIKLAMA2
    	)
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_BuyukBasStokFisiGirisYaz.md`</small>
