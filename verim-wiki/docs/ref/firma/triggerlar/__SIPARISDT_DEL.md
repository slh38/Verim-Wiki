# __SIPARISDT_DEL

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Verilen sipariş satırı silinince __REZERVSTOK bekleyen miktarını geri alır ve bağlı toplu üretim kaydını siler.

## Trigger bilgisi

- **Tablo:** [SIPARISDT](../tablolar/SIPARISDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `BekleyenMiktar, VerilenSiparis`
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md)

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisTakimDT_ID, StokKart_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e6c03de449)"

    ````sql
    CREATE TRIGGER [dbo].[__SIPARISDT_DEL]
       ON  [dbo].[SIPARISDT]
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    	declare @ISLEMKODU varchar(50)
    	declare @SiparisDT_FID int, @StokKart_FID int, @Siparis_FID int
    	declare @Miktar decimal(18,6)
    
    	select @ISLEMKODU = ISLEMKODU, @SiparisDT_FID = SiparisDT_FID, @Miktar = MIKTARI, @StokKart_FID = StokKart_FID, @Siparis_FID = Siparis_FID from deleted
    	IF(@ISLEMKODU='SP_VerilenSiparis')
    	BEGIN
    		IF(@SiparisDT_FID is not null)
    		BEGIN
    			update __REZERVSTOK set BekleyenMiktar = ISNULL(BekleyenMiktar, 0) + @Miktar, VerilenSiparis = ISNULL(VerilenSiparis, 0) - @Miktar
    					where SiparisDT_FID = @SiparisDT_FID and StokKart_FID = @StokKart_FID
    		END
    		ELSE
    		BEGIN
    			DELETE FROM __TOPLUURETIM with(readpast) where __TOPLUURETIM.Id in (select uretim.Id from (SELECT    dbo.__TOPLUURETIM.Id,    dbo.__TOPLUURETIM.VerilenSiparis_FID, dbo.__TOPLUURETIM.SiparisTakimDT_FID, dbo.__TOPLUURETIM.SiparisDT_FID, dbo.SIPARISDT.StokKart_FID
    FROM            dbo.__TOPLUURETIM LEFT OUTER JOIN
                             dbo.SIPARISDT ON dbo.__TOPLUURETIM.SiparisDT_FID = dbo.SIPARISDT.SiparisDT_ID WHERE __TOPLUURETIM.SiparisTakimDT_FID is null
    						 UNION ALL
    						 SELECT    dbo.__TOPLUURETIM.Id,    dbo.__TOPLUURETIM.VerilenSiparis_FID, dbo.__TOPLUURETIM.SiparisTakimDT_FID, dbo.__TOPLUURETIM.SiparisDT_FID, dbo.SIPARISTAKIMDT.StokKart_FID
    FROM            dbo.__TOPLUURETIM LEFT OUTER JOIN
                             dbo.SIPARISTAKIMDT ON dbo.__TOPLUURETIM.SiparisTakimDT_FID = dbo.SIPARISTAKIMDT.SiparisTakimDT_ID WHERE __TOPLUURETIM.SiparisTakimDT_FID is not null) as uretim
    						 where uretim.StokKart_FID = @StokKart_FID and uretim.VerilenSiparis_FID = @Siparis_FID)
    		END
    	END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SIPARISDT_DEL.md`</small>
