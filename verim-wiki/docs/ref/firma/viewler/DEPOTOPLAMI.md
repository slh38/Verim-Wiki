# DEPOTOPLAMI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Stok × depo giren/çıkan/mevcut ve maliyet. Yalnız FATURADT'yi okur (stok fişleri — sayım, transfer, üretim — dahil değil) ve miktarı numeric'e (ondalıksız) çevirir; Kg gibi kesirli stoklarda yuvarlar. Kullanmayın.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `Depolar_FID` | int | ✓ |  |
| 3 | `TOPLAM_GIREN` | decimal(38,6) | ✓ |  |
| 4 | `TOPLAM_CIKAN` | decimal(38,6) | ✓ |  |
| 5 | `STOKADI` | varchar(100) | ✓ |  |
| 6 | `STOKKODU` | varchar(30) | ✓ |  |
| 7 | `BIRIMI` | varchar(10) | ✓ |  |
| 8 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 9 | `MEVCUT` | numeric(19,0) | ✓ |  |
| 10 | `TOPLAMMALIYET` | numeric(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, BIRIMA, STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d45a2cbbea)"

    ````sql
    
    
    
    CREATE VIEW dbo.[DEPOTOPLAMI]
    AS
    
    SELECT F.StokKart_FID, F.Depolar_FID, SUM(F.GIRENMIKTAR)TOPLAM_GIREN, SUM(F.CIKANMIKTAR)TOPLAM_CIKAN, S.STOKADI AS STOKADI, S.STOKKODU AS STOKKODU, S.BIRIMA AS BIRIMI, S.ALISFIYATI AS BIRIMMALIYET,
    (Cast(SUM(F.GIRENMIKTAR) as numeric) - Cast(SUM(F.CIKANMIKTAR) as numeric))MEVCUT,((Cast(SUM(F.GIRENMIKTAR) as numeric) - Cast(SUM(F.CIKANMIKTAR) as numeric))*S.ALISFIYATI) AS TOPLAMMALIYET
    FROM
        FATURADT F
        INNER JOIN STOKKART S ON (F.StokKart_FID=S.StokKart_ID)
      GROUP BY F.Depolar_FID, F.StokKart_FID, S.STOKADI, S.STOKKODU, S.BIRIMA, S.ALISFIYATI
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOTOPLAMI.md`</small>
