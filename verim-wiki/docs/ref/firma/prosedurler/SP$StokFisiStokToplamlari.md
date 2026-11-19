# SP$StokFisiStokToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Fişteki stokların GIREN/CIKAN, alış miktarı, döviz maliyeti, konsinye ve kalite toplamlarını tüm FATURADT + STOKFISIDT hareketlerinden yeniden hesaplar. Eski sürüm (V1) UNION yüzünden aynı hareketleri tek sayar; V8 sürümü düzeltilmiş ve depo transferini işler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokfisi_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AlinanKonsinye, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Kalite, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, FaturaDT_ID, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ISLEMKODU, StokFisi_ID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, MIKTARI, REFCARP, StokFisiDT_ID, StokFisi_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | **yok** | |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | B | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — Sip·V1  (hash 5845aa238a)"

    ````sql
    
    CREATE PROC [dbo].[SP$StokFisiStokToplamlari]
    (
    	@stokfisi_ID int
    )
    AS
    
    BEGIN
    
    
    with stoklist as (select StokKart_FID from STOKFISIDT where StokKart_FID is not null AND StokFisi_FID = @stokfisi_ID)
    			,stokhareket as
    				(Select ISLEMKODU,StokKart_FID,ISLEMTARIHI,MIKTARI,REFCARP,GIRENMIKTAR,CIKANMIKTAR,DVZBIRIMFIYAT,DVZTOPLAMMALIYET,Kalite from FATURADT Where StokKart_FID in (Select StokKart_FID from stoklist)
    				UNION
    				Select ISLEMKODU,StokKart_FID,ISLEMTARIHI,MIKTARI,REFCARP,GIRENMIKTAR,CIKANMIKTAR,DVZBIRIMFIYAT,DVZTOPLAMMALIYET,null from STOKFISIDT Where StokKart_FID in (Select StokKart_FID from stoklist)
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
    	WHERE StokKart_ID in(Select StokKart_FID from stoklist)
    
    END
    
    
    ````

??? note "Sürüm B — Topt·V8  (hash c184a1f5c9)"

    ````sql
    
    CREATE PROC [dbo].[SP$StokFisiStokToplamlari]
    (
    	@stokfisi_ID int
    )
    AS
    
    BEGIN
    
    
    with stoklist as (select StokKart_FID from STOKFISIDT where StokKart_FID is not null AND StokFisi_FID = @stokfisi_ID)
    			,stokhareket as
    				(Select 'F' AS Tip,FaturaDT_ID, ISLEMKODU,StokKart_FID,ISLEMTARIHI,MIKTARI,REFCARP,GIRENMIKTAR,CIKANMIKTAR,DVZBIRIMFIYAT,DVZTOPLAMMALIYET,Kalite from FATURADT Where StokKart_FID in (Select StokKart_FID from stoklist)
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
    
    	IF EXISTS(Select StokFisi_ID From STOKFISI Where StokFisi_ID = @stokfisi_ID and ISLEMKODU = 'ST_DepoTransferi')
    	exec SP$DepoTransferiSatirlari @stokfisi_ID
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$StokFisiStokToplamlari.md`</small>
