# SP$DegisenStokFisiStokToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> DEGISENSATIR kuyruğundaki stoklar için stok fişi kaynaklı toplamları yeniden yazar ve kuyruğu siler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEGISENSATIR](../tablolar/DEGISENSATIR.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AlinanKonsinye, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Kalite, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, FaturaDT_ID, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, MIKTARI, REFCARP, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 36b09d444c)"

    ````sql
    
    CREATE PROC [dbo].[SP$DegisenStokFisiStokToplamlari]
    AS
    
    BEGIN
    
    
    with stoklist as (select StokKart_FID from DEGISENSATIR)
    			,stokhareket as
    				(Select 'F' AS Tip,FaturaDT_ID,ISLEMKODU,StokKart_FID,ISLEMTARIHI,MIKTARI,REFCARP,GIRENMIKTAR,CIKANMIKTAR,DVZBIRIMFIYAT,DVZTOPLAMMALIYET,Kalite from FATURADT Where StokKart_FID in (Select StokKart_FID from stoklist)
    				UNION
    				Select 'S',StokFisiDT_ID,ISLEMKODU,StokKart_FID,ISLEMTARIHI,MIKTARI,REFCARP,GIRENMIKTAR,CIKANMIKTAR,DVZBIRIMFIYAT,DVZTOPLAMMALIYET,null from STOKFISIDT Where StokKart_FID in (Select StokKart_FID from stoklist)
    				and ISLEMKODU <> 'ST_DepoTransferi')
    			,stoktoplamlari as
    				(Select StokKart_FID,sum(GIRENMIKTAR)Giren,sum(CIKANMIKTAR)Cikan from stokhareket group by StokKart_FID)
    			,alislar as
    				(Select StokKart_FID,sum(GIRENMIKTAR)Giren from stokhareket where ISLEMKODU <> 'FT_SatisIade' group by StokKart_FID)
    			,dovizmaliyet as
    				(Select StokKart_FID,sum(DVZTOPLAMMALIYET)DovizTM from stokhareket where ISLEMKODU in('FT_Alis','FT_AlisIK','FT_Mustahsil') group by StokKart_FID)
    			,a_konsinye as
    				(Select StokKart_FID,sum(GIRENMIKTAR)AlinanKonsinye FROM stokhareket where ISLEMKODU in('IR_KonsinyeGiris','IR_EmanetGiris') group by StokKart_FID)
    			,v_konsinye as
    				(Select StokKart_FID,sum(GIRENMIKTAR)VerilenKonsinye FROM stokhareket where ISLEMKODU in('IR_KonsinyeCikis','IR_EmanetCikis') group by StokKart_FID)
    			,kalite as
    				(SELECT StokKart_FID,SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0))) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) Kalite
    							FROM stokhareket WHERE (IslemKodu LIKE '%IR_Emanet%') group by StokKart_FID)
    	UPDATE STOKKART
    			SET GIREN =	st.Giren,
    				CIKAN =	st.Cikan,
    				AlisMiktari	= a.Giren,
    				DovizToplamMaliyet	= d_m.DovizTM,
    				AlinanKonsinye		= a_k.AlinanKonsinye,
    				VerilenKonsinye		= v_k.VerilenKonsinye,
    				Kalite = k.Kalite
    	FROM STOKKART
    	LEFT JOIN stoktoplamlari st on st.StokKart_FID = StokKart_ID
    	LEFT JOIN alislar a on a.StokKart_FID = StokKart_ID
    	LEFT JOIN dovizmaliyet d_m on d_m.StokKart_FID = StokKart_ID
    	LEFT JOIN a_konsinye a_k on a_k.StokKart_FID = StokKart_ID
    	LEFT JOIN v_konsinye v_k ON v_k.StokKart_FID = StokKart_ID
    	LEFT JOIN kalite k on k.StokKart_FID = StokKart_ID
    	WHERE StokKart_ID in(Select StokKart_FID from stoklist);
    
    	DELETE DEGISENSATIR
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$DegisenStokFisiStokToplamlari.md`</small>
