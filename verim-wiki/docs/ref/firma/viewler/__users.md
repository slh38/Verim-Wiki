# __users

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Web carisi işaretli carileri (WebCarisi = 1) bir e-ticaret/B2B portalının kullanıcı tablosu biçiminde sunar: e-posta, ad, telefon, adres, il/ilçe ID, TC kimlik no, vergi no, fiyat grubu iskontosu ve parola olarak CARIKART.WebPass (açık metin). Okuyan nesne yok; dış portal doğrudan bu view'ı okuyor olmalı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `UserId` | int | ✓ |  |
| 2 | `PortalId` | int |  |  |
| 3 | `Name` | varchar(50) | ✓ |  |
| 4 | `FullName` | varchar(50) | ✓ |  |
| 5 | `Email` | varchar(50) | ✓ |  |
| 6 | `Password` | varchar(65) | ✓ |  |
| 7 | `Phone1` | varchar(20) | ✓ |  |
| 8 | `Phone2` | varchar(1) |  |  |
| 9 | `FaxNumber` | varchar(1) |  |  |
| 10 | `MobilePhone` | varchar(20) | ✓ |  |
| 11 | `FirmaId` | int | ✓ |  |
| 12 | `Sehir` | varchar(20) | ✓ |  |
| 13 | `CityId` | int |  |  |
| 14 | `DistrictID` | int |  |  |
| 15 | `PersonelId` | int |  |  |
| 16 | `CreatedDate` | datetime | ✓ |  |
| 17 | `DisAccount` | int |  |  |
| 18 | `IsActive` | bit | ✓ |  |
| 19 | `CODE1` | int | ✓ |  |
| 20 | `CODE2` | int | ✓ |  |
| 21 | `CODE3` | int | ✓ |  |
| 22 | `Addres` | varchar(100) | ✓ |  |
| 23 | `UserType` | int |  |  |
| 24 | `CompanyId` | int | ✓ |  |
| 25 | `UserSex` | int |  |  |
| 26 | `CompanyCode` | varchar(20) | ✓ |  |
| 27 | `CompanyName` | varchar(1) |  |  |
| 28 | `CompanyPhone1` | varchar(1) |  |  |
| 29 | `CompanyPhone2` | varchar(1) |  |  |
| 30 | `CompanyEmail` | varchar(1) |  |  |
| 31 | `CompanyCountryId` | int | ✓ |  |
| 32 | `CompanyCityId` | int | ✓ |  |
| 33 | `CompanyDistrictId` | int | ✓ |  |
| 34 | `CompanyAddres` | varchar(1) |  |  |
| 35 | `CompanyWeb` | varchar(1) |  |  |
| 36 | `IsReseller` | bit | ✓ |  |
| 37 | `TCKimlikNo` | varchar(20) |  |  |
| 38 | `BirthDate` | datetime | ✓ |  |
| 39 | `Profession` | nvarchar(30) | ✓ |  |
| 40 | `WhereToHear` | nvarchar(30) | ✓ |  |
| 41 | `ActivationCode` | nvarchar(30) | ✓ |  |
| 42 | `Education` | varchar(1) |  |  |
| 43 | `Credit` | int | ✓ |  |
| 44 | `RemoteLogin` | bit | ✓ |  |
| 45 | `IsOperator` | bit | ✓ |  |
| 46 | `IsOnline` | bit | ✓ |  |
| 47 | `StokIsk` | binary(1) | ✓ |  |
| 48 | `StokIskActive` | bit | ✓ |  |
| 49 | `Points` | int |  |  |
| 50 | `LastLogin` | datetime | ✓ |  |
| 51 | `LoginCount` | int |  |  |
| 52 | `CompanyVd` | varchar(50) | ✓ |  |
| 53 | `CompanyVdNo` | varchar(20) | ✓ |  |
| 54 | `AffiliateId` | int |  |  |
| 55 | `AffiliateStatus` | binary(1) | ✓ |  |
| 56 | `CompanyBankName` | nvarchar(30) | ✓ |  |
| 57 | `CompanyBankSube` | varchar(1) |  |  |
| 58 | `CompanyBankNumber` | varchar(1) |  |  |
| 59 | `QapelID` | varchar(1) |  |  |
| 60 | `QapelToken` | varchar(1) |  |  |
| 61 | `TwitterID` | varchar(1) |  |  |
| 62 | `FacebookId` | varchar(1) |  |  |
| 63 | `NetworkSponsorId` | int | ✓ |  |
| 64 | `NetworkPoint` | int | ✓ |  |
| 65 | `NetworkRank` | int | ✓ |  |
| 66 | `mailQuota` | int | ✓ |  |
| 67 | `IsSendMail` | int |  |  |
| 68 | `IsC2C` | int |  |  |
| 69 | `ticketCount` | int |  |  |
| 70 | `CariKart_ID` | int | ✓ |  |
| 71 | `Expr1` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ADRES, CariKart_ID, CiltNo, DurumKodu, FiyatGrubu_FID, HESAPADI, HESAPKODU, IL, ILCE, MAIL, TCNo, TELEFON_1, TELEFON_2, VDAIRESI, VNO, WebCariKart_ID, WebCarisi, WebPass`
- [__CITYS](../tablolar/__CITYS.md) — kolonlar: `CityId, CityName`
- [__DISTRICT](../tablolar/__DISTRICT.md) — kolonlar: `CityId, DistrictId, DistrictName`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e2889c489e)"

    ````sql
    
    CREATE VIEW [dbo].[__users]
    AS
    SELECT DISTINCT
                          CAST(dbo.CARIKART.WebCariKart_ID AS int) AS UserId, 0 AS PortalId, CASE ISNULL(dbo.CARIKART.HESAPKODU, '') WHEN '' THEN (CASE ISNULL(dbo.CARIKART.MAIL,
                          '') WHEN '' THEN Substring(dbo.CARIKART.HESAPADI, 1, 50) ELSE dbo.CARIKART.MAIL END)
                          ELSE Substring(dbo.CARIKART.HESAPKODU + ' - ' + dbo.CARIKART.HESAPADI, 1, 50) END AS Name, SUBSTRING(dbo.CARIKART.HESAPADI, 1, 50) AS FullName,
                          CASE ISNULL(dbo.CARIKART.MAIL, '') WHEN '' THEN dbo.CARIKART.HESAPKODU ELSE dbo.CARIKART.MAIL END AS Email, dbo.CARIKART.WebPass AS Password,
                          dbo.CARIKART.TELEFON_1 AS Phone1, '' AS Phone2, '' AS FaxNumber, dbo.CARIKART.TELEFON_2 AS MobilePhone, NULL AS FirmaId, dbo.CARIKART.IL AS Sehir,
                          ISNULL(__CITYS_1.CityId, '') AS CityId, ISNULL(dbo.__DISTRICT.DistrictId, '') AS DistrictID, 0 AS PersonelId, CONVERT(datetime, SYSDATETIME()) AS CreatedDate,
                          0 AS DisAccount, CASE dbo.CARIKART.DurumKodu WHEN 'Aktif' THEN CAST(1 AS bit) WHEN 'Pasif' THEN CAST(0 AS bit) ELSE CAST(1 AS bit) END AS IsActive, NULL
                          AS CODE1, NULL AS CODE2, CAST(dbo.CARIKART.CiltNo AS int) AS CODE3, dbo.CARIKART.ADRES AS Addres, 0 AS UserType, NULL AS CompanyId, 1 AS UserSex,
                          dbo.CARIKART.HESAPKODU AS CompanyCode, '' AS CompanyName, '' AS CompanyPhone1, '' AS CompanyPhone2, '' AS CompanyEmail, NULL
                          AS CompanyCountryId, NULL AS CompanyCityId, NULL AS CompanyDistrictId, '' AS CompanyAddres, '' AS CompanyWeb, CAST('False' AS bit) AS IsReseller,
                          ISNULL(dbo.CARIKART.TCNo, '') AS TCKimlikNo, CAST('1900-01-01 00:00:00.000' AS datetime) AS BirthDate, CAST('' AS nvarchar) AS Profession, CAST('' AS nvarchar)
                          AS WhereToHear, CAST('' AS nvarchar) AS ActivationCode, '' AS Education, NULL AS Credit, CAST('False' AS bit) AS RemoteLogin, CAST('False' AS bit) AS IsOperator,
                          CAST('False' AS bit) AS IsOnline, CONVERT(binary(1), (CASE substring(fg.ProFiyat, 12, 1)
                          WHEN '1' THEN 1 WHEN '2' THEN 2 WHEN '3' THEN 3 WHEN '4' THEN 4 WHEN '5' THEN 5 WHEN '6' THEN 6 WHEN '7' THEN 7 ELSE 1 END)) AS StokIsk,
                          CAST('True' AS bit) AS StokIskActive, 0 AS Points, CONVERT(datetime, SYSDATETIME()) AS LastLogin, 0 AS LoginCount, dbo.CARIKART.VDAIRESI AS CompanyVd,
                          dbo.CARIKART.VNO AS CompanyVdNo, 0 AS AffiliateId, CAST('0' AS binary(1)) AS AffiliateStatus, CAST('' AS nvarchar) AS CompanyBankName, '' AS CompanyBankSube,
                          '' AS CompanyBankNumber, '' AS QapelID, '' AS QapelToken, '' AS TwitterID, '' AS FacebookId, NULL AS NetworkSponsorId, NULL AS NetworkPoint, NULL
                          AS NetworkRank, NULL AS mailQuota, 1 AS IsSendMail, 0 AS IsC2C, 0 AS ticketCount, dbo.CARIKART.CariKart_ID, __CITYS_1.CityId AS Expr1
    FROM         dbo.CARIKART LEFT OUTER JOIN
                          dbo.__FIYATGRUPLARI AS fg ON dbo.CARIKART.FiyatGrubu_FID = fg.VerimFiyat LEFT OUTER JOIN
                          dbo.__CITYS AS __CITYS_1 ON dbo.CARIKART.IL = __CITYS_1.CityName FULL OUTER JOIN
                          dbo.__DISTRICT ON dbo.CARIKART.ILCE = dbo.__DISTRICT.DistrictName AND __CITYS_1.CityId = dbo.__DISTRICT.CityId
    WHERE     (dbo.CARIKART.WebCarisi = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__users.md`</small>
