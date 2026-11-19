# SP$SGeleniparisIptalEdildi

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Gelen (web) siparişi iptal durumuna alır (adındaki yazım hatası koddadır).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC, Iptal, NETALACAK, NETBORC, TLALACAK, TLBORC`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, CariKart_FID, GIRENMIKTAR, StokKart_FID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-05 18:19:57 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 64b273f28a)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$SGeleniparisIptalEdildi]
    (
    	@Siparis_FID int
    )
    AS
    BEGIN
    
    SET Context_Info 0x55555;
    Update FATURA
    Set Iptal = 1,CariKart_FID = null,NETBORC = null,NETALACAK = null,DOVIZBORC = null,DOVIZALACAK = null,TLBORC = null,TLALACAK = null
    where Fatura_ID in (
    Select Fatura_FID from FATURADT WHERE SiparisDT_FID
    in(Select SiparisDT_ID from SIPARISDT where Siparis_FID = @Siparis_FID))
    SET Context_Info 0x44444;
    
    SET Context_Info 0x55555;
    Update FATURADT
    Set CariKart_FID = null,StokKart_FID = null,GIRENMIKTAR= null,CIKANMIKTAR = null
    WHERE SiparisDT_FID
    in(Select SiparisDT_ID from SIPARISDT where Siparis_FID = @Siparis_FID)
    SET Context_Info 0x44444;
    
    SET Context_Info 0x55555;
    Update ALTSTOK
    SET GIRENMIKTAR = NULL, CIKANMIKTAR = NULL, StokKart_FID = null
    Where Fatura_FID in (Select Fatura_FID from FATURADT WHERE SiparisDT_FID
    in(Select SiparisDT_ID from SIPARISDT where Siparis_FID = @Siparis_FID))
    SET Context_Info 0x44444;
    
    SET Context_Info 0x55555;
    Update SIPARISDT
    Set DURUMKODU = 'SP_IptalEdildi'
    WHERE Siparis_FID = @Siparis_FID
    SET Context_Info 0x44444;
    
    SET Context_Info 0x55555;
    Update SIPARIS
    Set DURUMKODU = 'SP_IptalEdildi'
    WHERE Siparis_ID = @Siparis_FID
    SET Context_Info 0x44444;
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SGeleniparisIptalEdildi.md`</small>
