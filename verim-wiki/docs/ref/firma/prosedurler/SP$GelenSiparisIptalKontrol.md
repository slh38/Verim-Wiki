# SP$GelenSiparisIptalKontrol

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Web/pazar yerinden gelen siparişin iptal edilip edilemeyeceğini kontrol eder.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU`

## Okuduğu tablolar / view'lar

- [GELENSIPARIS](../tablolar/GELENSIPARIS.md) — kolonlar: `DURUMKODU, Siparis_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cfdc78af9f)"

    ````sql
    
    CREATE PROC [dbo].[SP$GelenSiparisIptalKontrol]
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DISABLE TRIGGER ALL ON SIPARIS;
    Update SIPARIS
    set DURUMKODU = 'SP_IptalEdildi'
    where Siparis_ID in(
       Select G.Siparis_FID from GELENSIPARIS G
       LEFT JOIN SIPARIS S on Siparis_ID = G.Siparis_FID
       Where G.DURUMKODU = 'SP_IptalEdildi'
       and S.DURUMKODU <> 'SP_IptalEdildi');
    ENABLE TRIGGER ALL ON SIPARIS;
    
    DISABLE TRIGGER ALL ON SIPARISDT;
    Update SIPARISDT
    set DURUMKODU = 'SP_IptalEdildi'
    where Siparis_FID in(
    Select G.Siparis_FID from GELENSIPARIS G
    LEFT JOIN SIPARISDT S on S.Siparis_FID = G.Siparis_FID
    Where G.DURUMKODU = 'SP_IptalEdildi'
    and S.DURUMKODU <> 'SP_IptalEdildi');
    ENABLE TRIGGER ALL ON SIPARISDT
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$GelenSiparisIptalKontrol.md`</small>
