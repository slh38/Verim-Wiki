# SP$SiparisFisDurumunuYaz

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Siparişin ve bağlı tedarik taleplerinin başlık DURUMKODU'nu satırlardan hesaplar (Karşılandı / Kısmi Sipariş / Sipariş Edildi / Bekliyor).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KALAN, KarsilananTedarikMiktari, SiparisBekleyenTedarikMiktari, SiparisDT_FID, SiparisDT_ID, Siparis_FID, SiparislenenTedarikMiktari`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-04-02 15:02:07 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bbf90f7d61)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$SiparisFisDurumunuYaz]
    (
    	@Siparis_FID int
    )
    AS
    BEGIN
    
    DECLARE @IslemKodu	VARCHAR(30),
    @tedarikbaglantisi	bit;
    
    Select @IslemKodu = ISLEMKODU From SIPARIS Where Siparis_ID = @Siparis_FID;
    
    if EXISTS (Select SiparisDT_ID From SIPARISDT Where SiparisDT_FID is not null and Siparis_FID = @Siparis_FID)
    set @tedarikbaglantisi = 1 else set @tedarikbaglantisi = 0;
    
     if @tedarikbaglantisi = 1
    	BEGIN
    	with T_SiparislenenTedarik as(
    	SELECT Siparis_FID,SUM(COALESCE(SiparislenenTedarikMiktari, 0))SiparislenenTedarik
    		FROM SIPARISDT WHERE Siparis_FID in (Select DISTINCT Siparis_FID from SIPARISDT Where SiparisDT_ID in(
    		Select SiparisDT_FID from SIPARISDT where Siparis_FID = @Siparis_FID))
    		Group by Siparis_FID
    	),
    	T_SiparisBekleyenTedarik as(
    	SELECT Siparis_FID,SUM(COALESCE(SiparisBekleyenTedarikMiktari, 0))BekleyenTedarik
    		FROM SIPARISDT WHERE Siparis_FID in (Select DISTINCT Siparis_FID from SIPARISDT Where SiparisDT_ID in(
    		Select SiparisDT_FID from SIPARISDT where Siparis_FID = @Siparis_FID))
    		Group by Siparis_FID
    	),
    	T_KarsilananTedarikMiktari as(
    	SELECT Siparis_FID,SUM(COALESCE(KarsilananTedarikMiktari, 0))KarsilananTedarik
    		FROM SIPARISDT WHERE Siparis_FID in (Select DISTINCT Siparis_FID from SIPARISDT Where SiparisDT_ID in(
    		Select SiparisDT_FID from SIPARISDT where Siparis_FID = @Siparis_FID))
    		Group by Siparis_FID
    	)
    	Update SIPARIS
    		SET DURUMKODU = case when Coalesce(KarsilananTedarik,0) > 0 then 'SP_Karsilandi'
    		else (case	when (Coalesce(SiparislenenTedarik,0) > 0) and Coalesce(BekleyenTedarik,0) > 0 then 'SP_KismiSiparis'
    					when (Coalesce(SiparislenenTedarik,0) > 0) and Coalesce(BekleyenTedarik,0) = 0 then 'SP_SiparisEdildi'
    					when (Coalesce(SiparislenenTedarik,0) = 0) and Coalesce(BekleyenTedarik,0) = 0 then 'SP_Bekliyor'
    					end) end
    		from SIPARIS
    		left join T_SiparislenenTedarik T_ST on T_ST.Siparis_FID = Siparis_ID
    		left join T_SiparisBekleyenTedarik T_SBT on T_SBT.Siparis_FID = Siparis_ID
    		left join T_KarsilananTedarikMiktari T_KTM on T_KTM.Siparis_FID = Siparis_ID
    		where (DURUMKODU <> 'SP_IptalEdildi') AND (DURUMKODU <> 'SP_Tamamlandi') and
    		ISLEMKODU = 'SP_Tedarik' and SIPARIS.Siparis_ID in (Select DISTINCT Siparis_FID from SIPARISDT Where SiparisDT_ID in(
    		Select SiparisDT_FID from SIPARISDT where Siparis_FID = @Siparis_FID))
    
    	END;
    
    	with T_Kalan as(
    	SELECT	Siparis_FID,SUM(COALESCE(KALAN, 0))KalanSiparis
    		FROM SIPARISDT WHERE Siparis_FID = @Siparis_FID and COALESCE(KALAN, 0) > 0
    		and (DURUMKODU <> 'SP_IptalEdildi') AND (DURUMKODU <> 'SP_Tamamlandi')
    		Group by Siparis_FID
    	)
    	update SIPARIS
    
    		SET DURUMKODU = case when Coalesce(K.KalanSiparis,0) <= 0 then 'SP_Karsilandi'
    				else (case when DURUMKODU = 'SP_Karsilandi' then 'SP_Bekliyor' else DURUMKODU end)
    				end
    		From SIPARIS
    		left join T_Kalan K on K.Siparis_FID = Siparis_ID
    		where (DURUMKODU <> 'SP_IptalEdildi') AND (DURUMKODU <> 'SP_Tamamlandi') and
    		ISLEMKODU <> 'SP_Tedarik' and Siparis_ID = @Siparis_FID
    
    END
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SiparisFisDurumunuYaz.md`</small>
