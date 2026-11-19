# View_Siparis_UretimRecete

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırlarının üretim reçetesi ihtiyaçları (hangi siparişin hangi reçete bileşenlerini gerektirdiği).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SiparisDT_ID` | int | ✓ |  |
| 2 | `Uretim_FID` | int | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 5 | `CariKart_FID` | int | ✓ |  |
| 6 | `BARKOD` | varchar(30) | ✓ |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 8 | `ANAMAMULADI` | varchar(100) / varchar(50) | ✓ |  |
| 9 | `Uretim_StokKart_FID` | int | ✓ |  |
| 10 | `UretimRct_ID` | int | ✓ |  |
| 11 | `UretimRct_FID` | int | ✓ |  |
| 12 | `HAMSTOKKODU` | varchar(30) | ✓ |  |
| 13 | `HAMSTOKADI` | varchar(100) / varchar(50) | ✓ |  |
| 14 | `REFCARP` | decimal(18,6) | ✓ |  |
| 15 | `Inisiyatif` | bit | ✓ |  |
| 16 | `DetaySatir` | varchar(1) | ✓ |  |
| 17 | `Detay_Barkod` | varchar(30) | ✓ |  |
| 18 | `Detay_UrunAdi` | varchar(100) / varchar(50) | ✓ |  |
| 19 | `Hammadde_Miktari` | decimal(18,6) | ✓ |  |
| 20 | `Hammadde_Kodu` | varchar(30) | ✓ |  |
| 21 | `Hammadde_Birimi` | varchar(10) | ✓ |  |
| 22 | `STOKADI` | varchar(100) | ✓ |  |
| 23 | `STOKKODU` | varchar(30) | ✓ |  |
| 24 | `GRUBU` | varchar(30) / varchar(50) | ✓ |  |
| 25 | `OZELKOD1` | varchar(30) / varchar(50) | ✓ |  |
| 26 | `OZELKOD2` | varchar(30) / varchar(50) | ✓ |  |
| 27 | `OZELKOD3` | varchar(30) / varchar(50) | ✓ |  |
| 28 | `OZELKOD4` | varchar(30) / varchar(50) | ✓ |  |
| 29 | `OZELKOD5` | varchar(30) / varchar(50) | ✓ |  |
| 30 | `BELGENO` | varchar(10) / varchar(20) | ✓ |  |
| 31 | `Siparis_Ozelkod` | varchar(30) / varchar(50) |  |  |
| 32 | `ISLEMTARIHI` | datetime | ✓ |  |
| 33 | `TESLIMTARIHI` | datetime | ✓ |  |
| 34 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 35 | `DURUMKODU` | varchar(25) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, BARKOD, CariKart_FID, DURUMKODU, ISLEMKODU, ISLEMTARIHI, MIKTARI, SiparisDT_ID, Siparis_FID, StokKart_FID, TESLIMTARIHI, Uretim_FID`
- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `ANAMAMULADI, StokKart_FID, UretimRct_ID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `BIRIMI, DetaySatir, HAMSTOKADI, HAMSTOKKODU, Inisiyatif, MIKTARI, REFCARP, UretimRctDT_ID, UretimRct_FID`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) — kolonlar: `BARKODU, BIRIMI, HAMSTOKADI, HAMSTOKKODU, MIKTARI, UretimRctDT_FID`
- [View_SIPARIS](../viewler/View_SIPARIS.md) — kolonlar: `BELGENO, OZELKOD, Siparis_ID`
- [View_STOKKART](../viewler/View_STOKKART.md) — kolonlar: `Grubu, OZELKOD1, OZELKOD2, OZELKOD3, OZELKOD4, OZELKOD5, STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 88da3d608d)"

    ````sql
    
    
    
    CREATE VIEW dbo.[View_Siparis_UretimRecete]
    AS
    SELECT     dbo.SIPARISDT.SiparisDT_ID, dbo.SIPARISDT.Uretim_FID,dbo.SIPARISDT.StokKart_FID,dbo.SIPARISDT.MIKTARI,dbo.SIPARISDT.CariKart_FID, dbo.SIPARISDT.BARKOD, dbo.SIPARISDT.ACIKLAMA, dbo.URETIMRCT.ANAMAMULADI,
                          dbo.URETIMRCT.StokKart_FID AS Uretim_StokKart_FID, dbo.URETIMRCT.UretimRct_ID, dbo.URETIMRCTDT.UretimRct_FID, dbo.URETIMRCTDT.HAMSTOKKODU,
                          dbo.URETIMRCTDT.HAMSTOKADI,dbo.URETIMRCTDT.REFCARP,dbo.URETIMRCTDT.Inisiyatif, dbo.URETIMRCTDT.DetaySatir, (CASE URETIMRCTDT.DetaySatir WHEN '+' THEN
                              (SELECT     URETIMRCTDTDT.BARKODU
                                FROM          URETIMRCTDTDT
                                WHERE      URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID) END) AS Detay_Barkod,
                          (CASE URETIMRCTDT.DetaySatir WHEN '+' THEN (CASE ISNULL
                              ((SELECT     URETIMRCTDTDT.HAMSTOKADI
                                  FROM         URETIMRCTDTDT
                                  WHERE     URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID), '')
                          WHEN '' THEN URETIMRCTDT.HAMSTOKADI ELSE
                              (SELECT     URETIMRCTDTDT.HAMSTOKADI
                                FROM          URETIMRCTDTDT
                                WHERE      URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID) END)
                          ELSE URETIMRCTDT.HAMSTOKADI END) AS Detay_UrunAdi,
                           (CASE URETIMRCTDT.DetaySatir WHEN '+' THEN (CASE ISNULL
                              ((SELECT     URETIMRCTDTDT.MIKTARI
                                  FROM         URETIMRCTDTDT
                                  WHERE     URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID), 0)
                          WHEN 0 THEN URETIMRCTDT.MIKTARI ELSE
                              (SELECT     URETIMRCTDTDT.MIKTARI
                                FROM          URETIMRCTDTDT
                                WHERE      URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID) END)
                          ELSE URETIMRCTDT.MIKTARI END) AS Hammadde_Miktari,
                          (CASE URETIMRCTDT.DetaySatir WHEN '+' THEN (CASE ISNULL
                              ((SELECT     URETIMRCTDTDT.HAMSTOKKODU
                                                  FROM         URETIMRCTDTDT
                                  WHERE     URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID), '')
                          WHEN '' THEN URETIMRCTDT.HAMSTOKKODU ELSE
                              (SELECT     URETIMRCTDTDT.HAMSTOKKODU
                                FROM          URETIMRCTDTDT
                                WHERE      URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID) END)
                          ELSE URETIMRCTDT.HAMSTOKKODU END) AS Hammadde_Kodu,
                          (CASE URETIMRCTDT.DetaySatir WHEN '+' THEN (CASE ISNULL
                              ((SELECT     URETIMRCTDTDT.BIRIMI
                                                  FROM         URETIMRCTDTDT
                                  WHERE     URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID), '')
                          WHEN '' THEN URETIMRCTDT.BIRIMI ELSE
                              (SELECT     URETIMRCTDTDT.BIRIMI
                                FROM          URETIMRCTDTDT
                                WHERE      URETIMRCTDTDT.BARKODU = SIPARISDT.BARKOD AND URETIMRCTDTDT.UretimRctDT_FID = URETIMRCTDT.UretimRctDT_ID) END)
                          ELSE URETIMRCTDT.BIRIMI END) AS Hammadde_Birimi,
                          View_STOKKART.STOKADI,View_STOKKart.STOKKODU,View_STOKKArt.GRUBU,View_STOkkart.OZELKOD1,View_STOkkart.OZELKOD2,View_STOkkart.OZELKOD3,
                          View_STOkkart.OZELKOD4,View_STOkkart.OZELKOD5,View_SIPARIS.BELGENO,View_SIPARIS.OZELKOD as Siparis_Ozelkod,SIPARISDT.ISLEMTARIHI,SIPARISDT.TESLIMTARIHI,SIPARISDT.ISLEMKODU,SIPARISDT.DURUMKODU
    FROM         dbo.SIPARISDT RIGHT OUTER JOIN
                          dbo.URETIMRCT ON dbo.SIPARISDT.StokKart_FID = dbo.URETIMRCT.StokKart_FID RIGHT OUTER JOIN
                          dbo.URETIMRCTDT ON dbo.URETIMRCT.UretimRct_ID = dbo.URETIMRCTDT.UretimRct_FID
                          RIGHT Outer JOIN
                          dbo.View_STOKKART on dbo.View_STOKKART.StokKart_ID=dbo.SIPARISDT.StokKart_FID
                          RIGHT Outer JOIN
                          dbo.View_SIPARIS on dbo.View_SIPARIS.Siparis_ID=dbo.SIPARISDT.Siparis_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_Siparis_UretimRecete.md`</small>
