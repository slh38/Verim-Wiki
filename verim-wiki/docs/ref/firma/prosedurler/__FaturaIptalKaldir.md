# __FaturaIptalKaldir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İptal edilmiş faturayı geri açar — carisini HESAPKODU'ndan bulup bağlar ve işlem tipine göre satır giriş/çıkış miktarlarını yeniden doldurur.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Fatura_ID` | int |  |
| 2 | `@EklenmeSaati` | time |  |
| 3 | `@Kullanici_ID` | int |  |

## Açıklama

Parametreler: `@Fatura_ID`, `@EklenmeSaati`, `@Kullanici_ID`.

- İşlem tipine göre satırlarda `GIRENMIKTAR = MIKTARI` (alış, satış iadesi) ya da `CIKANMIKTAR = MIKTARI` (satış, alış iadesi) yapılır. **REFCARP uygulanmaz** — birimi ana birimden farklı satırlarda stok miktarı yanlış olur.
- `CariKart_FID` = `CARIKART.HESAPKODU = FATURA.HESAPKODU` olan kart; `IPTAL = NULL`.
- `TABLODEGKISI`'ne `'FATURASILINENIPTAL'` kaydı; `SP$FisStokToplamlari`.
- Silinmiş kasa/banka tahsilatları geri gelmez.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, Iptal, KAPATMA`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, Tablo_FID`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPKODU`

## Çağırdığı prosedür / fonksiyonlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 66be70f228)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaIptalKaldir]
    	@Fatura_ID int,
    	@EklenmeSaati time,
    	@Kullanici_ID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	-- FT_SatisIade, FT_AlisIade, FT_Satis, FT_Alis
    	DECLARE @FaturaKodu VARCHAR(25) = (SELECT ISLEMKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)
    	IF (@FaturaKodu = 'FT_SatisIade')
    	BEGIN
    		UPDATE FATURADT SET GIRENMIKTAR = MIKTARI, CIKANMIKTAR = NULL WHERE Fatura_FID = @Fatura_ID
    		UPDATE FATURA SET CariKart_FID = (SELECT CariKart_ID FROM CARIKART WHERE HESAPKODU = (SELECT HESAPKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)), IPTAL = NULL, KAPATMA = NULL WHERE Fatura_ID = @Fatura_ID
    	END
    	ELSE IF(@FaturaKodu = 'FT_AlisIade')
    	BEGIN
    		UPDATE FATURADT SET GIRENMIKTAR = NULL, CIKANMIKTAR = MIKTARI WHERE Fatura_FID = @Fatura_ID
    		UPDATE FATURA SET CariKart_FID = (SELECT CariKart_ID FROM CARIKART WHERE HESAPKODU = (SELECT HESAPKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)), IPTAL = NULL, KAPATMA = NULL WHERE Fatura_ID = @Fatura_ID
    	END
    	ELSE IF(@FaturaKodu = 'FT_Satis')
    	BEGIN
    		UPDATE FATURADT SET GIRENMIKTAR = NULL, CIKANMIKTAR = MIKTARI WHERE Fatura_FID = @Fatura_ID
    		UPDATE FATURA SET CariKart_FID = (SELECT CariKart_ID FROM CARIKART WHERE HESAPKODU = (SELECT HESAPKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)), IPTAL = NULL, KAPATMA = NULL WHERE Fatura_ID = @Fatura_ID
    	END
    	ELSE IF(@FaturaKodu = 'FT_Alis')
    	BEGIN
    		UPDATE FATURADT SET GIRENMIKTAR = MIKTARI, CIKANMIKTAR = NULL WHERE Fatura_FID = @Fatura_ID
    		UPDATE FATURA SET CariKart_FID = (SELECT CariKart_ID FROM CARIKART WHERE HESAPKODU = (SELECT HESAPKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)), IPTAL = NULL, KAPATMA = NULL WHERE Fatura_ID = @Fatura_ID
    	END
    	ELSE IF(@FaturaKodu = 'FT_Mustahsil')
    	BEGIN
    		UPDATE FATURADT SET GIRENMIKTAR = MIKTARI, CIKANMIKTAR = NULL WHERE Fatura_FID = @Fatura_ID
    		UPDATE FATURA SET CariKart_FID = (SELECT CariKart_ID FROM CARIKART WHERE HESAPKODU = (SELECT HESAPKODU FROM FATURA WHERE Fatura_ID = @Fatura_ID)), IPTAL = NULL, KAPATMA = NULL WHERE Fatura_ID = @Fatura_ID
    	END
    
    	INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMESAATI, DE_KULLANICI_ID, DE_KULLANICIADI, Tablo_FID) VALUES ('FATURASILINENIPTAL', @EklenmeSaati, @Kullanici_ID, (SELECT ISNULL(ADISOYADI, KULLANICI) FROM VerimSQL.dbo.KULLANICI WHERE Kullanici_ID = @Kullanici_ID), @Fatura_ID)
    
    	EXECUTE [dbo].[SP$FisStokToplamlari] @Fatura_ID,'F'
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaIptalKaldir.md`</small>
