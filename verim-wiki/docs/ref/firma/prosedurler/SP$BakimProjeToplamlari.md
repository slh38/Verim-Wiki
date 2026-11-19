# SP$BakimProjeToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> PROJE toplamlarını BAGLIPROJEDT'den yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [PROJE](../tablolar/PROJE.md) — kolonlar: `ToplamAlacak, ToplamBorc`

## Okuduğu tablolar / view'lar

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Proje_FID, TLAlacak, TLBorc`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9f44087afa)"

    ````sql
    
    
    
    CREATE PROC [SP$BakimProjeToplamlari]
    AS
    
    BEGIN
    
    with Toplamlar as (Select Proje_FID,SUM(TLBorc)Borc, SUM(TLAlacak)Alacak from BAGLIPROJEDT
    Group by Proje_FID)
    Update PROJE
    Set ToplamBorc = Toplamlar.Borc,ToplamAlacak = Toplamlar.Alacak
    from PROJE P
    left join Toplamlar on Proje_FID = P.Proje_ID
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimProjeToplamlari.md`</small>
