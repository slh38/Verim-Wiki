# View_BABS

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Ba-Bs formu için cari bazında fatura toplamları (vergi no, KDV hariç tutar, müstahsil stopajı).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `TARIH` | datetime | ✓ |  |
| 2 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 3 | `borc` | decimal(38,7) | ✓ |  |
| 4 | `STOPAJ` | decimal(18,6) | ✓ |  |
| 5 | `alacak` | decimal(38,7) | ✓ |  |
| 6 | `KDv` | decimal(18,6) | ✓ |  |
| 7 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 8 | `kayit` | int |  |  |
| 9 | `VNO` | varchar(20) | ✓ |  |
| 10 | `CariKart_ID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, VNO`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `BRUTTUTAR, CariKart_FID, DekontIsl_ID, ISLEMKODU, KDV, OzelKod_FID, STOPAJ, TARIH`
- [MUSTAHSIL](../tablolar/MUSTAHSIL.md) — kolonlar: `Fatura_FID, STOPAJ`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [View_FATURA](../viewler/View_FATURA.md) — kolonlar: `ARATOPLAM, CariKart_FID, Fatura_ID, ISLEMTIPI, KDV, NETALACAK, NETBORC, OZELKOD, TARIH, TLALACAK, TLBORC`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-28 19:16:51 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cbdd75aa15)"

    ````sql
    
    
    
    
    
    
    
    CREATE View [View_BABS]
    AS
    SELECT F.TARIH,F.ISLEMTIPI, CASE WHEN F.TLBORC>0 THEN (F.ARATOPLAM*(F.TLBORC/F.NETBORC)) END as borc,M.STOPAJ AS STOPAJ, CASE WHEN F.TLALACAK>0 THEN (F.ARATOPLAM*(F.TLALACAK/F.NETALACAK)) END as alacak, F.KDV as KDv, f.OZELKOD,f.Fatura_ID as kayit,c.VNO,c.CariKart_ID
    FROM
        View_FATURA F
        LEFT JOIN MUSTAHSIL M ON (F.Fatura_ID=M.Fatura_FID)
    	LEFT JOIN CARIKART C ON (F.CariKart_FID=C.CariKart_ID)
        UNION
    SELECT D.TARIH,(SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = D.ISLEMKODU) ) , CASE WHEN D.ISLEMKODU='CR_VerilenSerbestMM' THEN D.BRUTTUTAR ELSE 0 END borc ,D.STOPAJ AS STOPAJ, CASE WHEN D.ISLEMKODU='CR_AlinanSerbestMM' THEN D.BRUTTUTAR ELSE 0 END  as alacak, D.KDV as KDv, (SELECT     OZELKOD
                                FROM          dbo.OZELLIST
                                WHERE      (OzelList_ID = d.OzelKod_FID)) AS OZELKOD,D.DekontISL_ID,c.VNO,c.CariKart_ID
    FROM
        DEKONTISL D
    	LEFT JOIN CARIKART C ON (D.CariKart_FID=C.CariKart_ID)
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BABS.md`</small>
