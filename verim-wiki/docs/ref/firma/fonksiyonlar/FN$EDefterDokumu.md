# FN$EDefterDokumu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Tarih aralığındaki muhasebe fişi satırlarını e-Defter (XBRL-GL) alan adlarıyla döner: EntryNumber = YEVMIYENO, DocumentType ('invoice', 'receipt', 'voucher', 'check', 'other' — BelgeIslemKodu'ndan), AccountMainID = hesap kodunun ilk 3 hanesi, DebitCreditCode D/C. EnteredBy sabit 'admin'.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@IlkTarih` | datetime |  |
| 2 | `@SonTarih` | datetime |  |
| 3 | `@VNO` | varchar(20) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StartDate` | nvarchar(10) | ✓ |  |
| 2 | `EndDate` | nvarchar(10) | ✓ |  |
| 3 | `EnteredBy` | varchar(5) |  |  |
| 4 | `EnteredDate` | nvarchar(10) | ✓ |  |
| 5 | `EntryNumber` | int | ✓ |  |
| 6 | `EntryComment` | varchar(100) | ✓ |  |
| 7 | `BatchID` | varchar(1) |  |  |
| 8 | `BatchDescription` | varchar(1) |  |  |
| 9 | `TotalDebit` | decimal(18,6) | ✓ |  |
| 10 | `TotalCredit` | decimal(18,6) | ✓ |  |
| 11 | `DocumentType` | varchar(7) |  |  |
| 12 | `DocumentTypeDescription` | varchar(100) | ✓ |  |
| 13 | `DocumentNumber` | varchar(20) | ✓ |  |
| 14 | `DocumentDate` | nvarchar(10) | ✓ |  |
| 15 | `PaymentMethod` | varchar(1) |  |  |
| 16 | `AccountMainID` | varchar(3) | ✓ |  |
| 17 | `AccountMainDescription` | varchar(100) | ✓ |  |
| 18 | `AccountSubDescription` | varchar(100) | ✓ |  |
| 19 | `AccountSubID` | varchar(20) | ✓ |  |
| 20 | `Amount` | decimal(18,6) | ✓ |  |
| 21 | `DebitCreditCode` | varchar(1) |  |  |
| 22 | `PostingDate` | nvarchar(10) | ✓ |  |
| 23 | `DetailDomment` | varchar(100) | ✓ |  |
| 24 | `EntryNumberCounter` | varchar(1) |  |  |
| 25 | `LineNumber` | varchar(1) |  |  |
| 26 | `identifier` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `HESAPADI, HESAPKODU`
- [MUHFISI](../tablolar/MUHFISI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, MuhFisi_ID, YEVMIYENO`
- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, BelgeIslemKodu, HESAPADI, HESAPKODU, MuhFisi_FID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f193bc8f2d)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$EDefterDokumu](@IlkTarih DateTime,@SonTarih DateTime,@VNO Varchar(20))
    RETURNS TABLE
    AS
    RETURN
    select
     convert(nvarchar(10),@IlkTarih,102) as StartDate ,
      convert(nvarchar(10),@SonTarih,102) as EndDate,
      'admin' as EnteredBy,
      convert(nvarchar(10),MUHFISIDT.TARIH,102) As  EnteredDate,
       MUHFISI.YEVMIYENO as EntryNumber,--ROW_NUMBER()  OVER (PARTITION  BY MUHFISIDT.Muhfisi_FID order by MUHFISIDT.MuhfisiDT_ID desc  ) as EntryNumber,
       MUHFISI.ACIKLAMA as EntryComment,
      '' as BatchID,
      '' as BatchDescription,
      MUHFISI.BORC as TotalDebit,
      MUHFISI.ALACAK as TotalCredit,
      CASE WHEN MUHFISIDT.BELGEISLEMKODU LIKE 'FT%' THEN 'invoice'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE 'CR%' THEN 'receipt'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE '%Senet%' THEN 'voucher'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE '%Cek%' THEN 'check'
      ELSE 'other' END as DocumentType,
      MUHFISIDT.ACIKLAMA as DocumentTypeDescription,
      MUHFISI.BELGENO as DocumentNumber,
      convert(nvarchar(10),MUHFISIDT.TARIH,102) As DocumentDate,
      '' as PaymentMethod,
      SUBSTRING(MUHFISIDT.HESAPKODU,1,3) as AccountMainID,
       HESAPPLANI.HESAPADI as AccountMainDescription,
      MUHFISIDT.HESAPADI as AccountSubDescription,
    MUHFISIDT.HESAPKODU as AccountSubID,
    CASE WHEN MUHFISIDT.BORC>0 THEN COALESCE(MUHFISIDT.BORC,0) ELSE COALESCE(MUHFISIDT.ALACAK,0) END as Amount,
    CASE WHEN MUHFISIDT.BORC>0 THEN 'D' ELSE 'C' END as DebitCreditCode,
    convert(nvarchar(10),MUHFISIDT.TARIH,102) As PostingDate,
    MUHFISIDT.ACIKLAMA as DetailDomment,
    '' as EntryNumberCounter,
    '' as LineNumber,
    @VNO as identifier
    
    from MUHFISIDT
    LEFT JOIN MUHFISI ON (MUHFISIDT.MuhFisi_FID=MUHFISI.MuhFisi_ID)
    LEFT JOIN HESAPPLANI on (HESAPPLANI.HESAPKODU=SUBSTRING(MUHFISIDT.HESAPKODU,1,3))
    Where MUHFISIDT.TARIH >=@IlkTarih and MUHFISIDT.TARIH <=@SonTarih and (MUHFISIDT.BORC>0 or MUHFISIDT.ALACAK>0 )
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$EDefterDokumu.md`</small>
