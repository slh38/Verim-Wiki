# View_FaturaDokum

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura dökümü/yazdırma ve fatura raporlarının view'ı — başlığı cari il/ilçe, özel kodlar, grup ve KDV oranlarına göre ayrılmış KDV toplamlarıyla birlikte verir.

## Açıklama

## İçerik

FATURA başlığı + CARIKART (IL, ILCE) + OZELLIST (fatura özel kodu, cari özel kodları 1–3, grup) + işlem açıklaması. Ayrıca alt sorgularla **KDV oranına göre ayrılmış toplamlar**: `KDV1`, `KDV8`, `KDV10`, `KDV18`, `KDV20`.

## Dikkat

KDV kırılımları sabit oranlarla (1, 8, 10, 18, 20) yazılmış. Bunların dışındaki bir oran (ör. %0 istisna, ileride değişecek oranlar) kırılımlarda görünmez. Genel amaçlı raporlarda KDV'yi FATURADT'den `GROUP BY KDV` ile hesaplamak daha güvenlidir.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FATURANO` | varchar(20) | ✓ |  |
| 2 | `HESAPKODU` | varchar(20) | ✓ |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 4 | `TARIH` | datetime | ✓ |  |
| 5 | `KDV` | decimal(18,6) | ✓ |  |
| 6 | `Fatura_ID` | int |  |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 8 | `MASRAF` | decimal(18,6) | ✓ |  |
| 9 | `DONEM` | varchar(10) | ✓ |  |
| 10 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 11 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 12 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 13 | `NETBORC` | decimal(18,6) | ✓ |  |
| 14 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 15 | `SATICI` | varchar(30) | ✓ |  |
| 16 | `HESAPADI` | varchar(75) | ✓ |  |
| 17 | `OzelKod_FID` | int | ✓ |  |
| 18 | `FaturaOZELOD` | varchar(50) | ✓ |  |
| 19 | `IL` | varchar(20) | ✓ |  |
| 20 | `ILCE` | varchar(20) | ✓ |  |
| 21 | `OZELKOD1` | varchar(50) | ✓ |  |
| 22 | `ARATOPLAM` | decimal(18,6) | ✓ |  |
| 23 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 24 | `OZELKOD2` | varchar(50) | ✓ |  |
| 25 | `OZELKOD3` | varchar(50) | ✓ |  |
| 26 | `GRUBU` | varchar(50) | ✓ |  |
| 27 | `TLBORC` | decimal(18,6) | ✓ |  |
| 28 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 29 | `TLARATOPLAM` | decimal(38,7) | ✓ |  |
| 30 | `KDV1` | decimal(38,6) | ✓ |  |
| 31 | `KDV8` | decimal(38,6) | ✓ |  |
| 32 | `KDV18` | decimal(38,6) | ✓ |  |
| 33 | `KDV10` | decimal(38,6) | ✓ |  |
| 34 | `KDV20` | decimal(38,6) | ✓ |  |
| 35 | `TLKDV1` | decimal(38,6) | ✓ |  |
| 36 | `TLKDV8` | decimal(38,6) | ✓ |  |
| 37 | `TLKDV18` | decimal(38,6) | ✓ |  |
| 38 | `TLKDV10` | decimal(38,6) | ✓ |  |
| 39 | `TLKDV20` | decimal(38,6) | ✓ |  |
| 40 | `TLKDVTL` | decimal(38,7) | ✓ |  |
| 41 | `TLOTV` | decimal(38,7) | ✓ |  |
| 42 | `TLINDIRIM` | decimal(38,7) | ✓ |  |
| 43 | `TLTOPLAM` | decimal(38,7) | ✓ |  |
| 44 | `TLTEVKIFAT` | decimal(38,7) | ✓ |  |
| 45 | `Sube_FID` | int | ✓ |  |
| 46 | `Iptal` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariGrubu_FID, CariKart_ID, IL, ILCE, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ARATOPLAM, CariKart_FID, DONEM, FATURANO, Fatura_ID, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, Iptal, KDV, MASRAF, NETALACAK, NETBORC, OTV, OzelKod_FID, PARABIRIMI, SATICI, Sube_FID, TARIH, TEVKIFAT_KDVSI, TLALACAK, TLBORC, TOPLAM`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, KDV, KDVTL`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-06-08 15:35:26 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-04-17 10:29:45 |
| eTic·DBMob | eticaret | A | 2026-04-22 17:55:54 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 49a231738a)"

    ````sql
    
    CREATE VIEW [dbo].[View_FaturaDokum]
    as
    SELECT     FATURA.FATURANO,FATURA.HESAPKODU, ISLEM.Aciklama as ISLEMTIPI, FATURA.TARIH, FATURA.KDV, FATURA.Fatura_ID,
               FATURA.ACIKLAMA,FATURA.MASRAF,FATURA.DONEM,
                          FATURA.INDIRIM, FATURA.TOPLAM, FATURA.NETALACAK, FATURA.NETBORC, FATURA.PARABIRIMI, FATURA.SATICI,
                           FATURA.HESAPADI,FATURA.OzelKod_FID,Fatura_Ozelkod.OZELKOD as FaturaOZELOD ,
    					    CARIKART.IL, CARIKART.ILCE, Ozelkod_1.OZELKOD as OZELKOD1, FATURA.ARATOPLAM,
                          FATURA.ISLEMKODU,Ozelkod_2.OZELKOD as OZELKOD2, Ozelkod_3.OZELKOD as OZELKOD3,Grubu.OZELKOD as GRUBU,FATURA.TLBORC,FATURA.TLALACAK,
    					    CASE
    					   WHEN   FATURA.NETALACAK>0 THEN   FATURA.ARATOPLAM*(FATURA.TLALACAK/FATURA.NETALACAK)
    					   WHEN   FATURA.NETBORC>0 THEN   FATURA.ARATOPLAM*(FATURA.TLBORC/FATURA.NETBORC)
    					  END  as TLARATOPLAM ,
    					  (Select sum(KDVTL) from FATURADT Where KDV=1 and Fatura_FID=FATURA.Fatura_ID)KDV1,
    					  (Select sum(KDVTL) from FATURADT Where KDV=8 and Fatura_FID=FATURA.Fatura_ID)KDV8,
    					  (Select sum(KDVTL) from FATURADT Where KDV=18 and Fatura_FID=FATURA.Fatura_ID)KDV18,
    					  (Select sum(KDVTL) from FATURADT Where KDV=10 and Fatura_FID=FATURA.Fatura_ID)KDV10,
    					  (Select sum(KDVTL) from FATURADT Where KDV=20 and Fatura_FID=FATURA.Fatura_ID)KDV20,
    					  CASE    WHEN   FATURA.NETALACAK>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=1 and Fatura_FID=FATURA.Fatura_ID) *(FATURA.TLALACAK/FATURA.NETALACAK)
    					          WHEN   FATURA.NETBORC>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=1 and Fatura_FID=FATURA.Fatura_ID) *(FATURA.TLBORC/FATURA.NETBORC)
    					  ENd as 	  TLKDV1,
    					  CASE    WHEN   FATURA.NETALACAK>0 THEN (Select sum(KDVTL) from FATURADT Where KDV=8 and Fatura_FID=FATURA.Fatura_ID) *(FATURA.TLALACAK/FATURA.NETALACAK)
    					          WHEN   FATURA.NETBORC>0 THEN (Select sum(KDVTL) from FATURADT Where KDV=8 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLBORC/FATURA.NETBORC)
    					  End as TLKDV8,
    					  CASE    WHEN   FATURA.NETALACAK>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=18 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=18 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLKDV18,
    					CASE    WHEN   FATURA.NETALACAK>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=10 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=10 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLKDV10,
    					CASE    WHEN   FATURA.NETALACAK>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=20 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN  (Select sum(KDVTL) from FATURADT Where KDV=20 and Fatura_FID=FATURA.Fatura_ID)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLKDV20,
    						CASE    WHEN   FATURA.NETALACAK>0 THEN (FATURA.KDV)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN   (FATURA.KDV)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLKDVTL,
    						CASE    WHEN   FATURA.NETALACAK>0 THEN (FATURA.OTV)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN   (FATURA.OTV)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLOTV,
    						CASE    WHEN   FATURA.NETALACAK>0 THEN (FATURA.INDIRIM)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN   (FATURA.INDIRIM)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLINDIRIM,
    							CASE    WHEN   FATURA.NETALACAK>0 THEN (FATURA.TOPLAM)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN   (FATURA.TOPLAM)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLTOPLAM,
    
    						CASE    WHEN   FATURA.NETALACAK>0 THEN (FATURA.TEVKIFAT_KDVSI)*(FATURA.TLALACAK/FATURA.NETALACAK)
    					    WHEN   FATURA.NETBORC>0 THEN   (FATURA.TEVKIFAT_KDVSI)*(FATURA.TLBORC/FATURA.NETBORC)
    						END as TLTEVKIFAT,Sube_FID,
    						(CASE Iptal WHEN 1 THEN '+' ELSE '' END) AS Iptal
    FROM         FATURA INNER JOIN
    
                         CARIKART ON (FATURA.CariKart_FID = CARIKART.CariKart_ID)
    					 LEFT JOIN OZELLIST Ozelkod_1 ON Ozelkod_1.OzelList_ID = CARIKART.OzelKod1_FID
    					 LEFT JOIN OZELLIST Ozelkod_2 ON Ozelkod_2.OzelList_ID = CARIKART.OzelKod2_FID
    					 LEFT JOIN OZELLIST Ozelkod_3 ON Ozelkod_3.OzelList_ID = CARIKART.OzelKod3_FID
    					 LEFT JOIN OZELLIST Grubu ON Grubu.OzelList_ID = CARIKART.CariGrubu_FID
    					 LEFT JOIN OZELLIST Fatura_Ozelkod ON Fatura_Ozelkod.OzelList_ID = FATURA.OzelKod_FID
    					 LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ISLEM.ReferansAdi=FATURA.ISLEMKODU
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FaturaDokum.md`</small>
