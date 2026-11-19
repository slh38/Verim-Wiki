# SP$BakimSiparisBeklenenTopla

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> STOKKART'taki beklenen (verilen sipariş) miktarını açık sipariş satırlarından yeniden toplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `REZERVMIKAR`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, ISLEMKODU, KALAN, REFCARP, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 90aa2d1111)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$BakimSiparisBeklenenTopla]
    AS
    
    BEGIN
    
    SET Context_Info 0x55555;
    
    with AlinanRezerve as(
    SELECT StokKart_FID,sum(KALAN * REFCARP)AlinanSiparis
    FROM dbo.SIPARISDT
    where ISLEMKODU = 'SP_VerilenSiparis'
    		and DURUMKODU <> 'SP_Karsilandi'
    		and DURUMKODU <> 'SP_IptalEdildi'
    		and DURUMKODU <> 'SP_Tamamlandi'
    		and DURUMKODU <> 'SP_OnayBekliyor'
    		AND DURUMKODU NOT LIKE '%Teklif%'
    		AND DURUMKODU <> 'SP_OnayBekliyor'
    Group by StokKart_FID
    Having sum(KALAN) > 0
    )
    	Update STOKKART
    	set REZERVMIKAR = AlinanSiparis
    	From STOKKART
    	left join AlinanRezerve on StokKart_FID = StokKart_ID
    
    SET Context_Info 0x44444;
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimSiparisBeklenenTopla.md`</small>
