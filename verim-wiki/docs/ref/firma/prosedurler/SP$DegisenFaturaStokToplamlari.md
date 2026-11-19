# SP$DegisenFaturaStokToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> DEGISENSATIR kuyruğundaki tüm stokların toplamlarını FATURADT + STOKFISIDT hareketlerinden yeniden hesaplayıp STOKKART'a yazar, sonra kuyruğu temizler.

## Açıklama

Parametresiz. `FaturaDTAfterUpdate` / `FaturaDTAfterDelete` trigger'larının doldurduğu `DEGISENSATIR` tablosundaki stoklar için `SP$FaturaStokToplamlari` ile aynı hesabı yapar ve `DELETE DEGISENSATIR` ile kuyruğu boşaltır. Periyodik ya da toplu işlem sonrası çağrılması beklenir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEGISENSATIR](../tablolar/DEGISENSATIR.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Kalite, SATISFIYATI, SonHareketTarihi, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, FaturaDT_ID, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, MIKTARI, REFCARP, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:20 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 32942b5c1b)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$DegisenFaturaStokToplamlari]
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
    			,sonsatistarihi as
    				(SELECT StokKart_FID,max(ISLEMTARIHI)sonsatis From stokhareket where ISLEMKODU in('FT_Satis','FT_Ihracat','FT_SatisIK') group by StokKart_FID)
    			,sonalistarihi as
    				(SELECT StokKart_FID,max(ISLEMTARIHI)sonalis From stokhareket where ISLEMKODU in('FT_Alis','FT_AlisIK','FT_Mustahsil') group by StokKart_FID)
    			,sonsatisfiyati as
    				(Select sst.StokKart_FID,max(DVZBIRIMFIYAT)sonfiyat from sonsatistarihi sst
    					left join stokhareket hrk on hrk.StokKart_FID  = sst.StokKart_FID and hrk.ISLEMTARIHI = sonsatis
    					where ISLEMKODU in('FT_Satis','FT_Ihracat','FT_SatisIK') group by sst.StokKart_FID)
    			,sonalisfiyati as
    				(Select sat.StokKart_FID,Coalesce(sum(DVZTOPLAMMALIYET),0)t_maliyet,Coalesce(sum(GIRENMIKTAR),0)t_miktar from sonalistarihi sat
    					left join stokhareket hrk on hrk.StokKart_FID  = sat.StokKart_FID and hrk.ISLEMTARIHI = sonalis
    					where ISLEMKODU in('FT_Alis','FT_AlisIK','FT_Mustahsil') group by sat.StokKart_FID)
    	UPDATE STOKKART
    			SET GIREN =	st.Giren,
    				CIKAN =	st.Cikan,
    				AlisMiktari	= a.Giren,
    				DovizToplamMaliyet	= d_m.DovizTM,
    				AlinanKonsinye		= a_k.AlinanKonsinye,
    				VerilenKonsinye		= v_k.VerilenKonsinye,
    				SonHareketTarihi	= son.sonsatis,
    				SATISFIYATI			= ssf.sonfiyat,
    				ALISFIYATI			= case when saf.t_miktar > 0 then saf.t_maliyet / saf.t_miktar else null end,
    				Kalite = k.Kalite
    	FROM STOKKART
    	LEFT JOIN stoktoplamlari st on st.StokKart_FID = StokKart_ID
    	LEFT JOIN alislar a on a.StokKart_FID = StokKart_ID
    	LEFT JOIN dovizmaliyet d_m on d_m.StokKart_FID = StokKart_ID
    	LEFT JOIN a_konsinye a_k on a_k.StokKart_FID = StokKart_ID
    	LEFT JOIN v_konsinye v_k ON v_k.StokKart_FID = StokKart_ID
    	LEFT JOIN kalite k on k.StokKart_FID = StokKart_ID
    	LEFT JOIN sonsatistarihi son on son.StokKart_FID = StokKart_ID
    	LEFT JOIN sonsatisfiyati ssf on ssf.StokKart_FID = StokKart_ID
    	LEFT JOIN sonalisfiyati saf on saf.StokKart_FID = StokKart_ID
    	WHERE StokKart_ID in(Select StokKart_FID from stoklist);
    
    	DELETE DEGISENSATIR
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$DegisenFaturaStokToplamlari.md`</small>
