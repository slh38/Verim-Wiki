# __TGR_Uretim_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Emir silinince giriş/çıkış stok fişlerini (tüm bildirimleriyle), lot hareketlerini, aşamalarını (__ASAMAURT), satırlarını ve aynı stok + partideki __TOPLUURETIM kayıtlarını siler. Tek satır varsayar; __URETIMASAMA ve __URETIMBITTI'yi silmez (Elitra'da 183, Brango'da 24 yetim aşama hareketi).

## Trigger bilgisi

- **Tablo:** [__URETIM](../tablolar/__URETIM.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md)
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md)
- [__ASAMAURT](../tablolar/__ASAMAURT.md)
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md)
- [__URETIM](../tablolar/__URETIM.md)
- [__URETIMDT](../tablolar/__URETIMDT.md)

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisTakimDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6dc6dcfd5d)"

    ````sql
    
    CREATE TRIGGER [dbo].[__TGR_Uretim_InsteadOf_Delete]
    	   ON  [dbo].[__URETIM]
    	   instead of DELETE
    	AS
    	BEGIN
    	DECLARE @deletedUretim_ID int,
    			@girisStokFisi_FID int,
    			@cikisStokFisi_FID int,
    			@stokKart_FID int;
    	declare @partiNo varchar(20);
    
    	SELECT @deletedUretim_ID = Uretim_ID, @girisStokFisi_FID = GirisStokFisi_FID, @cikisStokFisi_FID = CikisStokFisi_FID, @partiNo = PARTINO,  @stokKart_FID = StokKart_FID FROM deleted with(nolock)
    	DELETE FROM STOKFISI with (readpast) WHERE (StokFisi_ID = @girisStokFisi_FID);
    	DELETE FROM STOKFISI with (readpast) WHERE (StokFisi_ID = @cikisStokFisi_FID);
    	DELETE FROM URETIMLOTHAREKET with (readpast) WHERE Uretim_FID = @deletedUretim_ID;
    	DELETE FROM __ASAMAURT with (readpast) WHERE __ASAMAURT.Uretim_FID = @deletedUretim_ID;
    	DELETE FROM __URETIMDT with (readpast) WHERE __URETIMDT.Uretim_FID = @deletedUretim_ID;
    	DELETE FROM __URETIM with (readpast) WHERE __URETIM.Uretim_ID = @deletedUretim_ID;
    
    
    	DELETE FROM __TOPLUURETIM with(readpast) where __TOPLUURETIM.Id in (select uretim.Id from (SELECT    dbo.__TOPLUURETIM.Id,    dbo.__TOPLUURETIM.PARTINO, dbo.__TOPLUURETIM.SiparisTakimDT_FID, dbo.__TOPLUURETIM.SiparisDT_FID, dbo.SIPARISDT.StokKart_FID
    FROM            dbo.__TOPLUURETIM LEFT OUTER JOIN
                             dbo.SIPARISDT ON dbo.__TOPLUURETIM.SiparisDT_FID = dbo.SIPARISDT.SiparisDT_ID WHERE __TOPLUURETIM.SiparisTakimDT_FID is null
    						 UNION ALL
    						 SELECT    dbo.__TOPLUURETIM.Id,    dbo.__TOPLUURETIM.PARTINO, dbo.__TOPLUURETIM.SiparisTakimDT_FID, dbo.__TOPLUURETIM.SiparisDT_FID, dbo.SIPARISTAKIMDT.StokKart_FID
    FROM            dbo.__TOPLUURETIM LEFT OUTER JOIN
                             dbo.SIPARISTAKIMDT ON dbo.__TOPLUURETIM.SiparisTakimDT_FID = dbo.SIPARISTAKIMDT.SiparisTakimDT_ID WHERE __TOPLUURETIM.SiparisTakimDT_FID is not null) as uretim
    						 where uretim.StokKart_FID = @stokKart_FID and uretim.PARTINO = @partiNo)
    
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TGR_Uretim_InsteadOf_Delete.md`</small>
