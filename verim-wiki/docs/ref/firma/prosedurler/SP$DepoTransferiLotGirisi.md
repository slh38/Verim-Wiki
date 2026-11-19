# SP$DepoTransferiLotGirisi

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo transferi fişinde kaynak lot hareketlerinin hedef depo karşılığını (ayna LOTHAREKET, LotHareket_FID) yazar/günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokfisi_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Adedi, CikanAdet, Depolar_FID, FaturaDT_FID, Fatura_FID, GirenAdet, ISLEMKODU, Irsaliye_FID, IslemTarihi, KRS_KONSINYE, Kalite, KarsiLotHareket_FID, Kimlik, KonsinyeFaturaDT_FID, LOKASYON, Lot, LotHareket_FID, Lot_FID, Olcusu, REFCARP, Seviye, SonKullanmaTarihi, SprLotHareket_FID, StokFisiDT_FID, StokFisi_FID, StokKart_FID, Turu, UretimDT_FID, UretimLotHareket_FID, UretimMamul_FID, UretimTarihi, Uretim_FID`

## Okuduğu tablolar / view'lar

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `Depolar_FID, StokFisiDT_FID, StokFisiDT_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:23 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:20 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e5cc9956c3)"

    ````sql
    
    CREATE PROC [dbo].[SP$DepoTransferiLotGirisi]
    (
    	@stokfisi_ID int
    )
    AS
    
    BEGIN
    
    SET Context_Info 0x55555;
    
    UPDATE LH
       SET  Lot_FID=LH_2.Lot_FID,
    		StokKart_FID=LH_2.StokKart_FID,
    		Lot=LH_2.Lot,
    		FaturaDT_FID=LH_2.FaturaDT_FID,
    		StokFisiDT_FID=S.StokFisiDT_ID,
    		Fatura_FID=LH_2.Fatura_FID,
    		Irsaliye_FID=LH_2.Irsaliye_FID,
    		StokFisi_FID=LH_2.StokFisi_FID,
    		Adedi=LH_2.Adedi,
    		Olcusu=LH_2.Olcusu,
    		ISLEMKODU=LH_2.ISLEMKODU,
    		Depolar_FID=S.Depolar_FID,
    		LOKASYON=LH_2.LOKASYON,
    		CikanAdet=LH_2.GirenAdet,
    		GirenAdet=LH_2.CikanAdet,
    		Uretim_FID=LH_2.Uretim_FID,
    		UretimDT_FID=LH_2.UretimDT_FID,
    		UretimMamul_FID=LH_2.UretimMamul_FID,
    		UretimLotHareket_FID=LH_2.UretimLotHareket_FID,
    		SprLotHareket_FID=LH_2.SprLotHareket_FID,
    		Seviye=LH_2.Seviye,
    		KarsiLotHareket_FID=LH_2.KarsiLotHareket_FID,
    		Kalite=LH_2.Kalite,
    		Turu=LH_2.Turu,
    		Kimlik=LH_2.Kimlik,
    		IslemTarihi=LH_2.IslemTarihi,
    		SonKullanmaTarihi=LH_2.SonKullanmaTarihi,
    		UretimTarihi=LH_2.UretimTarihi,
    		KRS_KONSINYE=LH_2.KRS_KONSINYE,
    		KonsinyeFaturaDT_FID=LH_2.KonsinyeFaturaDT_FID,
    		REFCARP=LH_2.REFCARP
    	FROM LOTHAREKET LH
    	LEFT JOIN LOTHAREKET LH_2 ON LH_2.LotHareket_ID = LH.LotHareket_FID
    	LEFT JOIN STOKFISIDT S on S.StokFisiDT_FID = LH_2.StokFisiDT_FID
    	WHERE LH.LotHareket_FID is not null and LH.StokFisi_FID = @stokfisi_ID;
    
    INSERT INTO [dbo].[LOTHAREKET]
               ([LotHareket_FID]
    		   ,[Lot_FID]
               ,[StokKart_FID]
               ,[Lot]
               ,[FaturaDT_FID]
               ,[StokFisiDT_FID]
               ,[Fatura_FID]
               ,[Irsaliye_FID]
               ,[StokFisi_FID]
               ,[Adedi]
               ,[Olcusu]
               ,[ISLEMKODU]
               ,[Depolar_FID]
               ,[LOKASYON]
               ,[GirenAdet]
               ,[CikanAdet]
               ,[Uretim_FID]
               ,[UretimDT_FID]
               ,[UretimMamul_FID]
               ,[UretimLotHareket_FID]
               ,[SprLotHareket_FID]
               ,[Seviye]
               ,[KarsiLotHareket_FID]
               ,[Kalite]
               ,[Turu]
               ,[Kimlik]
               ,[IslemTarihi]
               ,[SonKullanmaTarihi]
               ,[UretimTarihi]
               ,[KRS_KONSINYE]
               ,[KonsinyeFaturaDT_FID]
               ,[REFCARP])
         Select
    		   LH.LotHareket_ID,
               LH.Lot_FID,
               LH.StokKart_FID,
               LH.Lot,
               LH.FaturaDT_FID,
    		   S.StokFisiDT_ID,
               LH.Fatura_FID,
               LH.Irsaliye_FID,
               LH.StokFisi_FID,
               LH.Adedi,
               LH.Olcusu,
               LH.ISLEMKODU,
               S.Depolar_FID,
               LH.LOKASYON,
               LH.CikanAdet,
    		   LH.GirenAdet,
               LH.Uretim_FID,
               LH.UretimDT_FID,
               LH.UretimMamul_FID,
               LH.UretimLotHareket_FID,
               LH.SprLotHareket_FID,
               LH.Seviye,
               LH.KarsiLotHareket_FID,
               LH.Kalite,
               LH.Turu,
               LH.Kimlik,
               LH.IslemTarihi,
               LH.SonKullanmaTarihi,
    		   LH.UretimTarihi,
               LH.KRS_KONSINYE,
    		   LH.KonsinyeFaturaDT_FID,
               LH.REFCARP
    	From LOTHAREKET LH
    	left join STOKFISIDT S on S.StokFisiDT_FID = LH.StokFisiDT_FID
    	Where LH.StokFisi_FID = @stokfisi_ID and LotHareket_FID is null
    	and not Exists (Select LotHareket_ID From LOTHAREKET LH2 Where LH2.LotHareket_FID = LH.LotHareket_ID)
    
    SET Context_Info 0x44444;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$DepoTransferiLotGirisi.md`</small>
