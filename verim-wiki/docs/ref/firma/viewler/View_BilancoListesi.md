# View_BilancoListesi

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> HESAPPLANI'den bilanço listesi: TABLODURUMU 'B' hesaplarda BORCBAKIYE, 'A' hesaplarda ALACAKBAKIYE (TABLOTUTARI). TABLODURUMU NULL olan hesaplar (Altın/V8'de 251'i) listeye girmez.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `HESAPKODU` | varchar(30) |  |  |
| 2 | `TABLOTUTARI` | decimal(19,6) | ✓ |  |
| 3 | `TABLODURUMU` | varchar(2) | ✓ |  |
| 4 | `SEVIYE` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `ALACAKBAKIYE, BORCBAKIYE, HESAPKODU, SEVIYE, TABLODURUMU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 202d212e7e)"

    ````sql
    
    
    create VIEW [View_BilancoListesi]
    AS
    Select HESAPKODU,BORCBAKIYE as TABLOTUTARI,TABLODURUMU,SEVIYE From HESAPPLANI
    where TABLODURUMU = 'B'
    UNION
    Select HESAPKODU,ALACAKBAKIYE,TABLODURUMU,SEVIYE From HESAPPLANI
    where TABLODURUMU = 'A'
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BilancoListesi.md`</small>
