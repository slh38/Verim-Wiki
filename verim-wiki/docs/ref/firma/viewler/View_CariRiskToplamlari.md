# View_CariRiskToplamlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari risk toplamı — teminatlar, tahsil edilecek/ödenecek çek ve senetler, faturalanmamış irsaliyeler; risk limiti kontrolü için.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CariKart_ID` | int |  |  |
| 2 | `TEM_Toplam` | decimal(38,6) | ✓ |  |
| 3 | `TEC_Tutar` | decimal(38,6) | ✓ |  |
| 4 | `OC_Tutar` | decimal(38,6) | ✓ |  |
| 5 | `TES_Tutar` | decimal(38,6) | ✓ |  |
| 6 | `OS_Tutar` | decimal(38,6) | ✓ |  |
| 7 | `IR_Tutar` | decimal(38,6) | ✓ |  |
| 8 | `AcikHesapBakiye` | decimal(20,6) | ✓ |  |
| 9 | `RiskToplami` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `BAKIYEALACAK, BAKIYEBORC, CariKart_ID`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `ALACAK, BORC, CariKart_FID, DURUMKODU, ISLEMKODU`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `CariKart_FID, Fatura_FID, NETALACAK, NETBORC`
- [TEMINAT](../tablolar/TEMINAT.md) — kolonlar: `CariKart_FID, Tutar, Vadesi`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__CARIKART](../viewler/__CARIKART.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 96975d9fe0)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_CariRiskToplamlari]
    AS
    
    with
    Teminatlar AS
    (Select CariKart_FID,sum(Tutar)TEM_Toplam from TEMINAT Where Vadesi > GETDATE()Group by CariKart_FID)
    ,
    TahsilEdilecekCek AS
    (Select CariKart_FID,SUM(ALACAK)TEC_Tutar From CEKKART Where DurumKodu <> 'TahsilEdildi' and DurumKodu <> 'IadeVerildi' and IslemKodu = 'CK_CekGiris' Group by CariKart_FID)
    ,
    OdenecekCek AS
    (Select CariKart_FID,SUM(BORC)OC_Tutar From CEKKART Where DurumKodu = 'KendiCekimiz' and IslemKodu = 'CK_CekCikisCH' Group by CariKart_FID)
    ,
    TahsilEdilecekSenet As
    (Select CariKart_FID,SUM(ALACAK)TES_Tutar From CEKKART Where DurumKodu <>'TahsilEdildi' and IslemKodu = 'CK_SenetGiris' and DurumKodu <> 'IadeVerildi' Group by CariKart_FID)
    ,
    OdenecekSenet AS
    (Select CariKart_FID,SUM(BORC)OS_Tutar From CEKKART Where DurumKodu = 'KendiSenedimiz' and IslemKodu = 'CK_SenetCikisCH' Group by CariKart_FID)
    ,
    Irsaliyeler As
    (Select CariKart_FID,Coalesce(SUM(NETBORC),0) - Coalesce(SUM(NETALACAK),0)IR_Tutar From IRSALIYE Where Fatura_FID = 0 Group by CariKart_FID)
    
    Select CariKart_ID,TEM_Toplam,TEC_Tutar,OC_Tutar,TES_Tutar,OS_Tutar,IR_Tutar, Coalesce(BAKIYEBORC,0) - Coalesce(BAKIYEALACAK,0) AcikHesapBakiye,
    (Coalesce(TEC_Tutar,0) - Coalesce(OC_Tutar,0)) + (Coalesce(TES_Tutar,0) - Coalesce(OS_Tutar,0)) + Coalesce(IR_Tutar,0)
    + Coalesce(BAKIYEBORC,0) - Coalesce(BAKIYEALACAK,0) - Coalesce(TEM_Toplam,0) as RiskToplami
    from CARIKART
    LEFT JOIN TahsilEdilecekCek TEC on CariKart_FID = CariKart_ID
    LEFT JOIN OdenecekCek OC on OC.CariKart_FID = CariKart_ID
    LEFT JOIN TahsilEdilecekSenet TES on TES.CariKart_FID = CariKart_ID
    LEFT JOIN OdenecekSenet OS on OS.CariKart_FID = CariKart_ID
    LEFT JOIN Irsaliyeler IR on IR.CariKart_FID = CariKart_ID
    LEFT JOIN Teminatlar TEM on TEM.CariKart_FID = CariKart_ID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CariRiskToplamlari.md`</small>
