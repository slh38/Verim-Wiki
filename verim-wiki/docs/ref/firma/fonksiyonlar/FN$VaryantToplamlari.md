# FN$VaryantToplamlari

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Belirli bir rowversion'dan sonra değişen stokların varyant mevcutları ve barkodları (pazar yerine artımlı stok gönderimi için).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@verno` | binary(8) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SatirVerNo` | timestamp | ✓ |  |
| 2 | `StokKart_ID` | int |  |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |
| 4 | `StokVaryantKodu` | varchar(92) |  |  |
| 5 | `VaryantKodu` | varchar(61) |  |  |
| 6 | `Adedi` | decimal(38,6) | ✓ |  |
| 7 | `Barkodu` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, KALAN, SiparisDT_FID, StokKart_FID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, ISLEMKODU, SiparisDT_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, STOKKODU, SatirVerNo, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-05 18:20:23 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 542affdf4f)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$VaryantToplamlari](@verno binary(8))
    RETURNS TABLE
    AS
    RETURN
    
    with varyant_toplami as(
    SELECT
        a.StokKart_FID,
        a.BOYUT1_FID,
        a.BOYUT2_FID,
        COALESCE(SUM(a.GIRENMIKTAR), 0) -
        COALESCE(SUM(a.CIKANMIKTAR), 0) AS Adedi
    FROM ALTSTOK a
    INNER JOIN STOKKART s
        ON s.StokKart_ID = a.StokKart_FID
    	where SatirVerNo > @verno
    GROUP BY
        a.StokKart_FID,
        a.BOYUT1_FID,
        a.BOYUT2_FID
    ),
    siparis_toplam as(
    SELECT
        a2.StokKart_FID,
        a2.BOYUT1_FID,
        a2.BOYUT2_FID,
        COALESCE(SUM(a2.KALAN), 0) AS SiparisAdedi
    FROM ALTSTOKSIPARIS a2
    INNER JOIN STOKKART s2 ON s2.StokKart_ID = a2.StokKart_FID
    INNER JOIN SIPARISDT sp on sp.SiparisDT_ID = a2.SiparisDT_FID
    	where sp.DURUMKODU <> 'SP_Karsilandi' and sp.DURUMKODU <> 'SP_Tamamlandi' and sp.DURUMKODU <> 'SP_IptalEdildi' and sp.DURUMKODU <> 'SP_OnayBekliyor'
    	and sp.ISLEMKODU = 'SP_AlinanSiparis'
    	and SatirVerNo > @verno
    GROUP BY
        a2.StokKart_FID,
        a2.BOYUT1_FID,
        a2.BOYUT2_FID
    )
    select S.SatirVerNo,StokKart_ID,STOKKODU,
    CONCAT(STOKKODU,'-',a_s1.Tanim,'-',a_s2.Tanim) as StokVaryantKodu,
    CONCAT(a_s1.Tanim,'-',a_s2.Tanim) as VaryantKodu,
    (Adedi - Coalesce(SiparisAdedi,0)) as Adedi,b.BARKODU as Barkodu
    from STOKKART s
    left join ALTSTOKBOYUT1 a_s1 on a_s1.AltStokSablonu_FID = s.AltStokSablonu_FID
    left join ALTSTOKBOYUT2 a_s2 on a_s2.AltStokSablonu_FID = s.AltStokSablonu_FID
    left join varyant_toplami t on t.StokKart_FID = StokKart_ID and t.BOYUT1_FID = AltStokBoyut1_ID and t.BOYUT2_FID = AltStokBoyut2_ID
    left join BARKOD b on b.StokKart_FID = StokKart_ID and b.BOYUT1_FID = AltStokBoyut1_ID and b.BOYUT2_FID = AltStokBoyut2_ID
    left join siparis_toplam s_t on s_t.StokKart_FID = StokKart_ID and s_t.BOYUT1_FID = AltStokBoyut1_ID and s_t.BOYUT2_FID = AltStokBoyut2_ID
    where S.SatirVerNo > @verno
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$VaryantToplamlari.md`</small>
