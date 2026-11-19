# SP$CariKoduVeyaAdiDegistir

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari kodu/adı değişince belgelerdeki kopyalarını (fatura, irsaliye, sipariş, kasa, banka, dekont, çek, taksit, periyodik fatura) günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `CARIHESAPADI, CARIHESAPNO`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `HESAPADI, HESAPKODU`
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
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0f2e54f47a)"

    ````sql
    
    
    
    CREATE PROC [SP$CariKoduVeyaAdiDegistir]
    (
    	@cariKart_ID	INT
    )
    AS
    BEGIN
    
    DECLARE	@updatedHesapKodu	varchar(100),
    		@updatedHesapAdi	varchar(255);
    
    SELECT	@updatedHesapKodu = HESAPKODU,
    		@updatedHesapAdi  = HESAPADI
    		FROM CARIKART
    		WHERE CariKart_ID = @cariKart_ID;
    
    UPDATE BANKAISLEM SET CARIHESAPNO = @updatedHesapKodu, CARIHESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE PERFATURA SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE KASAISLEM SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE SIPARIS SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE FATURA SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE IRSALIYE SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE DEKONTISL SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE CEKBORDRO SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE CEKBORDRODT SET DVRHESAPKODU = @updatedHesapKodu, DVRHESAPADI = @updatedHesapAdi WHERE DevirCariKart_FID = @cariKart_ID;
    UPDATE CEKKART SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE TAKSITPLANI SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    UPDATE TAKSITPLANIDT SET HESAPKODU = @updatedHesapKodu, HESAPADI = @updatedHesapAdi WHERE CariKart_FID = @cariKart_ID;
    
    RETURN
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$CariKoduVeyaAdiDegistir.md`</small>
