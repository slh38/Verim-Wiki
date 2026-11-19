# __Hayvan_Onliste_HayvanFaturaYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ön listeden müstahsil makbuzu başlığı açar (FATURA, 'FT_Mustahsil', 'Müstahsil Makbuzu', bugünün tarihi). İki sürüm: A (V21, V1, V2, V8, db mobilya, elitra, brango) FATURANO = sipariş no; B (Altın, V3, adım) SP$GetLastSeriNo ile 'FT_Mustahsil' serisinden yeni no. GeraPOSWeb 'api/Hayvan/HayvanOnlisteHayvanFaturaYaz' çağırır; yeni ID'yi döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisId` | varchar(50) |  |
| 2 | `@depoId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA2, BELGENO, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, FATURANO, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, OZELKOD, PARABIRIMI, SAAT, SevkAdres_FID, TARIH, TLALACAK, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar`

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA2, BELGENO, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, KDV, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, OZELKOD, SIPARISNO, SevkAdres_FID, Siparis_ID, TLALACAK, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | B | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | B | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | B | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Topt·V8, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ba807d8247)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Onliste_HayvanFaturaYaz]
    	@siparisId varchar(50),
    	@depoId int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	insert into FATURA
    	(
    	SevkAdres_FID,
    	CariKart_FID,
    	FATURANO,
    	ISLEMTIPI,
    	TARIH,
    	DONEM,
    	HESAPKODU,
    	HESAPADI,
    	TOPLAM,
    	INDIRIM,
    	MASRAF,
    	KDV,
    	TLALACAK,
    	TLBORC,
    	DOVIZALACAK,
    	DOVIZBORC,
    	NETALACAK,
    	NETBORC,
    	CARIDOVIZI,
    	Depolar_FID,
    	ISLEMKODU,
    	DONEMNO,
    	KdvDurumKodu,
    	ToplamMiktar,
    	ToplamReferansMiktar,
    	GC_Tipi,
    	SAAT,
    	PARABIRIMI,
    	OZELKOD,
    	BELGENO,
    	ACIKLAMA2
    	)
    	select
    	SevkAdres_FID,
    	CariKart_FID,
    	SIPARISNO
    	,'Müstahsil Makbuzu'
    	, (select CONVERT(date, GetDate()))
    	, DONEM
    	, HESAPKODU
    	, HESAPADI
    	, TOPLAM
    	, INDIRIM
    	, MASRAF
    	, KDV
    	, TLALACAK
    	, TLBORC
    	, DOVIZALACAK
    	, DOVIZBORC
    	, NETALACAK
    	, NETBORC
    	, CARIDOVIZI
    	, @depoId
    	, 'FT_Mustahsil'
    	, DONEMNO
    	, KdvDurumKodu
    	, ToplamMiktar
    	, ToplamReferansMiktar
    	, GC_Tipi
    	, (select convert(time(0),getDate()))
    	, 'TL'
    	, OZELKOD
    	, BELGENO
    	, ACIKLAMA2 from SIPARIS WITH (NOLOCK) where Siparis_ID= @siparisId
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    ````

??? note "Sürüm B — Rest·Altın, Mezb·V3, eTic·Adım  (hash 71dfec69b7)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Onliste_HayvanFaturaYaz]
    	@siparisId varchar(50),
    	@depoId int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish
    
    	DECLARE @sonSeriNo nvarchar(30)
    	EXECUTE [dbo].[SP$GetLastSeriNo] 'FATURA', 'FATURANO', null, 'FT_Mustahsil', @sonSeriNo OUTPUT
    
    	insert into FATURA
    	(
    	SevkAdres_FID,
    	CariKart_FID,
    	FATURANO,
    	ISLEMTIPI,
    	TARIH,
    	DONEM,
    	HESAPKODU,
    	HESAPADI,
    	TOPLAM,
    	INDIRIM,
    	MASRAF,
    	KDV,
    	TLALACAK,
    	TLBORC,
    	DOVIZALACAK,
    	DOVIZBORC,
    	NETALACAK,
    	NETBORC,
    	CARIDOVIZI,
    	Depolar_FID,
    	ISLEMKODU,
    	DONEMNO,
    	KdvDurumKodu,
    	ToplamMiktar,
    	ToplamReferansMiktar,
    	GC_Tipi,
    	SAAT,
    	PARABIRIMI,
    	OZELKOD,
    	BELGENO,
    	ACIKLAMA2
    	)
    	select
    	SevkAdres_FID,
    	CariKart_FID,
    	@sonSeriNo
    	,'Müstahsil Makbuzu'
    	, (select CONVERT(date, GetDate()))
    	, DONEM
    	, HESAPKODU
    	, HESAPADI
    	, TOPLAM
    	, INDIRIM
    	, MASRAF
    	, KDV
    	, TLALACAK
    	, TLBORC
    	, DOVIZALACAK
    	, DOVIZBORC
    	, NETALACAK
    	, NETBORC
    	, CARIDOVIZI
    	, @depoId
    	, 'FT_Mustahsil'
    	, DONEMNO
    	, KdvDurumKodu
    	, ToplamMiktar
    	, ToplamReferansMiktar
    	, GC_Tipi
    	, (select convert(time(0),getDate()))
    	, 'TL'
    	, OZELKOD
    	, BELGENO
    	, ACIKLAMA2 from SIPARIS WITH (NOLOCK) where Siparis_ID= @siparisId
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Onliste_HayvanFaturaYaz.md`</small>
