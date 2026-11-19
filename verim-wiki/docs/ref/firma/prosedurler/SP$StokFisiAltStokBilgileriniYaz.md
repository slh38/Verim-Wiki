# SP$StokFisiAltStokBilgileriniYaz

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stok fişinin varyant (ALTSTOK) satırlarını UUID üzerinden STOKFISIDT'ye bağlar ve giren/çıkan miktarı düzeltir. SP$FisStokToplamlari çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokfisi_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStokSiparis_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, StokFisiDT_FID, StokFisiDT_UUID, StokFisi_FID, StokFisi_UUID, StokKart_FID`

## Okuduğu tablolar / view'lar

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Depolar_FID2, GC_Tipi, ISLEMKODU, StokFisi_ID, StokFisi_UUID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `BIRIMI, Depolar_FID, GC_Tipi, LOKASYON, REFCARP, StokFisiDT_ID, StokFisiDT_UUID, StokFisi_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1634dd21ef)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$StokFisiAltStokBilgileriniYaz]
    (
    	@stokfisi_ID int
    )
    AS
    
    DECLARE
    	@stokfisi_UUID varchar(50),
    	@realIslemKodu varchar(30),
    	@Depolar_FID2 int,
    	@insertedGC_Tipi int;
    
    SELECT  @stokfisi_UUID = StokFisi_UUID from STOKFISI WHERE StokFisi_ID = @stokfisi_ID
    
    IF NOT EXISTS (Select AltStok_ID from ALTSTOK Where StokFisi_UUID = @stokfisi_UUID)
    SET @stokfisi_UUID = ''
    
    BEGIN
    
    SET Context_Info 0x55555;
    
    	IF Coalesce(@stokfisi_UUID,'') <> ''
    	BEGIN
    
    	UPDATE ALTSTOK
    	SET
    	StokFisiDT_FID = S.StokFisiDT_ID,
    	StokFisi_FID = S.StokFisi_FID,
    	StokKart_FID = S.StokKart_FID,
    	BIRIMI = S.BIRIMI,
    	Depolar_FID = S.Depolar_FID,
    	LOKASYON = S.LOKASYON,
    	REFCARP = S.REFCARP,
    	GIRENMIKTAR		= (case when (S.GC_Tipi = 1) then coalesce(A.MIKTARI,(0))*coalesce(S.REFCARP ,(0)) else NULL end),
    	CIKANMIKTAR		= (case when (S.GC_Tipi = 2) then coalesce(A.MIKTARI,(0))*coalesce(S.REFCARP,(0)) else NULL end)
    	FROM ALTSTOK A
    	LEFT JOIN STOKFISIDT S ON S.StokFisiDT_UUID = A.StokFisiDT_UUID
    	WHERE A.StokFisi_UUID = @stokfisi_UUID and A.KarsiAltStok_FID is null and
    	(Coalesce(A.StokFisi_FID,0) <> Coalesce(S.StokFisi_FID,0)
    	or coalesce(A.GIRENMIKTAR,0) + coalesce(A.CIKANMIKTAR,0) <> coalesce(A.MIKTARI,0) * coalesce(A.REFCARP,0)
    	)
    	END
    
    	Select	@realIslemKodu = ISLEMKODU,
    			@Depolar_FID2 = Depolar_FID2,
    			@insertedGC_Tipi = GC_Tipi
    			From STOKFISI Where StokFisi_ID = @stokfisi_ID
    
    	IF @realIslemKodu = 'ST_DepoTransferi'
    	BEGIN
    
    		UPDATE A
    		SET MIKTARI			= A2.MIKTARI,
    			GIRENMIKTAR		= A2.CIKANMIKTAR,
    			BIRIMI			= A2.BIRIMI,
    			REFCARP			= A2.REFCARP
    		FROM ALTSTOK A
    		LEFT JOIN ALTSTOK A2 on A2.AltStok_ID = A.KarsiAltStok_FID
    		WHERE (A.KarsiAltStok_FID is not null and A2.StokFisi_FID = @stokfisi_ID);
    
    
    		INSERT INTO ALTSTOK (KarsiAltStok_FID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, StokFisi_FID, StokFisiDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID,
    					LOKASYON, GC_tipi ,AltStokSablonu_FID, AltStokSiparis_FID, REFCARP, BoyutAdresi,GIRENMIKTAR, StokFisi_UUID,StokFisiDT_UUID
    							)
    		SELECT	AltStok_ID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, StokFisi_FID, StokFisiDT_FID, StokKart_FID, MIKTARI, BIRIMI, @Depolar_FID2,
    				LOKASYON, 1, AltStokSablonu_FID, AltStokSiparis_FID, REFCARP, BoyutAdresi,CIKANMIKTAR, StokFisi_UUID,StokFisiDT_UUID
    		FROM ALTSTOK
    		WHERE KarsiAltStok_FID is null and StokFisi_FID = @stokfisi_ID
    		and AltStok_ID not in(Select Coalesce(KarsiAltStok_FID,0) From ALTSTOK WHERE StokFisi_FID = @stokfisi_ID)
    
    	END;
    
    
    SET Context_Info 0x44444;
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$StokFisiAltStokBilgileriniYaz.md`</small>
