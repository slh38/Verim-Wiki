# View_GMSS_Aktar

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe fişlerini dış muhasebe programına aktarım biçiminde döner (Türkçe büyük harf kolonlar: FIS_TIPI 1 tahsil / 2 tediye / 3 mahsup, cari VKN/unvan, KDV oranı, stok kodu, döviz cinsi TRL/USD/EUR). Kaynak fatura satırı için View_Muhasebe_Faturadt_Aktar'ı kullanır. GMSS muhtemelen hedef muhasebe programının kısaltması.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `TARIH` | datetime | ✓ |  |
| 2 | `FIS_TIPI` | varchar(1) |  |  |
| 3 | `FIS_NO` | varchar(20) | ✓ |  |
| 4 | `HESAPKODU` | varchar(20) | ✓ |  |
| 5 | `BORC` | decimal(18,6) | ✓ |  |
| 6 | `ALACAK` | decimal(18,6) | ✓ |  |
| 7 | `SATIR ACIKLAMASI` | varchar(100) | ✓ |  |
| 8 | `BORC MIKTAR` | decimal(18,6) | ✓ |  |
| 9 | `ALACAK MIKTAR` | decimal(18,6) | ✓ |  |
| 10 | `HESAPADI` | varchar(100) | ✓ |  |
| 11 | `BELGE TURU` | varchar(25) | ✓ |  |
| 12 | `BELGE TARIHI` | datetime | ✓ |  |
| 13 | `BELGE NO` | varchar(20) | ✓ |  |
| 14 | `KDVSIZ TUTAR` | decimal(18,6) | ✓ |  |
| 15 | `CARI TCK/VKN` | varchar(20) | ✓ |  |
| 16 | `CARI UNVANI` | varchar(75) | ✓ |  |
| 17 | `CARI ADI` | varchar(50) | ✓ |  |
| 18 | `MUHTASAR TUR KODU` | int | ✓ |  |
| 19 | `STOPAJ TUTARI` | int | ✓ |  |
| 20 | `FIS BASLIK ACIKLAMA` | varchar(100) | ✓ |  |
| 21 | `TEVKIFAT ORANI1` | int | ✓ |  |
| 22 | `TEVKIFAT ORANI2` | int | ✓ |  |
| 23 | `KDV ORANI` | decimal(18,6) | ✓ |  |
| 24 | `BORC KDV` | int | ✓ |  |
| 25 | `ALACAK KDV` | int | ✓ |  |
| 26 | `STOK KODU` | varchar(30) | ✓ |  |
| 27 | `STOK ADI` | varchar(100) | ✓ |  |
| 28 | `STOK BIRIMI` | varchar(10) | ✓ |  |
| 29 | `SUBE KODU` | int | ✓ |  |
| 30 | `SUBE ADI` | int | ✓ |  |
| 31 | `MASRAF MERKEZI KODU` | int | ✓ |  |
| 32 | `MASRAF MERKEZI ADI` | int | ✓ |  |
| 33 | `TEVKIFAT TUR KODU` | varchar(10) | ✓ |  |
| 34 | `TEVKIFAT TUTARI` | int | ✓ |  |
| 35 | `ODEME TURU` | int | ✓ |  |
| 36 | `VADESI` | datetime | ✓ |  |
| 37 | `DOVIZ CİNSİ` | varchar(3) |  |  |
| 38 | `DOVIZ BORC` | decimal(18,6) | ✓ |  |
| 39 | `DOVIZ ALACAK` | decimal(18,6) | ✓ |  |
| 40 | `BELGE SAYISI` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `BELGENO, Belge_ID, CariKart_FID, ISLEMKODU, PARABIRIMI, TARIH, VADESI`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, ILGILIA, VNO`
- [MUHFISI](../tablolar/MUHFISI.md) — kolonlar: `ACIKLAMA, BELGENO, Belge_FID, ISLEMKODU, MuhFisi_ID, TARIH`
- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, HESAPADI, HESAPKODU, MuhFisiDT_ID, MuhFisi_FID`
- [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md) — kolonlar: `ALACAK MIKTAR, BORC MIKTAR, KDV ORANI, KDVSIZ TUTAR, MuhFisiDT_ID, STOK ADI, STOK BIRIMI, STOK KODU, TEVKIFAT TUR KODU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 789e5b5620)"

    ````sql
    
    
    
    
    CREATE VIEW [View_GMSS_Aktar]
    AS
    Select M.TARIH,
    		Case M.ISLEMKODU when 'MH_TahsilFisi' then '1' when 'MH_TediyeFisi' then '2' else '3' end as FIS_TIPI,
    		M.BELGENO as FIS_NO,
    		MD.HESAPKODU,
    		MD.BORC,
    		MD.ALACAK,
    		MD.ACIKLAMA as 'SATIR ACIKLAMASI',
    		FD.[BORC MIKTAR] as 'BORC MIKTAR',
    		FD.[ALACAK MIKTAR] as 'ALACAK MIKTAR',
    		MD.HESAPADI,
    		CE.ISLEMKODU as 'BELGE TURU',
    		CE.TARIH 'BELGE TARIHI',
    		CE.BELGENO 'BELGE NO',
    		FD.[KDVSIZ TUTAR],
    		C.VNO as 'CARI TCK/VKN',
    		C.HESAPADI as 'CARI UNVANI',
    		C.ILGILIA as 'CARI ADI',
    		NULL as 'MUHTASAR TUR KODU',
    		NULL as 'STOPAJ TUTARI',
    		M.ACIKLAMA as 'FIS BASLIK ACIKLAMA',
    		NULL as 'TEVKIFAT ORANI1',
    		NULL as 'TEVKIFAT ORANI2',
    		FD.[KDV ORANI],
    		NULL 'BORC KDV',
    		NULL 'ALACAK KDV',
    		FD.[STOK KODU],
    		FD.[STOK ADI],
    		FD.[STOK BIRIMI],
    		NULL as 'SUBE KODU',
    		NULL as 'SUBE ADI',
    		NULL as 'MASRAF MERKEZI KODU',
    		NULL as 'MASRAF MERKEZI ADI',
    		FD.[TEVKIFAT TUR KODU],
    		NULL as 'TEVKIFAT TUTARI',
    		NULL as 'ODEME TURU',
    		CE.VADESI as 'VADESI',
    		Case CE.PARABIRIMI when 'TL' then 'TRL' when '$' then 'USD' when '€' then 'EUR' else 'TRL' end as 'DOVIZ CİNSİ',
    		MD.BORC as [DOVIZ BORC],
    		MD.ALACAK as [DOVIZ ALACAK],
    		'1' as 'BELGE SAYISI'
    
    from MUHFISIDT MD
    left join MUHFISI M on M.MuhFisi_ID = MD.MuhFisi_FID
    left join CARIEXTR CE ON CE.Belge_ID = M.Belge_FID and CE.ISLEMKODU like 'FT_%'
    left join CARIKART C on C.CariKart_ID = CE.CariKart_FID
    left join View_Muhasebe_Faturadt_Aktar FD on FD.MuhFisiDT_ID = MD.MuhFisiDT_ID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_GMSS_Aktar.md`</small>
