# View_StokBakim

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok bakım ekranı — kart toplamları ile hareketlerden hesaplanan toplamları yan yana gösterir (tutarsızlık tespiti).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` 🔑 identity | int |  |  |
| 2 | `GIREN` | decimal(38,6) | ✓ |  |
| 3 | `CIKAN` | decimal(38,6) | ✓ |  |
| 4 | `AlinanKonsinye` | decimal(38,6) | ✓ |  |
| 5 | `VerilenKonsinye` | decimal(38,6) | ✓ |  |
| 6 | `AlisMiktari` | decimal(38,6) | ✓ |  |
| 7 | `ALISFIYATI` | decimal(18,6) | ✓ |  |
| 8 | `SATISFIYATI` | decimal(38,20) | ✓ |  |
| 9 | `DovizToplamMaliyet` | decimal(38,6) | ✓ |  |
| 10 | `SonHareketTarihi` | datetime | ✓ |  |
| 11 | `Kalite` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID`
- [View_KonsinyeToplamlari](../viewler/View_KonsinyeToplamlari.md) — kolonlar: `StokKart_FID, ToplamCikan, ToplamGiren`
- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [View_StokToplamlari](../viewler/View_StokToplamlari.md) — kolonlar: `StokKart_FID, ToplamCikan, ToplamGiren`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b222cfca4d)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_StokBakim]
    AS
    Select StokKart_ID,
    	(SELECT ToplamGiren From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID) GIREN,
    	(SELECT ToplamCikan From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID) CIKAN,
    	(SELECT ToplamGiren FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID) AlinanKonsinye,
    	(SELECT ToplamCikan FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID) VerilenKonsinye,
    	(SELECT sum(GIRENMIKTAR) From View_STOKHAREKETLERI_KISA where (StokKart_FID = StokKart_ID) AND (ISLEMKODU <> 'FT_SatisIade')  and (ISLEMKODU<>'ST_DepoTransferi')) AlisMiktari,
    	(SELECT TOP(1) DVZBIRIMMALIYETI
    									FROM View_STOKHAREKETLERI_KISA
    									WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    									( (ISLEMKODU = 'FT_Alis') OR (ISLEMKODU = 'FT_AlisIK') OR
    									(ISLEMKODU = 'FT_Mustahsil') OR
    									(ISLEMKODU = 'ST_Devir') OR
    									(ISLEMKODU = 'ST_MalSayimi') OR
    									(ISLEMKODU = 'ST_UretimGiris'))
    									ORDER BY ISLEMTARIHI DESC) ALISFIYATI,
    	(SELECT TOP(1) DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    									FROM View_STOKHAREKETLERI_KISA
    									WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    									(ISLEMKODU = 'FT_Satis' or ISLEMKODU = 'FT_Ihracat')
    									ORDER BY ISLEMTARIHI DESC) SATISFIYATI,
    	(SELECT SUM(DVZTOPLAMMALIYET)
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND (Coalesce(GIRENMIKTAR,0) > 0) AND
    										((ISLEMKODU = 'FT_Alis') OR (ISLEMKODU = 'FT_AlisIK') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_UretimGiris'))) DovizToplamMaliyet,
    	(SELECT TOP(1) ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    										WHERE StokKart_FID = StokKart_ID AND (ISLEMKODU <> 'ST_DepoTransferi')
    										ORDER BY ISLEMTARIHI DESC) SonHareketTarihi,
    	(SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM View_STOKHAREKETLERI_KISA WHERE (StokKart_FID = StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%')) Kalite
    
    From STOKKART
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_StokBakim.md`</small>
