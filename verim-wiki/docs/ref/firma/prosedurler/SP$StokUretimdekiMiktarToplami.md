# SP$StokUretimdekiMiktarToplami

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğun üretimi süren miktarını (STOKKART.UretimiSuren) hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokkart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `UretimdeSarf, UretimiSuren`

## Okuduğu tablolar / view'lar

- [URETIM](../tablolar/URETIM.md) — kolonlar: `DurumKodu, GirisStokFisi_FID, REFCARPAN, StokKart_FID, URETIMREFERANSI, Uretim_ID`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `MIKTARI, StokKart_FID, Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_UretimDT_After_Delete](../triggerlar/TGR_UretimDT_After_Delete.md), [TGR_UretimDT_After_Insert](../triggerlar/TGR_UretimDT_After_Insert.md), [TGR_UretimDT_After_Update](../triggerlar/TGR_UretimDT_After_Update.md), [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md), [TGR_Uretim_After_Update](../triggerlar/TGR_Uretim_After_Update.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3e2acdef8d)"

    ````sql
    
    CREATE PROC [SP$StokUretimdekiMiktarToplami]
    (
    	@stokkart_ID int
    )
    AS
    BEGIN
    
    UPDATE STOKKART
    	set UretimiSuren = (Select sum(URETIMREFERANSI) from URETIM Where
    			StokKart_FID = @stokkart_ID
    			and (GirisStokFisi_FID is null or GirisStokFisi_FID = 0)
    			and (DurumKodu <> 'Planlaniyor' and DurumKodu <> 'OnayBekliyor' and DurumKodu <> 'IptalEdildi')),
    		UretimdeSarf = (Select sum(MIKTARI * Coalesce(REFCARPAN,1)) from URETIMDT UD left join URETIM U on Uretim_ID = Uretim_FID Where
    			UD.StokKart_FID = @stokkart_ID
    			and (U.GirisStokFisi_FID is null or U.GirisStokFisi_FID = 0)
    			and (U.DurumKodu <> 'Planlaniyor' and U.DurumKodu <> 'OnayBekliyor' and U.DurumKodu <> 'IptalEdildi'))
    	Where StokKart_ID = @stokkart_ID
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$StokUretimdekiMiktarToplami.md`</small>
