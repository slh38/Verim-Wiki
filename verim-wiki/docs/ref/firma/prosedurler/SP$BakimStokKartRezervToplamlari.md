# SP$BakimStokKartRezervToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> STOKKART rezerv toplamlarını yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BEKLENENSIPARIS, REZERVMIKAR, Upt_Flg`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, ISLEMKODU, KALAN, REFCARP, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6327cedf5e)"

    ````sql
    
    
    CREATE PROC [SP$BakimStokKartRezervToplamlari]
    AS
    
    BEGIN
    
    DECLARE @toplamKalanMiktar	DECIMAL(18,6),
    		@toplamKalanMiktar2	DECIMAL(18,6),
    		@StokKart_ID	int
    
    DECLARE STOKKARTLARI CURSOR FOR SELECT StokKart_ID FROM STOKKART
    OPEN STOKKARTLARI
    FETCH NEXT FROM STOKKARTLARI INTO @StokKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SELECT @toplamKalanMiktar = SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    	FROM    SIPARISDT
    	WHERE  (SIPARISDT.ISLEMKODU = 'SP_AlinanSiparis')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    			AND (SIPARISDT.StokKart_FID = @StokKart_ID)
    			AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    			AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi');
    
    	SELECT @toplamKalanMiktar2 = SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    	FROM    SIPARISDT
    	WHERE  (SIPARISDT.ISLEMKODU = 'SP_VerilenSiparis')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    			AND (SIPARISDT.StokKart_FID = @StokKart_ID)
    			AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    			AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    			AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi');
    
    	UPDATE STOKKART SET REZERVMIKAR = COALESCE(@toplamKalanMiktar, 0),
    			BEKLENENSIPARIS = COALESCE(@toplamKalanMiktar2, 0),
    			Upt_Flg = 1
    		WHERE StokKart_ID = @StokKart_ID AND (Upt_Flg = 1)
    
    	UPDATE STOKKART SET REZERVMIKAR = COALESCE(@toplamKalanMiktar, 0),
    			BEKLENENSIPARIS = COALESCE(@toplamKalanMiktar2, 0),
    			Upt_Flg = 2
    		WHERE StokKart_ID = @StokKart_ID AND (Upt_Flg = 2)
    
    	FETCH NEXT FROM STOKKARTLARI INTO @StokKart_ID
    END
    CLOSE STOKKARTLARI
    DEALLOCATE STOKKARTLARI
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimStokKartRezervToplamlari.md`</small>
