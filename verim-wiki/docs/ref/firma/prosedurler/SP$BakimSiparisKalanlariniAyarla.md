# SP$BakimSiparisKalanlariniAyarla

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırlarının kalan miktarlarını faturalanan/sevk edilenlere göre yeniden ayarlar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KARSILANAN`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, SiparisDT_FID`
- [View_KarsilananSiparisToplamlari](../viewler/View_KarsilananSiparisToplamlari.md) — kolonlar: `SiparisDT_FID, Toplam`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:04 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-06-08 15:35:26 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | A | 2026-04-17 10:29:45 |
| eTic·DBMob | eticaret | A | 2026-04-22 17:55:55 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 00589ddfe9)"

    ````sql
    
    CREATE PROCEDURE [dbo].[SP$BakimSiparisKalanlariniAyarla]
    WITH EXECUTE AS CALLER
    AS
    BEGIN
    
    SET Context_Info 0x55555;
    with spd_toplamlar as(
    	Select SiparisDT_FID,SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))Toplam
    	From FATURADT
    	Group By SiparisDT_FID
    )
    
    UPDATE SIPARISDT
    SET SIPARISDT.KARSILANAN = spd_t.Toplam / SIPARISDT.REFCARP,
    DURUMKODU = (case
    			when (spd_t.Toplam) >= Coalesce(GIRENMIKTAR,0) + Coalesce(CIKANMIKTAR,0) then 'SP_Karsilandi'
    			else
    			(case when DURUMKODU = 'SP_Karsilandi' then 'SP_Bekliyor' else DURUMKODU end)
    			end)
    From SIPARISDT
    Left JOIN spd_toplamlar spd_t on SiparisDT_ID = spd_t.SiparisDT_FID;
    
    with sp_topa as (
    	Select Siparis_FID, sum(KALAN)t_kalan from SIPARISDT
    	where (DURUMKODU <> 'SP_Tamamlandi') and (DURUMKODU <> 'SP_IptalEdildi')
    	Group By Siparis_FID
    	)
    
    	UPDATE s
    	SET DURUMKODU = (case
    					when t_kalan <= 0 then 'SP_Karsilandi'
    					else (case when DURUMKODU = 'SP_Karsilandi' then 'SP_Bekliyor' else DURUMKODU end)
    					end)
    	FROM SIPARIS s
    	Left Join sp_topa sp_t on sp_t.Siparis_FID = s.Siparis_ID
    	where (DURUMKODU <> 'SP_Tamamlandi') and (DURUMKODU <> 'SP_IptalEdildi')
    
    SET Context_Info 0x44444;
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 913631f7f7)"

    ````sql
    
    
    CREATE PROCEDURE [dbo].[SP$BakimSiparisKalanlariniAyarla]
    WITH EXECUTE AS CALLER
    AS
    BEGIN
    
    UPDATE SIPARISDT
    SET SIPARISDT.KARSILANAN = KSP.Toplam / SIPARISDT.REFCARP
    From SIPARISDT
    Left JOIN View_KarsilananSiparisToplamlari KSP on SiparisDT_ID = KSP.SiparisDT_FID;
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimSiparisKalanlariniAyarla.md`</small>
