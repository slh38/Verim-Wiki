# SP$SiparisDTRezerveBekleyenToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırlarının rezerve/bekleyen miktar toplamlarını STOKKART'a yansıtır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BEKLENENSIPARIS, REZERVMIKAR`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, ISLEMKODU, KALAN, REFCARP, Siparis_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-04-02 15:02:07 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e02030535b)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$SiparisDTRezerveBekleyenToplamlari]
    (
    	@Siparis_FID int
    )
    AS
    BEGIN
    
    DECLARE @toplamKarsilananMiktar DECIMAL(18,6),
    		@siparisDT_ID2			int;
    
    with T_Rezerve as(
    	SELECT StokKart_FID,SUM(COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))Rezerve
    		FROM SIPARISDT
    		WHERE (DURUMKODU <> 'SP_Karsilandi')
    			AND (ISLEMKODU = 'SP_AlinanSiparis')
    			AND (DURUMKODU <> 'SP_IptalEdildi')
    			AND (DURUMKODU NOT LIKE '%Teklif%')
    			AND (DURUMKODU <> 'SP_OnayBekliyor')
    			AND (DURUMKODU <> 'SP_Karsilandi')
    			AND (DURUMKODU <> 'SP_Tamamlandi')
    			AND (KALAN > 0)
    	AND StokKart_FID in (Select StokKart_FID from SIPARISDT Where Siparis_FID = @Siparis_FID)
    	Group by StokKart_FID
    	),
    	T_Beklenen as(
    	SELECT StokKart_FID,SUM(COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))Beklenen
    		FROM SIPARISDT
    		WHERE (DURUMKODU <> 'SP_Karsilandi')
    			AND (ISLEMKODU = 'SP_VerilenSiparis')
    			AND (DURUMKODU <> 'SP_IptalEdildi')
    			AND (DURUMKODU NOT LIKE '%Teklif%')
    			AND (DURUMKODU <> 'SP_OnayBekliyor')
    			AND (DURUMKODU <> 'SP_Karsilandi')
    			AND (DURUMKODU <> 'SP_Tamamlandi')
    			AND (KALAN > 0)
    	and StokKart_FID in (Select StokKart_FID from SIPARISDT Where Siparis_FID = @Siparis_FID)
    	Group by StokKart_FID
    	)
    
    	Update STOKKART
    	set REZERVMIKAR = Rezerve, BEKLENENSIPARIS = Beklenen
    	From STOKKART
    	left join T_Rezerve on T_Rezerve.StokKart_FID = StokKart_ID
    	left join T_Beklenen on T_Beklenen.StokKart_FID = StokKart_ID
    	where StokKart_ID in(Select StokKart_FID from SIPARISDT Where Siparis_FID = @Siparis_FID)
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SiparisDTRezerveBekleyenToplamlari.md`</small>
