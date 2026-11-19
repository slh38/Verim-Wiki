# SP$DepoTransferiSatirlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo transferi fişinin ayna satırlarını (StokFisiDT_FID dolu, Depolar_FID = hedef, giren/çıkan yer değiştirmiş, LOKASYON↔KARSILOKASYON) asıl satırlardan günceller; eksik aynaları ekler. SP$StokFisiStokToplamlari (yeni sürüm) ve SP$FisStokToplamlari çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokfisi_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BakimMalzeme_FID, CARIKODU, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, EKACIKLAMA, EKALAN, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, KALAN, KALANTUTAR, KARSILOKASYON, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MASRAF, MIKTARI, Miktar2, Miktar3` …

## Okuduğu tablolar / view'lar

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ISLEMKODU, StokFisi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-02-10 17:07:28 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-02-24 23:07:52 |
| Topt·V8 | toptan | A | 2026-02-11 08:24:19 |
| eTic·Adım | eticaret | A | 2026-02-05 09:46:53 |
| eTic·DBMob | eticaret | A | 2026-03-11 14:56:20 |
| Ürt·Elitra | uretim | A | 2026-02-18 16:48:17 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c881054ced)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$DepoTransferiSatirlari]
    (
    	@stokfisi_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @IslemKodu		varchar(25);
    
    SELECT @IslemKodu	= ISLEMKODU FROM STOKFISI WHERE StokFisi_ID = @stokfisi_ID;
    
    		UPDATE STOKFISIDT
    		SET
    				StokFisi_FID = ins.StokFisi_FID,
    				StokKart_FID = ins.StokKart_FID,
    				Depolar_FID = ins.Depolar_FID2,
    				TMP_Serino = ins.TMP_Serino,
    				ISLEMTARIHI = ins.ISLEMTARIHI,
    				DONEM = ins.DONEM,
    				TURU = ins.TURU,
    				CARIKODU = ins.CARIKODU,
    				ACIKLAMA = ins.ACIKLAMA,
    				GIRENMIKTAR = ins.CIKANMIKTAR,
    				CIKANMIKTAR = ins.GIRENMIKTAR,
    				MIKTARI = ins.MIKTARI,
    				REFBIRIMI = ins.REFBIRIMI,
    				REFCARP = ins.REFCARP,
    				BIRIMI = ins.BIRIMI,
    				BIRIMFIYAT = ins.BIRIMFIYAT,
    				PARABIRIMI = ins.PARABIRIMI,
    				TOPLAM = ins.TOPLAM,
    				OZELKOD = ins.OZELKOD,
    				MASRAF = ins.MASRAF,
    				IND = ins.IND,
    				INDTL = ins.INDTL,
    				KDV = ins.KDV,
    				KDVTL = ins.KDVTL,
    				DVZBIRIMFIYAT = ins.DVZBIRIMFIYAT,
    				STOKDOVIZEDERI = ins.STOKDOVIZEDERI,
    				IND2 = ins.IND2,
    				IND3 = ins.IND3,
    				IND4 = ins.IND4,
    				SEVKTARIHI = ins.SEVKTARIHI,
    				BIRIMMALIYET = ins.BIRIMMALIYET,
    				TOPLAMMALIYET = ins.TOPLAMMALIYET,
    				IRSALIYETARIHI = ins.IRSALIYETARIHI,
    				KODU = ins.KODU,
    				KALAN = ins.KALAN,
    				ALTIND = ins.ALTIND,
    				DVZBIRIMMALIYETI = ins.DVZBIRIMMALIYETI,
    				DVZTOPLAMMALIYET = ins.DVZTOPLAMMALIYET,
    				OZELKOD2 = ins.OZELKOD2,
    				SATIR = ins.SATIR,
    				BARKOD = ins.BARKOD,
    				KDVSIZTOPLAM = ins.KDVSIZTOPLAM,
    				SEVIYE = ins.SEVIYE,
    				KALANTUTAR = ins.KALANTUTAR,
    				LOKASYON = case when coalesce(ins.KARSILOKASYON,'') = '' then ins.LOKASYON else ins.KARSILOKASYON end,
    				KARSILOKASYON = ins.LOKASYON,
    				EKACIKLAMA = ins.EKACIKLAMA,
    				OZELKOD3 = ins.OZELKOD3,
    				EKALAN = ins.EKALAN,
    				TOTALSTOK = ins.TOTALSTOK,
    				SATIRTUTARI = ins.SATIRTUTARI,
    				STOKDOVIZI = ins.STOKDOVIZI,
    				Seriler_FID = ins.Seriler_FID,
    				ISLEMKODU = ins.ISLEMKODU,
    				ANABIRIMFIYAT = ins.ANABIRIMFIYAT,
    				GC_Tipi = ins.GC_Tipi,
    				UretimMamul_FID = ins.UretimMamul_FID,
    				URETICIKODU = ins.URETICIKODU,
    				BakimMalzeme_FID = ins.BakimMalzeme_FID,
    				TakimiBozma = ins.TakimiBozma,
    				UretimDT_FID = ins.UretimDT_FID,
    				Miktar2 = ins.Miktar2,
    				Miktar3 = ins.Miktar3
    		FROM STOKFISIDT
    		LEFT JOIN STOKFISIDT ins on ins.StokFisiDT_ID = STOKFISIDT.StokFisiDT_FID
    		where STOKFISIDT.StokFisi_FID = @stokfisi_ID and STOKFISIDT.StokFisiDT_FID is not null
    
    	INSERT INTO STOKFISIDT(StokFisi_FID, StokFisiDT_FID, StokKart_FID, Depolar_FID,
                          TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, BARKOD, KDVSIZTOPLAM, SEVIYE, KALANTUTAR, ISLEMTIPI, LOKASYON,
                          KARSILOKASYON, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, STOKDOVIZI, StokFisi_UUID,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi)
    
    	SELECT		StokFisi_FID, StokFisiDT_ID, StokKart_FID, Depolar_FID2,
                          TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, BARKOD, KDVSIZTOPLAM, SEVIYE, KALANTUTAR, ISLEMTIPI, case when coalesce(KARSILOKASYON,'') = '' then LOKASYON else KARSILOKASYON end,LOKASYON,
                          EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, STOKDOVIZI, StokFisi_UUID,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi
    	FROM STOKFISIDT
    	WHERE StokFisi_FID = @stokfisi_ID and ISLEMKODU = 'ST_DepoTransferi' and StokFisiDT_FID is null
    	and STOKFISIDT.StokFisiDT_ID not in (Select Coalesce(StokFisiDT_FID,0) From STOKFISIDT Where STOKFISIDT.StokFisi_FID = @stokfisi_ID)
    
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$DepoTransferiSatirlari.md`</small>
