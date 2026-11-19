# SP$BakimDigerKartKoduUpdateTek

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Bir masraf/hizmet kartının kodu değişince FATURADT, SIPARISDT, STOKFISIDT, URETIMDT, URETIMRCTDT'deki kopya kodu günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@indMasHiz_ID` | int |  |
| 2 | `@digerKartKodu` | varchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `KODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `KODU, Upt_Flg`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `KODU`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HAMMDKODU`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `HAMSTOKKODU`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash af42fd3d96)"

    ````sql
    
    
    
    
    CREATE PROC [SP$BakimDigerKartKoduUpdateTek]
    (
    	@indMasHiz_ID	 int,
    	@digerKartKodu	 varchar(30)
    )
    AS
    BEGIN
    
    if (@digerKartKodu is not null) OR (@digerKartKodu <> '')
    BEGIN
    	SET Context_Info 0x55555;
    	UPDATE FATURADT SET KODU = @digerKartKodu WHERE IndMasHiz_FID = @indMasHiz_ID;
    	UPDATE SIPARISDT SET KODU = @digerKartKodu, Upt_Flg = 1 WHERE IndMasHiz_FID = @indMasHiz_ID;
    	UPDATE STOKFISIDT SET KODU = @digerKartKodu WHERE IndMasHiz_FID = @indMasHiz_ID;
    	UPDATE URETIMDT SET HAMMDKODU = @digerKartKodu WHERE IndMasHiz_FID = @indMasHiz_ID;
    	UPDATE URETIMRCTDT SET HAMSTOKKODU = @digerKartKodu WHERE IndMasHiz_FID = @indMasHiz_ID;
    	SET Context_Info 0x44444;
    END
    
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimDigerKartKoduUpdateTek.md`</small>
