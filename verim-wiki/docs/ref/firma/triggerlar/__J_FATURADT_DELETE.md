# __J_FATURADT_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen fatura satırına bağlı müstahsil lokasyon/stok fişlerini, takım detaylarını, sipariş rezervlerini ve sevkiyat barkodlarını temizler.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Açıklama

## Ne yapar

1. **Müstahsil makbuzu satırı:** Satırın `LOKASYON` değerine bağlı `STOKFISIDT` (LOKASYON), `STOKFISI` (IRSALIYENO = lokasyon) ve `LOKASYON` kaydını siler. Mezbahada her hayvan/parti alımı bir lokasyon olarak açılıyor; makbuz silinince bu kayıtlar da gider.
2. **Alış faturası / satış iadesi / IR_Alis / IR_SatisIade satırı:** Bağlı `STOKFISIDT` ve `__FATURATAKIMDT` kayıtlarını siler.
3. **Sipariş bağlantılı satır:** `__REZERVSTOK`'ta sevk edilen miktarı geri alır (takım ürünse bileşen birim çarpanlarıyla).
4. `__TABLOSEVKBARKOD` (TabloAdi='FATURA') ve bağlı `SEVKIYATBARKOD` kayıtlarını siler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOKASYON](../tablolar/LOKASYON.md)
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- [STOKFISI](../tablolar/STOKFISI.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md)
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SevkEdilenMiktar, StokSevkMiktari`
- [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md)

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanim_FID, CARPAN, StokKart_FID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, ISLEMKODU, ISLEMTIPI`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, Miktar, SiparisDT_FID, SiparisTakimDT_ID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, StokKart_ID, TakimBozma`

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
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bd7149966c)"

    ````sql
    
    CREATE  TRIGGER [dbo].[__J_FATURADT_DELETE]
       ON  [dbo].[FATURADT]
       AFTER DELETE
    AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @fatura_FID int, @siparisDt_FID int, @StokKart_FID int, @FaturaDT_ID int
    declare @faturaIslemTipi varchar(50), @lokasyon varchar(50), @faturaNo varchar(50), @faturaIslemKodu varchar(50)
    declare @faturaMiktari decimal(18,6)
    declare @araMiktar decimal(18,6)
    select @fatura_FID = Fatura_FID, @lokasyon = LOKASYON, @siparisDt_FID = ISNULL(SiparisDT_FID, -1), @StokKart_FID= StokKart_FID, @faturaMiktari = CIKANMIKTAR, @FaturaDT_ID=FaturaDT_ID, @araMiktar = MIKTARI from deleted with(nolock)
    select @faturaIslemTipi = ISLEMTIPI, @faturaIslemKodu= ISLEMKODU, @faturaNo = FATURANO from FATURA with(nolock) where Fatura_ID = @fatura_FID
    
    IF(@faturaIslemTipi = 'Müstahsil Makbuzu')
    BEGIN
    	delete STOKFISIDT with (readpast) where LOKASYON = @lokasyon
    	delete STOKFISI with (readpast) where IRSALIYENO = @lokasyon
    	delete LOKASYON with (readpast) where LOKASYON = @lokasyon
    END
    ELSE IF(@faturaIslemTipi = 'Alış Faturası' OR @faturaIslemKodu='IR_SatisIade' or @faturaIslemKodu = 'FT_SatisIade' OR @faturaIslemKodu='IR_Alis')
    BEGIN
    	delete STOKFISIDT with (readpast) where STOKFISIDT.FaturaDT_FID = @FaturaDT_ID
    	delete __FATURATAKIMDT with(readpast) where __FATURATAKIMDT.FaturaDT_FID = @FaturaDT_ID
    END
    IF(@siparisDt_FID != -1)
    BEGIN
    	IF((select Count(*) from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDt_FID)>0)
    	BEGIN
    		declare @siparisTakimDT int
    		declare cursorSdtFaturaDT cursor for select SiparisTakimDT_ID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDt_FID
    		open cursorSdtFaturaDT
    		Fetch next from cursorSdtFaturaDT into @siparisTakimDT
    		while @@FETCH_STATUS = 0
    		BEGIN
    			declare @takimCarpan decimal(18,6), @takimStokKart_FID int, @takimBirimi varchar(50), @takimMiktar decimal(18, 6)
    			set @takimCarpan=1
    			select @takimBirimi = Birimi, @takimStokKart_FID=StokKart_FID, @takimMiktar = Miktar from SIPARISTAKIMDT with(nolock) where SiparisTakimDT_ID = @siparisTakimDT
    
    			if((select COUNT(*) from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokKart_FID and BIRIM = @takimBirimi)>0)
    			BEGIN
    				select @takimCarpan = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokKart_FID and BIRIM = @takimBirimi
    			END
    			ELSE
    			BEGIN
    				if((select BirimTanim_FID from STOKKART with(nolock) where StokKart_ID = @takimStokKart_FID) != null)
    				BEGIN
    					declare @birimTanimId int
    					select @birimTanimId = BirimTanim_FID from STOKKART with(nolock) where StokKart_ID = @takimStokKart_FID
    					select @takimCarpan = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where BirimTanim_FID = @birimTanimId and BIRIM = @takimBirimi
    				END
    			END
    			update __REZERVSTOK with (readpast) set StokSevkMiktari = StokSevkMiktari + (@takimMiktar * @faturaMiktari * @takimCarpan), SevkEdilenMiktar=ISNULL(SevkEdilenMiktar, 0) -(@takimMiktar * @faturaMiktari * @takimCarpan) where SiparisTakimDT_FID = @siparisTakimDT
    			Fetch next from cursorSdtFaturaDT into @siparisTakimDT
    		END
    		close cursorSdtFaturaDT
    		deallocate cursorSdtFaturaDT
    	END
    	ELSE
    	BEGIN
    	if((Select ISNULL(STOKKART.TakimBozma, 0) from STOKKART where STOKKART.StokKart_ID = @StokKart_FID)=0)
    	BEGIN
    	update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) + @araMiktar, SevkEdilenMiktar=ISNULL(SevkEdilenMiktar, 0) - @araMiktar  where SiparisDT_FID = @siparisDt_FID
    	END
    	ELSE
    	BEGIN
    		update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) + @faturaMiktari, SevkEdilenMiktar=ISNULL(SevkEdilenMiktar, 0) - @faturaMiktari where SiparisDT_FID = @siparisDt_FID
    		END
    	END
    END
    	delete from SEVKIYATBARKOD with (readpast) where SEVKIYATBARKOD.SevkiyatBarkod_ID in (select __TABLOSEVKBARKOD.SevkiyatBarkod_FID from __TABLOSEVKBARKOD with(nolock) where __TABLOSEVKBARKOD.TabloAdi='FATURA' and __TABLOSEVKBARKOD.TabloDT_FID = @FaturaDT_ID)
    	delete from __TABLOSEVKBARKOD with (readpast) where __TABLOSEVKBARKOD.TabloAdi='FATURA' and __TABLOSEVKBARKOD.TabloDT_FID = @FaturaDT_ID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__J_FATURADT_DELETE.md`</small>
