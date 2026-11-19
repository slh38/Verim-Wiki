# SP$BakimSiparisKalanveDurumYaz

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırı kalanlarını ve sipariş başlığı durumunu (bekliyor/kısmi/tamamlandı) yeniden yazar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KARSILANAN, KalanMiktar2, KalanMiktar3, KarsilananTedarikMiktari, SiparislenenTedarikMiktari`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, Miktar2, Miktar3, SiparisDT_FID, SiparisDT_FID2`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:20 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2026-01-02 08:58:39 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 24bf5d6d08)"

    ````sql
    
    CREATE PROCEDURE [dbo].[SP$BakimSiparisKalanveDurumYaz]
    WITH EXECUTE AS CALLER
    AS
    BEGIN
    
    with T_Tedarik as(
    	SELECT  SiparisDT_FID2,SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))Tedarik,
    		SUM(COALESCE(miktar2, 0))T_Miktar2,
    		SUM(COALESCE(miktar3, 0))T_Miktar3
    	FROM FATURADT
    	Group by SiparisDT_FID2
    ),
    	T_VerilenSP as(
    	SELECT SiparisDT_FID, SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0))SiparisVerilen
    	FROM SIPARISDT
    	Where (ISLEMKODU = 'SP_VerilenSiparis')
    	GROUP BY SiparisDT_FID
    	),
    	T_KarsilananTedarik as(
    	SELECT SiparisDT_FID2, SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0))KarsilananTedarik
    	FROM FATURADT
    	GROUP BY SiparisDT_FID2
    	)
    
    Update SIPARISDT
    SET KARSILANAN = T_Tedarik.Tedarik,
    	SiparislenenTedarikMiktari = SiparisVerilen,
    	KarsilananTedarikMiktari = KarsilananTedarik,
    	KalanMiktar2 = T_Tedarik.T_Miktar2,
    	KalanMiktar3 = T_Tedarik.T_Miktar3,
    	DURUMKODU = case	when (S.DURUMKODU = 'SP_Tamamlandi') or (S.DURUMKODU = 'SP_IptalEdildi') then S.DURUMKODU
    						when Coalesce(KarsilananTedarik,0) >= MIKTARI then 'SP_Karsilandi'
    						when Coalesce(SiparisVerilen,0) >= MIKTARI then 'SP_SiparisEdildi'
    						when Coalesce(SiparisVerilen,0) > 0 then 'SP_KismiSiparis'
    						else 'SP_Bekliyor' end
    	from SIPARISDT s_d
    	left join T_VerilenSP on T_VerilenSP.SiparisDT_FID = SiparisDT_ID
    	left join T_KarsilananTedarik on T_KarsilananTedarik.SiparisDT_FID2 = SiparisDT_ID
    	left join T_Tedarik on T_Tedarik.SiparisDT_FID2 = SiparisDT_ID
    	left join SIPARIS S on S.Siparis_ID = s_d.Siparis_FID
    	WHERE s_d.ISLEMKODU = 'SP_Tedarik';
    
    with Karsilan_SPler as(
    Select SiparisDT_FID,SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))Kasilanan
    From FATURADT
    Group By SiparisDT_FID)
    
    UPDATE SIPARISDT
    SET SIPARISDT.KARSILANAN = KSP.Kasilanan / SIPARISDT.REFCARP,
    	DURUMKODU = case when Coalesce(KSP.Kasilanan,0) + Coalesce(DevirKarsilanan,0) >= Coalesce(GIRENMIKTAR,0) + Coalesce(CIKANMIKTAR,0) then 'SP_Karsilandi' else
    	(case when DURUMKODU = 'SP_Karsilandi' then 'SP_Bekliyor' else DURUMKODU end) end
    From SIPARISDT
    Left JOIN Karsilan_SPler KSP on SiparisDT_ID = KSP.SiparisDT_FID;
    
    	with T_SiparislenenTedarik as(
    	SELECT Siparis_FID,SUM(COALESCE(SiparislenenTedarikMiktari, 0))SiparislenenTedarik
    	FROM SIPARISDT
    	Group by Siparis_FID
    	),
    	T_SiparisBekleyenTedarik as(
    	SELECT Siparis_FID,SUM(COALESCE(SiparisBekleyenTedarikMiktari, 0))BekleyenTedarik
    	FROM SIPARISDT
    	Group by Siparis_FID
    	),
    	T_KalanTedarikMiktari as(
    	SELECT Siparis_FID,SUM(COALESCE(KalanTedarikMiktari, 0))KalanTedarik
    	FROM SIPARISDT
    	Group by Siparis_FID
    	)
    	Update SIPARIS
    		SET DURUMKODU = Case when T_KTM.KalanTedarik = 0 then 'SP_Karsilandi' else
    			(case when Coalesce(SiparislenenTedarik,0) > 0 then
    			(case when Coalesce(BekleyenTedarik,0) > 0 then 'SP_KismiSiparis' else 'SP_SiparisEdildi' end)
    			else 'SP_Bekliyor' end)
    			end
    		from SIPARIS
    		left join T_SiparislenenTedarik T_ST on T_ST.Siparis_FID = Siparis_ID
    		left join T_SiparisBekleyenTedarik T_SBT on T_SBT.Siparis_FID = Siparis_ID
    		left join T_KalanTedarikMiktari T_KTM on T_KTM.Siparis_FID = Siparis_ID
    		where (DURUMKODU <> 'SP_IptalEdildi') AND (DURUMKODU <> 'SP_Tamamlandi') and
    		ISLEMKODU = 'SP_Tedarik';
    
    	with T_Kalan as(
    	SELECT	Siparis_FID,SUM(COALESCE(KALAN, 0))KalanSiparis
    		FROM SIPARISDT WHERE COALESCE(KALAN, 0) > 0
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
    		ISLEMKODU <> 'SP_Tedarik'
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimSiparisKalanveDurumYaz.md`</small>
