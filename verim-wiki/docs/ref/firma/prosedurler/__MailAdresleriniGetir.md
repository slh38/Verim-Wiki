# __MailAdresleriniGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kullanıcının varsayılan (__SECENEKLER.VarsayilanMailAdresi) ve ek e-posta adreslerini döner.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__KULLANICIMAILADRESLERI](../tablolar/__KULLANICIMAILADRESLERI.md) — kolonlar: `EMailAdresi, Kullanici_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `Kullanici_FID, VarsayilanMailAdresi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b7a8976e71)"

    ````sql
    CREATE PROCEDURE [dbo].[__MailAdresleriniGetir]
    	@KullaniciId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @Table TABLE
    	(
    		Id INT IDENTITY(1, 1),
    		MailAdresi VARCHAR(100)
    	)
    
    	IF((SELECT ISNULL(VarsayilanMailAdresi, '') FROM __SECENEKLER WHERE Kullanici_FID = @KullaniciId) <> '')
    	BEGIN
    		INSERT INTO @Table (MailAdresi) SELECT VarsayilanMailAdresi FROM __SECENEKLER WHERE Kullanici_FID = @KullaniciId
    	END
    
    	INSERT INTO @Table (MailAdresi) SELECT EMailAdresi FROM __KULLANICIMAILADRESLERI WHERE Kullanici_FID = @KullaniciId
    
    	SELECT Id, MailAdresi FROM @Table
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MailAdresleriniGetir.md`</small>
