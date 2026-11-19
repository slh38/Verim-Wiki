# FN$HizliEDefterDokumu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> FN$EDefterDokumu'nun büyük harf alan adlı, dönem tarihi ve VKN parametresi olmayan sürümü (DocumentReference = BELGENO).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@IlkTarih` | datetime |  |
| 2 | `@SonTarih` | datetime |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ENTEREDBY` | varchar(5) |  |  |
| 2 | `ENTEREDDATE` | nvarchar(10) | ✓ |  |
| 3 | `ENTRYNUMBER` | int | ✓ |  |
| 4 | `ENTRYCOMMENT` | varchar(100) | ✓ |  |
| 5 | `TOTALDEBIT` | decimal(18,6) | ✓ |  |
| 6 | `TOTALCREDIT` | decimal(18,6) | ✓ |  |
| 7 | `LINENUMBERCOUNTER` | varchar(1) |  |  |
| 8 | `LINENUMBER` | varchar(1) |  |  |
| 9 | `ACCOUNTMAINID` | varchar(3) | ✓ |  |
| 10 | `ACCOUNTMAINDESCRIPTION` | varchar(100) | ✓ |  |
| 11 | `ACCOUNTSUBDESCRIPTION` | varchar(100) | ✓ |  |
| 12 | `ACCOUNTSUBID` | varchar(20) | ✓ |  |
| 13 | `AMOUNT` | decimal(18,6) | ✓ |  |
| 14 | `DEBITCREDITCODE` | varchar(1) |  |  |
| 15 | `POSTINGDATE` | nvarchar(10) | ✓ |  |
| 16 | `DOCUMENTTYPE` | varchar(7) |  |  |
| 17 | `DOCUMENTTYPEDESCRIPTION` | varchar(100) | ✓ |  |
| 18 | `DOCUMENTNUMBER` | varchar(20) | ✓ |  |
| 19 | `DOCUMENTDATE` | nvarchar(10) | ✓ |  |
| 20 | `DOCUMENTREFERENCE` | varchar(20) | ✓ |  |
| 21 | `PAYMENTMETHOD` | varchar(1) |  |  |
| 22 | `DETAILCOMMENT` | varchar(100) | ✓ |  |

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
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5dc3971e03)"

    ````sql
    Create FUNCTION [FN$HizliEDefterDokumu](@IlkTarih DateTime,@SonTarih DateTime)
    RETURNS TABLE
    AS
    RETURN
    select
     ---convert(nvarchar(10),@IlkTarih,102) as StartDate ,
      --convert(nvarchar(10),@SonTarih,102) as EndDate,
      'admin' as ENTEREDBY,
      convert(nvarchar(10),MUHFISIDT.TARIH,102) As ENTEREDDATE,
       MUHFISI.YEVMIYENO as ENTRYNUMBER,--ROW_NUMBER()  OVER (PARTITION  BY MUHFISIDT.Muhfisi_FID order by MUHFISIDT.MuhfisiDT_ID desc  ) as EntryNumber,
       MUHFISI.ACIKLAMA as ENTRYCOMMENT,
      --'' as BatchID,
    ---  '' as BatchDescription,
      MUHFISI.BORC as TOTALDEBIT,
      MUHFISI.ALACAK as TOTALCREDIT,
      '' as LINENUMBERCOUNTER,
    '' as LINENUMBER,
        SUBSTRING(MUHFISIDT.HESAPKODU,1,3) as ACCOUNTMAINID,
       HESAPPLANI.HESAPADI as ACCOUNTMAINDESCRIPTION,
      MUHFISIDT.HESAPADI as ACCOUNTSUBDESCRIPTION,
    MUHFISIDT.HESAPKODU as ACCOUNTSUBID,
    CASE WHEN MUHFISIDT.BORC>0 THEN COALESCE(MUHFISIDT.BORC,0) ELSE COALESCE(MUHFISIDT.ALACAK,0) END as AMOUNT,
    CASE WHEN MUHFISIDT.BORC>0 THEN 'D' ELSE 'C' END as DEBITCREDITCODE,
    convert(nvarchar(10),MUHFISIDT.TARIH,102) As POSTINGDATE,
    CASE WHEN MUHFISIDT.BELGEISLEMKODU LIKE 'FT%' THEN 'invoice'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE 'CR%' THEN 'receipt'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE '%Senet%' THEN 'voucher'
     WHEN MUHFISIDT.BELGEISLEMKODU LIKE '%Cek%' THEN 'check'
      ELSE 'other' END as DOCUMENTTYPE,
      MUHFISIDT.ACIKLAMA as DOCUMENTTYPEDESCRIPTION ,
      MUHFISI.BELGENO as DOCUMENTNUMBER ,
      convert(nvarchar(10),MUHFISIDT.TARIH,102) As DOCUMENTDATE,
      MUHFISI.BELGENO as DOCUMENTREFERENCE,
      '' as PAYMENTMETHOD,
      MUHFISIDT.ACIKLAMA as DETAILCOMMENT
    
    
        from MUHFISIDT
    LEFT JOIN MUHFISI ON (MUHFISIDT.MuhFisi_FID=MUHFISI.MuhFisi_ID)
    LEFT JOIN HESAPPLANI on (HESAPPLANI.HESAPKODU=SUBSTRING(MUHFISIDT.HESAPKODU,1,3))
    Where MUHFISIDT.TARIH >=@IlkTarih and MUHFISIDT.TARIH <=@SonTarih and (MUHFISIDT.BORC>0 or MUHFISIDT.ALACAK>0 )
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$HizliEDefterDokumu.md`</small>
