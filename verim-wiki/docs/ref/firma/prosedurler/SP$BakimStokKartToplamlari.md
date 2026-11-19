# SP$BakimStokKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tüm stoklar için GIREN/CIKAN (View_StokToplamlari), konsinye, alış miktarı, son alış/satış fiyatı, döviz toplam maliyet ve son hareket tarihini hareketlerden yeniden yazar (tek UPDATE, alt sorgular).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Kalite, SATISFIYATI, SonHareketTarihi, VerilenKonsinye`

## Okuduğu tablolar / view'lar

- [View_KonsinyeToplamlari](../viewler/View_KonsinyeToplamlari.md) — kolonlar: `StokKart_FID, ToplamCikan, ToplamGiren`
- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, Kalite, MIKTARI, REFCARP, StokKart_FID`
- [View_StokToplamlari](../viewler/View_StokToplamlari.md) — kolonlar: `StokKart_FID, ToplamCikan, ToplamGiren`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-05 18:19:56 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | B | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 9488577175)"

    ````sql
    
    CREATE PROC [dbo].[SP$BakimStokKartToplamlari]
    AS
    
    BEGIN
    
    UPDATE STOKKART SET GIREN			= (SELECT ToplamGiren From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID),
    					CIKAN			= (SELECT ToplamCikan From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID),
    					AlinanKonsinye	= (SELECT ToplamGiren FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID),
    					VerilenKonsinye = (SELECT ToplamCikan FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID),
    					AlisMiktari		= (SELECT sum(GIRENMIKTAR) From View_STOKHAREKETLERI_KISA where (StokKart_FID = StokKart_ID) AND (ISLEMKODU <> 'FT_SatisIade') AND (ISLEMKODU <> 'ST_DepoTransferi') ),
    					ALISFIYATI		= (SELECT TOP(1) DVZBIRIMMALIYETI
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris') OR (ISLEMKODU='ST_FasondanCekilen'))
    										ORDER BY ISLEMTARIHI DESC),
    					SATISFIYATI		= (SELECT TOP(1) DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    										(ISLEMKODU = 'FT_Satis')
    										ORDER BY ISLEMTARIHI DESC),
    					DovizToplamMaliyet  = (SELECT SUM(DVZTOPLAMMALIYET)
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND (Coalesce(CIKANMIKTAR,0) > 0) AND
    										((ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_UretimGiris') OR (ISLEMKODU='ST_FasondanCekilen') )),
    					SonHareketTarihi	= (SELECT TOP(1) ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    										WHERE StokKart_FID = StokKart_ID AND (ISLEMKODU <> 'ST_DepoTransferi' and ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    										ORDER BY ISLEMTARIHI DESC)
    
    IF 	EXISTS (SELECT Kalite FROM View_STOKHAREKETLERI_KISA WHERE (IslemKodu LIKE '%IR_Emanet%'))
    	UPDATE STOKKART SET Kalite = (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0)))
    		FROM View_STOKHAREKETLERI_KISA WHERE (StokKart_FID = StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%'));
    
    
    END
    ````

??? note "Sürüm B — eTic·DBMob, Ürt·Zelmira  (hash 78a0090a59)"

    ````sql
    
    CREATE PROC [dbo].[SP$BakimStokKartToplamlari]
    AS
    
    BEGIN
    
    UPDATE STOKKART SET GIREN			= (SELECT ToplamGiren From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID),
    					CIKAN			= (SELECT ToplamCikan From View_StokToplamlari where StokKart_FID = STOKKART.StokKart_ID),
    					AlinanKonsinye	= (SELECT ToplamGiren FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID),
    					VerilenKonsinye = (SELECT ToplamCikan FROM View_KonsinyeToplamlari WHERE StokKart_FID = STOKKART.StokKart_ID),
    					AlisMiktari		= (SELECT sum(GIRENMIKTAR) From View_STOKHAREKETLERI_KISA where (StokKart_FID = StokKart_ID) AND (ISLEMKODU <> 'FT_SatisIade') AND (ISLEMKODU <> 'ST_DepoTransferi') ),
    					ALISFIYATI		= (SELECT TOP(1) DVZBIRIMMALIYETI
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    										ORDER BY ISLEMTARIHI DESC),
    					SATISFIYATI		= (SELECT TOP(1) DVZBIRIMFIYAT / coalesce(REFCARP, 1)
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMFIYAT, 0) <> 0) AND
    										(ISLEMKODU = 'FT_Satis')
    										ORDER BY ISLEMTARIHI DESC),
    					DovizToplamMaliyet  = (SELECT SUM(DVZTOPLAMMALIYET)
    										FROM View_STOKHAREKETLERI_KISA
    										WHERE  (StokKart_FID = StokKart_ID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0) AND (Coalesce(CIKANMIKTAR,0) > 0) AND
    										((ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_UretimGiris'))),
    					SonHareketTarihi	= (SELECT TOP(1) ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    										WHERE StokKart_FID = StokKart_ID AND (ISLEMKODU <> 'ST_DepoTransferi' and ISLEMKODU <> 'IR_KonsinyeCikisIade' and ISLEMKODU <> 'IR_KonsinyeGirisIade')
    										ORDER BY ISLEMTARIHI DESC)
    
    IF 	EXISTS (SELECT Kalite FROM View_STOKHAREKETLERI_KISA WHERE (IslemKodu LIKE '%IR_Emanet%'))
    	UPDATE STOKKART SET Kalite = (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0)))
    		FROM View_STOKHAREKETLERI_KISA WHERE (StokKart_FID = StokKart_ID) and (IslemKodu LIKE '%IR_Emanet%'));
    
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimStokKartToplamlari.md`</small>
