# SP$SiparisDTKalanToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Bir siparişin tüm satırlarının karşılanan/kalan miktarlarını ve satır/başlık durumlarını FATURADT ve tedarik siparişlerinden yeniden hesaplar; rezerv ve fiş durumu SP'lerini çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KARSILANAN, KalanMiktar2, KalanMiktar3, KarsilananTedarikMiktari, SiparislenenTedarikMiktari`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, Miktar2, Miktar3, SiparisDT_FID, SiparisDT_FID2`

## Çağırdığı prosedür / fonksiyonlar

[SP$SiparisDTRezerveBekleyenToplamlari](../prosedurler/SP$SiparisDTRezerveBekleyenToplamlari.md), [SP$SiparisFisDurumunuYaz](../prosedurler/SP$SiparisFisDurumunuYaz.md)

## Bu nesneyi kullananlar

[__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-17 15:45:24 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:20 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-02-24 23:07:53 |
| Topt·V8 | toptan | A | 2026-01-19 22:46:34 |
| eTic·Adım | eticaret | A | 2026-01-25 22:03:33 |
| eTic·DBMob | eticaret | A | 2026-03-11 14:56:21 |
| Ürt·Elitra | uretim | A | 2026-02-18 16:48:17 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3978698597)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$SiparisDTKalanToplamlari]
    (
    	@Siparis_FID int
    )
    AS
    BEGIN
    
    DECLARE @toplamKarsilananMiktar DECIMAL(18,6),
    		@siparisDT_ID2			int;
    
    with T_Karsilanan as(
    	SELECT	SiparisDT_FID,SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))Karsilanan,
    		SUM(COALESCE(miktar2, 0))T_Miktar2,
    		SUM(COALESCE(miktar3, 0))T_Miktar3
    		FROM FATURADT WHERE SiparisDT_FID in (Select SiparisDT_ID From SIPARISDT Where Siparis_FID = @Siparis_FID)
    		Group by SiparisDT_FID
    	)
    
    Update SIPARISDT
    SET KARSILANAN = T_Karsilanan.Karsilanan,
    	KalanMiktar2 = T_Karsilanan.T_Miktar2,
    	KalanMiktar3 = T_Karsilanan.T_Miktar3,
    	DURUMKODU = case when T_Karsilanan.Karsilanan + Coalesce(DevirKarsilanan,0) >= Coalesce(GIRENMIKTAR,0) + Coalesce(CIKANMIKTAR,0) then 'SP_Karsilandi' else
    	(case when DURUMKODU = 'SP_Karsilandi' then 'SP_Bekliyor' else DURUMKODU end) end
    from SIPARISDT
    left join T_Karsilanan on T_Karsilanan.SiparisDT_FID = SiparisDT_ID
    where SiparisDT_ID in(Select SiparisDT_ID From SIPARISDT Where Siparis_FID = @Siparis_FID);
    
    with T_Tedarik as(
    	SELECT  SiparisDT_FID2,SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))Tedarik,
    		SUM(COALESCE(miktar2, 0))T_Miktar2,
    		SUM(COALESCE(miktar3, 0))T_Miktar3
    	FROM FATURADT
    	WHERE SiparisDT_FID2 in(Select SiparisDT_FID From SIPARISDT Where Siparis_FID = @Siparis_FID)
    	Group by SiparisDT_FID2
    )
    UPDATE SIPARISDT
    SET KARSILANAN = T_Tedarik.Tedarik,
    	KalanMiktar2 = T_Tedarik.T_Miktar2,
    	KalanMiktar3 = T_Tedarik.T_Miktar3
    from SIPARISDT
    left join T_Tedarik on T_Tedarik.SiparisDT_FID2 = SiparisDT_ID
    WHERE ISLEMKODU = 'SP_Tedarik' and SiparisDT_ID in(Select SiparisDT_FID From SIPARISDT Where Siparis_FID = @Siparis_FID);
    
    with T_VerilenSP as(
    	SELECT SiparisDT_FID, SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0))SiparisVerilen
    	FROM SIPARISDT
    	Where (ISLEMKODU = 'SP_VerilenSiparis') and SiparisDT_FID in (Select SiparisDT_FID From SIPARISDT Where Siparis_FID = @Siparis_FID)
    	GROUP BY SiparisDT_FID
    	),
    	T_KarsilananTedarik as(
    	SELECT SiparisDT_FID2, SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0))KarsilananTedarik
    	FROM FATURADT
    	WHERE SiparisDT_FID2 in (Select SiparisDT_FID From SIPARISDT Where Siparis_FID = @Siparis_FID)
    	GROUP BY SiparisDT_FID2
    	)
    
    Update SIPARISDT
    SET SiparislenenTedarikMiktari = SiparisVerilen,
    	KarsilananTedarikMiktari = KarsilananTedarik,
    	DURUMKODU = case when Coalesce(KarsilananTedarik,0) >= MIKTARI then 'SP_Karsilandi' else
    		(case when Coalesce(SiparisVerilen,0) >= MIKTARI then 'SP_SiparisEdildi'
    		else (case when Coalesce(SiparisVerilen,0) > 0 then 'SP_KismiSiparis' else 'SP_Bekliyor' end) end) end
    from SIPARISDT
    left join T_VerilenSP on T_VerilenSP.SiparisDT_FID = SiparisDT_ID
    left join T_KarsilananTedarik on T_KarsilananTedarik.SiparisDT_FID2 = SiparisDT_ID
    where SiparisDT_ID in (Select SiparisDT_FID from SIPARISDT where Siparis_FID = @Siparis_FID)
    
    EXEC [dbo].[SP$SiparisDTRezerveBekleyenToplamlari] @Siparis_FID
    EXEC [dbo].[SP$SiparisFisDurumunuYaz] @Siparis_FID
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SiparisDTKalanToplamlari.md`</small>
