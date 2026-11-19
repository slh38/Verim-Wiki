# __SiparisRezervKontrolUrunToplama

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün toplama onayı için rezerv kontrolü (takım bileşenleri dahil).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |
| 2 | `@rezervTamam` | bit | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_ID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID, StokSevkMiktari`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bef5d705e3)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisRezervKontrolUrunToplama]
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
    				declare @stokSevkMiktari decimal(18,6)
    				select @stokSevkMiktari = ISNULL(StokSevkMiktari,0) from __REZERVSTOK with(nolock) where SiparisTakimDT_FID = @takimId
    				if(@stokSevkMiktari<=0)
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
    			declare @stokSevkMiktariSiparis decimal(18,6)
    			select @stokSevkMiktariSiparis = ISNULL(StokSevkMiktari,0) from __REZERVSTOK with(nolock) where SiparisDT_FID = @siparisDT_FID
    			if(@stokSevkMiktariSiparis<=0)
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisRezervKontrolUrunToplama.md`</small>
