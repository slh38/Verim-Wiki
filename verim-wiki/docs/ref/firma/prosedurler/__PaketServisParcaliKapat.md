# __PaketServisParcaliKapat

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Adisyonu nakit + kart parçalı kapatır — iki kapatma SP'sini sırayla çağırır, sonra KAPATMA='#Muhtelif' yapar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaID` | int |  |
| 2 | `@KasaID` | int |  |
| 3 | `@BankaID` | int |  |
| 4 | `@NakitIslemTutari` | decimal(18,6) |  |
| 5 | `@BankaIslemTutari` | decimal(18,6) |  |
| 6 | `@KullaniciID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA4, KAPATMA`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 36e868b272)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__PaketServisParcaliKapat]
    	@FaturaID INT,
    	@KasaID INT,
    	@BankaID INT,
    	@NakitIslemTutari DECIMAL(18, 6),
    	@BankaIslemTutari DECIMAL(18, 6),
    	@KullaniciID INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @_faturaId INT = @FaturaId
    	DECLARE @_kasaId INT = @KasaID
    	DECLARE @_bankaId INT = @BankaID
    	DECLARE @_nakitIslemTutari DECIMAL(18,6) = @NakitIslemTutari
    	DECLARE @_bankaIslemTutari DECIMAL(18,6) = @BankaIslemTutari
    	DECLARE @_kullaniciId INT = @KullaniciID
    
    	DECLARE @Tarih DATETIME = (SELECT TARIH FROM FATURA WITH(NOLOCK) WHERE Fatura_ID = @_faturaId)
    
    	EXEC [dbo].[__PaketServisNakitKapat] @_faturaId, @_kasaId, @_nakitIslemTutari, @_kullaniciId
    
    	EXEC [dbo].[__PaketServisKrediKapat] @_faturaId, @_bankaId, @_bankaIslemTutari, @_kullaniciId
    
    	----------- Fatura Guncelleniyor
    		UPDATE FATURA SET KAPATMA = '#Muhtelif', ACIKLAMA4 = '' WHERE Fatura_ID = @_faturaId
    		------- TabloDegKisi Verisi Yaziliyor
    			UPDATE TABLODEGKISI SET DE_KULLANICI_ID = @_kullaniciId, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @_kullaniciId), DEGISMETARIHI = @Tarih, DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @_faturaId
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PaketServisParcaliKapat.md`</small>
