# __UretimDetayliOperatorBazli

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Operatöre göre aşama hareketleri.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenOperator_FID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_FID` | int | ✓ |  |
| 2 | `Operator_FID` | int | ✓ |  |
| 3 | `AsamaId` | int | ✓ |  |
| 4 | `Sira` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md) — kolonlar: `Durumu, Operator_FID, Sira, UretimAsamaAdi_FID, Uretim_FID, UrtAsamaHareketi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:42 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2c16e01655)"

    ````sql
    CREATE FUNCTION [dbo].[__UretimDetayliOperatorBazli]
    (
    	@gelenOperator_FID int
    )
    RETURNS @UretimDetaylari TABLE
    (
    	[Uretim_FID] int NULL,
    	[Operator_FID] [int] NULL,
    	[AsamaId] int NULL,
    	[Sira] [int] NULL
    	)
    AS
    BEGIN
    	declare @sonCalisilanEmirId int, @sonCalisilanAsama int, @sonSira int
    	declare @sonCalisilanEmirHareketId int, @SonDurdurulanEmirHareketId int
    	select top 1 @sonCalisilanEmirId = Uretim_FID, @sonCalisilanEmirHareketId = UrtAsamaHareketi_ID, @sonCalisilanAsama=UretimAsamaAdi_FID, @sonSira=Sira from __URTASAMAHAREKETI where Operator_FID=@gelenOperator_FID and Durumu=1 order by UrtAsamaHareketi_ID desc
    	select top 1 @SonDurdurulanEmirHareketId = UrtAsamaHareketi_ID from __URTASAMAHAREKETI where Operator_FID=@gelenOperator_FID and Uretim_FID=@sonCalisilanEmirId and UrtAsamaHareketi_ID>@sonCalisilanEmirHareketId and Durumu=2 order by UrtAsamaHareketi_ID desc
    
    	if(@sonCalisilanEmirHareketId>@SonDurdurulanEmirHareketId)
    	BEGIN
    		insert into @UretimDetaylari(Uretim_FID, Operator_FID, AsamaId, Sira)values(@sonCalisilanEmirId, @gelenOperator_FID, @sonCalisilanAsama, @sonSira)
    	END
    	else if(@SonDurdurulanEmirHareketId is null and @sonCalisilanEmirId is not null)
    	BEGIN
    		insert into @UretimDetaylari(Uretim_FID, Operator_FID, AsamaId, Sira)values(@sonCalisilanEmirId, @gelenOperator_FID, @sonCalisilanAsama, @sonSira)
    	END
    return
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimDetayliOperatorBazli.md`</small>
