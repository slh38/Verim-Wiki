# SP$BakimCariKartHesapKoduDegisimleriTek

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Bir carinin kodu/adı değişince kopya kolonları (HESAPKODU, HESAPADI) bütün belge tablolarında günceller: BANKAISLEM, CEKBORDRODT, CEKKART, DEKONTISL, FATURA, IRSALIYE, KASAISLEM, PERFATURA, SIPARIS, TAKSITPLANI/DT.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `CARIHESAPADI, CARIHESAPNO`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `DVRHESAPADI, DVRHESAPKODU`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `HESAPADI, HESAPKODU`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `HESAPADI, HESAPKODU`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `HESAPADI, HESAPKODU`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `HESAPADI, HESAPKODU`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `HESAPADI, HESAPKODU`
- [PERFATURA](../tablolar/PERFATURA.md) — kolonlar: `HESAPADI, HESAPKODU`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `HESAPADI, HESAPKODU`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `HESAPADI, HESAPKODU`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `HESAPADI, HESAPKODU`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 086e36c936)"

    ````sql
    
    
    
    
    CREATE PROC [SP$BakimCariKartHesapKoduDegisimleriTek]
    (
    	@cariKart_ID int
    )
    AS
    
    BEGIN
    
    	UPDATE BANKAISLEM SET CARIHESAPNO = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), CARIHESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE PERFATURA SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE KASAISLEM SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE SIPARIS SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE FATURA SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE IRSALIYE SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE DEKONTISL SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE CEKBORDRODT SET DVRHESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), DVRHESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE DevirCariKart_FID = @cariKart_ID;
    	UPDATE CEKKART SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE TAKSITPLANI SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    	UPDATE TAKSITPLANIDT SET HESAPKODU = (SELECT HESAPKODU FROM CARIKART WHERE CariKart_ID = @cariKart_ID), HESAPADI = (SELECT HESAPADI FROM CARIKART WHERE CariKart_ID = @cariKart_ID) WHERE CariKart_FID = @cariKart_ID;
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimCariKartHesapKoduDegisimleriTek.md`</small>
