# SP$BakimStokKoduUpdateTek

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Stok kodu değişince kopya kodu FASONDT, FATURADT, SIPARISDT, STOKFISIDT, TAKIMURUN ve üretim tablolarında günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokKart_ID` | int |  |
| 2 | `@stokKodu` | varchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FASONDT](../tablolar/FASONDT.md) — kolonlar: `STOKKODU`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `KODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `KODU, Upt_Flg`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `KODU`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `StokKodu`
- [URETIM](../tablolar/URETIM.md) — kolonlar: `MAMULKODU`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HAMMDKODU`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md) — kolonlar: `STOKKODU`
- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `ANAMAMULKODU`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `HAMSTOKKODU`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) — kolonlar: `HAMSTOKKODU`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 513e9dba8a)"

    ````sql
    
    
    CREATE PROC [SP$BakimStokKoduUpdateTek]
    (
    	@stokKart_ID int,
    	@stokKodu	 varchar(30)
    )
    AS
    BEGIN
    
    if (@stokKodu is not null) OR (@stokKodu <> '')
    BEGIN
    
    	UPDATE FATURADT SET KODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE SIPARISDT SET KODU = @stokKodu, Upt_Flg = 1 WHERE StokKart_FID = @stokKart_ID;
    	UPDATE STOKFISIDT SET KODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE TAKIMURUN SET STOKKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE FASONDT SET STOKKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIM  SET MAMULKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIMDT SET HAMMDKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIMMAMUL SET STOKKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIMRCT SET ANAMAMULKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIMRCTDT SET HAMSTOKKODU = @stokKodu WHERE StokKart_FID = @stokKart_ID;
    	UPDATE URETIMRCTDTDT SET HAMSTOKKODU = @stokKodu WHERE HamStokKart_FID = @stokKart_ID;
    
    
    END
    
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimStokKoduUpdateTek.md`</small>
