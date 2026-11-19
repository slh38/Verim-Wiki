# FN$DonemselBilanco

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Ay numarasına kadar (MONTH(TARIH) <= @Ay) MUHFISIDT toplamlarını 3 haneli ana hesaba göre bilanço tablosu olarak döner (TABLODURUMU 'B' → borç, 'A' → alacak bakiyesi). Yıl filtresi yok: birden çok yıllık veri karışır. Muhasebe fişi olmadığından her yerde boş sonuç.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Ay` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `HESAPKODU` | varchar(3) | ✓ |  |
| 2 | `BORC` | decimal(38,6) | ✓ |  |
| 3 | `ALACAK` | decimal(38,6) | ✓ |  |
| 4 | `TABLOTUTARI` | decimal(38,6) | ✓ |  |
| 5 | `TABLODURUMU` | varchar(2) | ✓ |  |
| 6 | `SEVIYE` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `HESAPKODU, SEVIYE, TABLODURUMU`
- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ALACAK, BORC, HESAPKODU, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0c0231d649)"

    ````sql
    
    
    
    CREATE FUNCTION [FN$DonemselBilanco](@Ay INT)
    RETURNS TABLE
    AS
    RETURN
    
    select SUBSTRING(MUHFISIDT.HESAPKODU,1,3)HESAPKODU,Coalesce(SUM(MUHFISIDT.BORC),0)BORC,Coalesce(SUM(MUHFISIDT.ALACAK),0)ALACAK,
    (Case when Coalesce(SUM(MUHFISIDT.BORC),0)-Coalesce(SUM(MUHFISIDT.ALACAK),0) > 0 then Coalesce(SUM(MUHFISIDT.BORC),0)-Coalesce(SUM(MUHFISIDT.ALACAK),0)
    else NULL end) TABLOTUTARI,HESAPPLANI.TABLODURUMU,HESAPPLANI.SEVIYE
    from MUHFISIDT
    LEFT JOIN HESAPPLANI
    ON SUBSTRING(MUHFISIDT.HESAPKODU,1,3) = HESAPPLANI.HESAPKODU
    where MONTH(TARIH) <= @Ay and TABLODURUMU = 'B'
    GROUP BY SUBSTRING(MUHFISIDT.HESAPKODU,1,3),HESAPPLANI.TABLODURUMU,HESAPPLANI.SEVIYE
    
    UNION
    
    select SUBSTRING(MUHFISIDT.HESAPKODU,1,3)HESAPKODU,Coalesce(SUM(MUHFISIDT.BORC),0)BORC,Coalesce(SUM(MUHFISIDT.ALACAK),0)ALACAK,
    (Case when Coalesce(SUM(MUHFISIDT.ALACAK),0)-Coalesce(SUM(MUHFISIDT.BORC),0) > 0 then Coalesce(SUM(MUHFISIDT.ALACAK),0)-Coalesce(SUM(MUHFISIDT.BORC),0)
    else NULL end) TABLOTUTARI,HESAPPLANI.TABLODURUMU,HESAPPLANI.SEVIYE
    from MUHFISIDT
    LEFT JOIN HESAPPLANI
    ON SUBSTRING(MUHFISIDT.HESAPKODU,1,3) = HESAPPLANI.HESAPKODU
    where MONTH(TARIH) <= @Ay and TABLODURUMU = 'A'
    GROUP BY SUBSTRING(MUHFISIDT.HESAPKODU,1,3),HESAPPLANI.TABLODURUMU,HESAPPLANI.SEVIYE
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DonemselBilanco.md`</small>
