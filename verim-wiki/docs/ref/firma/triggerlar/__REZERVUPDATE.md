# __REZERVUPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Rezerv değişince sipariş satırının Hazır/Bekliyor durumunu yeniden ayarlar.

## Trigger bilgisi

- **Tablo:** [__REZERVSTOK](../tablolar/__REZERVSTOK.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, DURUMU, WebTeklif_ID`

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `RezervId, SiparisDT_FID, SiparisMiktari, StokSevkMiktari`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 79db566b9d)"

    ````sql
    CREATE TRIGGER [dbo].[__REZERVUPDATE]
       ON  [dbo].[__REZERVSTOK]
       AFTER update
    AS
    BEGIN
    SET NOCOUNT ON;
    	Declare @SiparisDT_FID int, @SiparisTakimDT_FID int, @SiparisMiktari decimal(18,6), @StokSevkMiktari decimal(18,6), @kontrol bit
    	select @SiparisDT_FID = ins.SiparisDT_FID, @SiparisTakimDT_FID = ins.SiparisTakimDT_FID, @SiparisMiktari = ISNULL(ins.SiparisMiktari,0), @StokSevkMiktari = ISNULL(ins.StokSevkMiktari,0) from inserted as ins  with(nolock)
    
    	if(@SiparisTakimDT_FID is null)
    	BEGIN
    		---takimsiz işlemler---
    		if(@SiparisMiktari = @StokSevkMiktari)
    		BEGIN
    			update SIPARISDT with (readpast) set WebTeklif_ID=1, DURUMKODU = 'SP_Hazir', DURUMU = 'Hazır' where SiparisDT_ID= @SiparisDT_FID and DURUMKODU!='SP_Hazir'
    		END
    		ELSE
    		BEGIN
    			update SIPARISDT with (readpast) set WebTeklif_ID=0, DURUMKODU = 'SP_Bekliyor', DURUMU = 'Bekliyor' where SiparisDT_ID= @SiparisDT_FID and DURUMKODU!='SP_Bekliyor'
    		END
    	END
    	ELSE
    	BEGIN
    		---TAKİMLİ İŞLEMLER---
    		set @kontrol=1
    		declare @ID int
    		declare cursorAdi cursor for SELECT RezervId from  __REZERVSTOK with(nolock)  where SiparisDT_FID=@SiparisDT_FID
    		OPEN cursorAdi
    		FETCH NEXT FROM cursorAdi
    		INTO @ID
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    		  select @SiparisMiktari = ISNULL(SiparisMiktari,0), @StokSevkMiktari = ISNULL(StokSevkMiktari,0) from __REZERVSTOK with(nolock) where RezervId = @ID
    			if(@SiparisMiktari != @StokSevkMiktari)
    			BEGIN
    				set @kontrol=0
    			END
    		  FETCH NEXT FROM cursorAdi INTO @ID
    		END
    		CLOSE cursorAdi
    		DEALLOCATE cursorAdi
    
    		if(@kontrol=1 and ((SELECT Count(*) FROM __REZERVSTOK as _rzrv with(nolock) where _rzrv.SiparisDT_FID = @SiparisDT_FID and StokSevkMiktari=SiparisMiktari) = (select Count(*) from SIPARISTAKIMDT as takimDT with(nolock) where takimdt.SiparisDT_FID = @SiparisDT_FID)))
    		BEGIN
    			update SIPARISDT with (readpast) set WebTeklif_ID=1, DURUMKODU = 'SP_Hazir', DURUMU = 'Hazır' where SiparisDT_ID= @SiparisDT_FID and DURUMKODU!='SP_Hazir'
    		END
    		ELSE
    		BEGIN
    			update SIPARISDT with (readpast) set WebTeklif_ID=0, DURUMKODU = 'SP_Bekliyor', DURUMU = 'Bekliyor' where SiparisDT_ID= @SiparisDT_FID and DURUMKODU!='SP_Bekliyor'
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVUPDATE.md`</small>
