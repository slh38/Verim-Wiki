# __SiparisRezervKontrol

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırının rezervinin (__REZERVSTOK stoktan + üretimden) tamamlanıp tamamlanmadığını OUTPUT olarak döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |
| 2 | `@rezervTamam` | bit | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_ID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `BekleyenMiktar, DepoSevkMiktari, SevkEdilenMiktar, SiparisDT_FID, SiparisMiktari, SiparisTakimDT_FID, StokSevkMiktari`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4eb85346af)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisRezervKontrol]
    	@siparisDT_FID int,
    	@rezervTamam bit output
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set @rezervTamam=1
    	if exists(select * from __REZERVSTOK with(nolock) where SiparisDT_FID = @siparisDT_FID)
    	BEGIN
    		if exists(select * from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDT_FID)
    		BEGIN
    			--takımı var
    			declare @takimId int
    			declare cursorTakim cursor for select SiparisTakimDT_ID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDT_FID
    			open cursorTakim
    			fetch next from cursorTakim
    			into @takimId
    			while @@FETCH_STATUS=0
    			begin
    				declare @siparisMiktari decimal(18,6), @stokSevkMiktari decimal(18,6)
    				select @siparisMiktari = ISNULL(SiparisMiktari ,0), @stokSevkMiktari = ISNULL(StokSevkMiktari,0) + ISNULL(DepoSevkMiktari, 0) + ISNULL(BekleyenMiktar, 0)  + ISNULL(SevkEdilenMiktar, 0) from __REZERVSTOK with(nolock) where SiparisTakimDT_FID = @takimId
    				if(@siparisMiktari != @stokSevkMiktari)
    				BEGIN
    					set @rezervTamam=0
    				END
    				fetch next from cursorTakim into @takimId
    			end
    			Close cursorTakim
    			deallocate cursorTakim
    
    			if((select Count(*) from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDT_FID)!=(select Count(*) from __REZERVSTOK with(nolock) where SiparisDT_FID=@siparisDT_FID))
    			BEGIN
    				set @rezervTamam=0
    			END
    		END
    		ELSE
    		BEGIN
    			--takim yok tekli sipariş
    			declare @siparisMiktariSiparis decimal(18,6), @stokSevkMiktariSiparis decimal(18,6)
    			select @siparisMiktariSiparis = ISNULL(SiparisMiktari,0), @stokSevkMiktariSiparis = ISNULL(StokSevkMiktari,0) + ISNULL(DepoSevkMiktari, 0) + ISNULL(BekleyenMiktar, 0)  + ISNULL(SevkEdilenMiktar, 0) from __REZERVSTOK with(nolock) where SiparisDT_FID = @siparisDT_FID
    			if(@siparisMiktariSiparis != @stokSevkMiktariSiparis)
    			BEGIN
    				set @rezervTamam=0
    			END
    		END
    	END
    	ELSE
    	BEGIN
    		set @rezervTamam=0
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisRezervKontrol.md`</small>
