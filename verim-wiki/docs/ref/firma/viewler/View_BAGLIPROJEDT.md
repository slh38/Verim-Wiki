# View_BAGLIPROJEDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> Proje dağılımlarını kaynak belgeyle (fatura, kasa, banka, dekont, çek, cari ekstre) ve işlem kodu açıklamasıyla listeler.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BagliProjeDT_ID` | int |  |  |
| 2 | `BagliProje_FID` | int | ✓ |  |
| 3 | `Proje_FID` | int | ✓ |  |
| 4 | `IslemKodu` | varchar(25) | ✓ |  |
| 5 | `Oran` | decimal(18,6) | ✓ |  |
| 6 | `Tutar` | decimal(18,6) | ✓ |  |
| 7 | `ParaBirimi` | varchar(5) | ✓ |  |
| 8 | `Borc` | decimal(18,6) | ✓ |  |
| 9 | `Alacak` | decimal(18,6) | ✓ |  |
| 10 | `TLAlacak` | decimal(18,6) | ✓ |  |
| 11 | `TLBorc` | decimal(18,6) | ✓ |  |
| 12 | `Belge_FID` | int | ✓ |  |
| 13 | `CariKart_FID` | int | ✓ |  |
| 14 | `HESAPKODU` | varchar(50) | ✓ |  |
| 15 | `HESAPADI` | varchar(75) | ✓ |  |
| 16 | `TARIH` | datetime | ✓ |  |
| 17 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 18 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 19 | `BelgeBorc` | decimal(18,6) | ✓ |  |
| 20 | `BelgeAlacak` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, BagliProjeDT_ID, BagliProje_FID, Belge_FID, Borc, IslemKodu, Oran, ParaBirimi, Proje_FID, TLAlacak, TLBorc, Tutar`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, BankaIslem_ID, CARIHESAPADI, CARIHESAPNO, CariKart_FID, TARIH`
- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `ALACAK, BORC, Belge_ID, ISLEMKODU`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, CariKart_FID, CekBordro_ID, HESAPADI, HESAPKODU, TARIHI`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, CariKart_FID, DekontIsl_ID, HESAPADI, HESAPKODU, TARIH`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, CariKart_FID, Fatura_ID, HESAPADI, HESAPKODU, TARIH`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, CariKart_FID, HESAPADI, HESAPKODU, KasaIslem_ID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 71c1036e70)"

    ````sql
    
    
    
    
    CREATE VIEW [View_BAGLIPROJEDT]
    AS
    SELECT     BagliProjeDT_ID, BagliProje_FID, Proje_FID, BAGLIPROJEDT.IslemKodu, Oran, Tutar, ParaBirimi, Borc, Alacak, TLAlacak, TLBorc, Belge_FID,
    (CASE SUBSTRING(BAGLIPROJEDT.IslemKodu,1,2) WHEN 'KS' THEN (Select CariKart_FID From KASAISLEM Where KasaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'FT' THEN (Select CariKart_FID From FATURA Where Fatura_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CR' THEN (Select CariKart_FID From DEKONTISL Where DekontIsl_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'BN' THEN (Select CariKart_FID From BANKAISLEM Where BankaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CK' THEN (Select CariKart_FID From CEKBORDRO Where CekBordro_ID=BAGLIPROJEDT.Belge_FID)
     END )CariKart_FID,
     (CASE SUBSTRING(BAGLIPROJEDT.IslemKodu,1,2) WHEN 'KS' THEN (Select HESAPKODU From KASAISLEM Where KasaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'FT' THEN (Select HESAPKODU From FATURA Where Fatura_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CR' THEN (Select HESAPKODU From DEKONTISL Where DekontIsl_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'BN' THEN (Select CARIHESAPNO From BANKAISLEM Where BankaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CK' THEN (Select HESAPKODU From CEKBORDRO Where CekBordro_ID=BAGLIPROJEDT.Belge_FID)
     END )HESAPKODU,
     (CASE SUBSTRING(BAGLIPROJEDT.IslemKodu,1,2) WHEN 'KS' THEN (Select HESAPADI From KASAISLEM Where KasaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'FT' THEN (Select HESAPADI From FATURA Where Fatura_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CR' THEN (Select HESAPADI From DEKONTISL Where DekontIsl_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'BN' THEN (Select CARIHESAPADI From BANKAISLEM Where BankaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CK' THEN (Select HESAPADI From CEKBORDRO Where CekBordro_ID=BAGLIPROJEDT.Belge_FID)
     END )HESAPADI,
     (CASE SUBSTRING(BAGLIPROJEDT.IslemKodu,1,2) WHEN 'KS' THEN (Select TARIH From KASAISLEM Where KasaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'FT' THEN (Select TARIH From FATURA Where Fatura_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CR' THEN (Select TARIH From DEKONTISL Where DekontIsl_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'BN' THEN (Select TARIH From BANKAISLEM Where BankaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CK' THEN (Select TARIHI From CEKBORDRO Where CekBordro_ID=BAGLIPROJEDT.Belge_FID)
     END )TARIH,
      (CASE SUBSTRING(BAGLIPROJEDT.IslemKodu,1,2) WHEN 'KS' THEN (Select ACIKLAMA From KASAISLEM Where KasaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'FT' THEN (Select ACIKLAMA From FATURA Where Fatura_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CR' THEN (Select ACIKLAMA From DEKONTISL Where DekontIsl_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'BN' THEN (Select ACIKLAMA From BANKAISLEM Where BankaIslem_ID=BAGLIPROJEDT.Belge_FID)
    							   WHEN 'CK' THEN (Select ACIKLAMA From CEKBORDRO Where CekBordro_ID=BAGLIPROJEDT.Belge_FID)
     END )ACIKLAMA,ISLEMADI.Aciklama as ISLEMTIPI,
    (SELECT BORC FROM CARIEXTR where CARIEXTR.ISLEMKODU=BAGLIPROJEDT.IslemKodu and CARIEXTR.Belge_ID=BAGLIPROJEDT.Belge_FID)BelgeBorc,
    (SELECT ALACAK FROM CARIEXTR where CARIEXTR.ISLEMKODU=BAGLIPROJEDT.IslemKodu and CARIEXTR.Belge_ID=BAGLIPROJEDT.Belge_FID)BelgeAlacak
    FROM         dbo.BAGLIPROJEDT
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEMADI ON ISLEMADI.ReferansAdi = dbo.BAGLIPROJEDT.IslemKodu
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BAGLIPROJEDT.md`</small>
