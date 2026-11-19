# __TABLOSEVKIYATBARKOD_INSERT

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Okutulan sevkiyat barkodu için SERILER ve SERIHRKT kayıtları oluşturur (barkod = seri no).

## Trigger bilgisi

- **Tablo:** [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SERIHRKT](../tablolar/SERIHRKT.md) — kolonlar: `DURUMU, Depolar_FID, ISLEMKODU, MEVCUT, SERINO, Seriler_FID, StokFisiDT_FID, StokFisi_FID, StokKart_FID, TIP`
- [SERILER](../tablolar/SERILER.md) — kolonlar: `ACIKLAMA, DURUM, Depolar_FID, GirisStokFisiDT_FID, LOKASYON, SERINO, StokKart_FID`

## Okuduğu tablolar / view'lar

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkBarkod, SevkiyatBarkod_ID, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `Depolar_FID, StokFisiDT_ID, StokFisi_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `SERINOTAKIP, StokKart_ID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `GirisStokFisi_FID, Uretim_ID`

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
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 70e1c34357)"

    ````sql
    CREATE TRIGGER [dbo].[__TABLOSEVKIYATBARKOD_INSERT]
       ON  [dbo].[__TABLOSEVKBARKOD]
       AFTER insert
    AS
    BEGIN
    SET NOCOUNT ON;
    IF( (select ins.TabloAdi from inserted as ins with(nolock))='URETIM' )
    	BEGIN
    		declare @SevkiyatBarkod_ID int, @Uretim_ID int, @StokFisi_ID int, @StokFisiDT_ID int, @StokKart_ID int, @Depolar_FID int
    		declare @SevkBarkod varchar(50)
    		declare @Seriler_ID int, @SonSeriHrkt_ID int
    
    		select @SevkiyatBarkod_ID = ins.SevkiyatBarkod_FID, @Uretim_ID = ins.TabloDT_FID  from inserted as ins with(nolock)
    
    		select @SevkBarkod = SB.SevkBarkod, @StokKart_ID = SB.StokKart_FID from SEVKIYATBARKOD as SB with(nolock) where SB.SevkiyatBarkod_ID = @SevkiyatBarkod_ID
    
    		IF( (select ISNULL(SERINOTAKIP, 0) from STOKKART as SK with(nolock) where SK.StokKart_ID = @StokKart_ID)= 1 )
    		BEGIN
    			select @StokFisi_ID = __U.GirisStokFisi_FID from __URETIM as __U with(nolock) where __U.Uretim_ID = @Uretim_ID
    
    			select TOP 1 @StokFisiDT_ID =  SDT.StokFisiDT_ID, @Depolar_FID = SDT.Depolar_FID from STOKFISIDT as SDT with(nolock) where SDT.StokFisi_FID = @StokFisi_ID order by StokFisiDT_ID desc
    
    			insert into SERILER (GirisStokFisiDT_FID, StokKart_FID, Depolar_FID, SERINO, ACIKLAMA, LOKASYON, DURUM) values (@StokFisiDT_ID, @StokKart_ID, @Depolar_FID, @SevkBarkod, '', '', '+')
    
    			set @Seriler_ID = SCOPE_IDENTITY();
    
    			insert into SERIHRKT (StokKart_FID, Depolar_FID, Seriler_FID, StokFisi_FID, StokFisiDT_FID, SERINO, DURUMU, TIP, MEVCUT, ISLEMKODU) values (@StokKart_ID, @Depolar_FID, @Seriler_ID, @StokFisi_ID, @StokFisiDT_ID, @SevkBarkod, '+', 1, 1,	'ST_UretimGiris')
    
    			set @SonSeriHrkt_ID = SCOPE_IDENTITY();
    
    			update SERILER with (readpast) set @SonSeriHrkt_ID = @SonSeriHrkt_ID where Seriler_ID = @Seriler_ID
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TABLOSEVKIYATBARKOD_INSERT.md`</small>
