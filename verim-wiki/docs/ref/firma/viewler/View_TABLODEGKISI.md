# View_TABLODEGKISI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> TABLODEGKISI + kaydın ilgili adı, tutarı ve işlem tipi (DOSYAADI'na göre CASE ile FATURA, CARIKART, KASAISLEM… alt sorguları). Kayıt başına çok sayıda alt sorgu: büyük tabloda yavaş.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `TabloDegKisi_ID` 🔑 identity | int |  |  |
| 2 | `EKLEMETARIHI` | datetime | ✓ |  |
| 3 | `DOSYAADI` | varchar(20) | ✓ |  |
| 4 | `EK_KULLANICIADI` | varchar(30) | ✓ |  |
| 5 | `Tablo_FID` | int | ✓ |  |
| 6 | `ILGILI` | varchar(100) | ✓ |  |
| 7 | `BORC` | decimal(18,6) | ✓ |  |
| 8 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 9 | `ALACAK` | decimal(18,6) | ✓ |  |
| 10 | `FISTARIHI` | datetime | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `BankaIslem_ID, CARIHESAPADI, TARIH`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ALACAK, BORC, CekBordro_ID, HESAPADI, ISLEMTIPI, TARIHI`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ALACAK, BORC, DekontIsl_ID, HESAPADI, ISLEMTIPI, TARIH`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, HESAPADI, ISLEMTIPI, NETALACAK, NETBORC, TARIH`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `HESAPADI, KasaIslem_ID, TARIH`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `HESAPADI, NETBORC, Siparis_ID, TARIH`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `HESAPADI, ISLEMTIPI, NETALACAK, NETBORC, StokFisi_ID, TARIH`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, StokKart_ID`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DOSYAADI, EKLEMETARIHI, EK_KULLANICIADI, TabloDegKisi_ID, Tablo_FID`
- [View_BANKAISLEM](../viewler/View_BANKAISLEM.md) — kolonlar: `ALACAK, BORC, BankaIslem_ID, ISLEMTIPI`
- [View_KASAISLEM](../viewler/View_KASAISLEM.md) — kolonlar: `ALACAK, BORC, ISLEMTIPI, KasaIslem_ID`
- [View_SIPARIS](../viewler/View_SIPARIS.md) — kolonlar: `ISLEMTIPI, NETALACAK, Siparis_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4ae5a8bcea)"

    ````sql
    CREATE VIEW [View_TABLODEGKISI]
    AS
    Select TabloDegKisi_ID,EKLEMETARIHI,TABLODEGKISI.DOSYAADI,EK_KULLANICIADI,TABLODEGKISI.Tablo_FID,
    (CASE TABLODEGKISI.DOSYAADI WHEN 'STOKKART' THEN (SELECT STOKADI FROM STOKKART WHERE StokKart_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'FATURA' THEN  (SELECT HESAPADI FROM FATURA WHERE Fatura_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'CARIKART' THEN  (SELECT HESAPADI  FROM CARIKART WHERE CariKart_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'StokFisi' THEN  (SELECT HESAPADI  FROM STOKFISI WHERE StokFisi_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'Kasaislem' THEN  (SELECT HESAPADI  FROM KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
    	     	WHEN 'KASAISLEM' THEN  (SELECT HESAPADI  FROM KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'DEKONTISL' THEN  (SELECT HESAPADI  FROM DEKONTISL WHERE DekontIsl_ID=TABLODEGKISI.Tablo_FID )
    				  	WHEN 'CEKBORDRO' THEN  (SELECT HESAPADI  FROM CEKBORDRO WHERE CekBordro_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'SIPARIS' THEN  (SELECT HESAPADI  FROM SIPARIS WHERE Siparis_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'BANKAISLEM' THEN  (SELECT BANKAISLEM.CARIHESAPADI FROM BANKAISLEM WHERE BankaIslem_ID=TABLODEGKISI.Tablo_FID )END ) as ILGILI,
    (CASE TABLODEGKISI.DOSYAADI WHEN 'FATURA' THEN  (SELECT NETBORC FROM FATURA WHERE Fatura_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'StokFisi' THEN  (SELECT NETBORC  FROM STOKFISI WHERE StokFisi_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'Kasaislem' THEN  (SELECT ALACAK  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
          	WHEN 'KASAISLEM' THEN  (SELECT ALACAK  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'DEKONTISL' THEN  (SELECT BORC FROM DEKONTISL WHERE DekontIsl_ID=TABLODEGKISI.Tablo_FID )
          	WHEN 'CEKBORDRO' THEN  (SELECT BORC FROM CEKBORDRO WHERE CekBordro_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'SIPARIS' THEN  (SELECT NETBORC FROM SIPARIS WHERE Siparis_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'BANKAISLEM' THEN  (SELECT View_BANKAISLEM.ALACAK FROM View_BANKAISLEM WHERE BankaIslem_ID=TABLODEGKISI.Tablo_FID )END ) as BORC,
    (CASE TABLODEGKISI.DOSYAADI WHEN 'STOKKART' THEN ''
    							WHEN 'FATURA' THEN  (SELECT ISLEMTIPI FROM FATURA WHERE Fatura_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'StokFisi' THEN  (SELECT ISLEMTIPI  FROM STOKFISI WHERE StokFisi_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'Kasaislem' THEN  (SELECT ISLEMTIPI  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'KASAISLEM' THEN  (SELECT ISLEMTIPI  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
         	 WHEN 'DEKONTISL' THEN  (SELECT ISLEMTIPI   FROM DEKONTISL WHERE DekontIsl_ID=TABLODEGKISI.Tablo_FID )
         	 WHEN 'CEKBORDRO' THEN  (SELECT ISLEMTIPI FROM CEKBORDRO WHERE CekBordro_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'SIPARIS' THEN  (SELECT ISLEMTIPI FROM View_SIPARIS WHERE Siparis_ID=TABLODEGKISI.Tablo_FID )
          	WHEN 'BANKAISLEM' THEN  (SELECT View_BANKAISLEM.ISLEMTIPI FROM View_BANKAISLEM WHERE BankaIslem_ID=TABLODEGKISI.Tablo_FID )END ) as ISLEMTIPI,
    (CASE TABLODEGKISI.DOSYAADI WHEN 'FATURA' THEN  (SELECT NETALACAK FROM FATURA WHERE Fatura_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'StokFisi' THEN  (SELECT NETALACAK  FROM STOKFISI WHERE StokFisi_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'Kasaislem' THEN  (SELECT BORC  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'KASAISLEM' THEN  (SELECT BORC  FROM View_KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'DEKONTISL' THEN  (SELECT ALACAK FROM DEKONTISL WHERE DekontIsl_ID=TABLODEGKISI.Tablo_FID )
          	WHEN 'CEKBORDRO' THEN  (SELECT ALACAK FROM CEKBORDRO WHERE CekBordro_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'SIPARIS' THEN  (SELECT NETALACAK FROM View_SIPARIS WHERE Siparis_ID=TABLODEGKISI.Tablo_FID )
         		WHEN 'BANKAISLEM' THEN  (SELECT View_BANKAISLEM.BORC FROM View_BANKAISLEM WHERE BankaIslem_ID=TABLODEGKISI.Tablo_FID )END ) as ALACAK,
    (CASE TABLODEGKISI.DOSYAADI WHEN 'FATURA' THEN  (SELECT TARIH FROM FATURA WHERE Fatura_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'StokFisi' THEN  (SELECT TARIH  FROM STOKFISI WHERE StokFisi_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'Kasaislem' THEN  (SELECT TARIH  FROM KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'KASAISLEM' THEN  (SELECT TARIH  FROM KASAISLEM WHERE KasaIslem_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'DEKONTISL' THEN  (SELECT TARIH FROM DEKONTISL WHERE DekontIsl_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'CEKBORDRO' THEN  (SELECT TARIHI FROM CEKBORDRO WHERE CekBordro_ID=TABLODEGKISI.Tablo_FID )
           WHEN 'SIPARIS' THEN  (SELECT TARIH FROM SIPARIS WHERE Siparis_ID=TABLODEGKISI.Tablo_FID )
    							WHEN 'BANKAISLEM' THEN  (SELECT BANKAISLEM.TARIH FROM BANKAISLEM WHERE BankaIslem_ID=TABLODEGKISI.Tablo_FID )END ) as FISTARIHI
    From TABLODEGKISI
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_TABLODEGKISI.md`</small>
