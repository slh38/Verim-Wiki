# __BUTIKTAKIMUPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım sipariş reçetesi satırı değişince toplamları günceller.

## Trigger bilgisi

- **Tablo:** [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SiparisDT_FID, SiparisMiktari, SiparisTakimDT_FID, StokKart_FID, StokSevkMiktari, Stoktan, Tamamlandi, Uretilecek, UretilecekMiktar, UretimSevkMiktari, Uretimden`

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Satir, SiparisDT_FID, SiparisTakimDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ef8ebaa12c)"

    ````sql
    
    CREATE TRIGGER [dbo].[__BUTIKTAKIMUPDATE]
            ON  [dbo].[__SiparisDTTakimRct] AFTER UPDATE
       AS
      BEGIN
      SET NOCOUNT ON;
     DECLARE  @SiparisDT_ID int, @SiparisTakimDT_ID int, @StokKart_ID int, @Satir varchar(20)
    DECLARE @RezervdenUretilecekSiparisMiktari decimal(18,6), @UretilmisMiktar decimal(18,6), @Miktar decimal(18,6), @EskiUretilmisMiktar decimal(18,6)
    select @SiparisDT_ID=ins.SiparisDT_ID, @Satir=ins.Satir, @UretilmisMiktar=ISNULL(UretilenMiktar,0) from inserted as ins with(nolock) where ins.AnaRct=1
    select @EskiUretilmisMiktar=ISNULL(UretilenMiktar,0) from deleted as ins with(nolock) where ins.AnaRct=1
    if(@UretilmisMiktar < 0)
    begin
    	select @SiparisTakimDT_ID=SiparisTakimDT_ID, @StokKart_ID=StokKart_FID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID and Satir=@Satir
    	select @Miktar = SiparisMiktari from __REZERVSTOK with(nolock) where SiparisTakimDT_FID = @SiparisTakimDT_ID
    	IF EXISTS(SELECT * FROM __REZERVSTOK with(nolock) WHERE SiparisDT_FID=@SiparisDT_ID)
    	BEGIN
    
    	IF( @UretilmisMiktar < 0 and @EskiUretilmisMiktar > 0)
    BEGIN
    
    update __REZERVSTOK with (readpast) set UretimSevkMiktari = ISNULL(UretimSevkMiktari, 0) - @EskiUretilmisMiktar, UretilecekMiktar = @EskiUretilmisMiktar where SiparisTakimDT_FID=@SiparisTakimDT_ID
    
    END
    
    	END
    	ELSE
    	BEGIN
    	INSERT INTO __REZERVSTOK (SiparisDT_FID, SiparisTakimDT_FID, StokKart_FID, Stoktan, Uretimden, Uretilecek, SiparisMiktari, StokSevkMiktari, UretimSevkMiktari, UretilecekMiktar, Tamamlandi)
    		values(@SiparisDT_ID, @SiparisTakimDT_ID, @StokKart_ID, 0, 0, 1,@Miktar, 0, 0, @Miktar, 0)
    END
    end
    ELSE
    BEGIN
    select @SiparisTakimDT_ID=SiparisTakimDT_ID, @StokKart_ID=StokKart_FID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID and Satir=@Satir
    select @Miktar = SiparisMiktari, @RezervdenUretilecekSiparisMiktari = ISNULL(SiparisMiktari,0) - ISNULL(StokSevkMiktari,0) - ISNULL(UretimSevkMiktari, 0)  from __REZERVSTOK with(nolock) where SiparisTakimDT_FID=@SiparisTakimDT_ID
    IF EXISTS(SELECT * FROM __REZERVSTOK with(nolock) WHERE SiparisDT_FID=@SiparisDT_ID)
    BEGIN
    if(@EskiUretilmisMiktar<0)
    	BEGIN
    	set @EskiUretilmisMiktar=0
    	END
    update __REZERVSTOK with (readpast) set Uretimden=1, UretimSevkMiktari= ISNULL(UretimSevkMiktari, 0) + @UretilmisMiktar - @EskiUretilmisMiktar, UretilecekMiktar=@RezervdenUretilecekSiparisMiktari-@UretilmisMiktar+@EskiUretilmisMiktar where SiparisTakimDT_FID=@SiparisTakimDT_ID
    END
    ELSE
    BEGIN
    INSERT INTO __REZERVSTOK (SiparisDT_FID, SiparisTakimDT_FID, StokKart_FID, Stoktan, Uretimden, Uretilecek, SiparisMiktari, UretimSevkMiktari, UretilecekMiktar, Tamamlandi)
    		values(@SiparisDT_ID, @SiparisTakimDT_ID, @StokKart_ID, 0, 0, 1,@Miktar, @UretilmisMiktar, @Miktar - @UretilmisMiktar, 0)
    END
    END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BUTIKTAKIMUPDATE.md`</small>
