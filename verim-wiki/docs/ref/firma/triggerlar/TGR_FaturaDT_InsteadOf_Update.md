# TGR_FaturaDT_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> FATURADT'ye yapılan her UPDATE'i satır satır, sabit bir kolon listesiyle yeniden uygular — listede olmayan kolonlardaki değişiklikler sessizce kaybolur.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Açıklama

## Ne yapar

`INSTEAD OF UPDATE`: Asıl UPDATE yerine çalışır. `inserted` üzerinde cursor açar ve her satır için `UPDATE FATURADT SET <sabit liste> FROM inserted` yapar. SEVIYE değerini `1` değilse NULL'a çevirir.

Sadece **Altıntabak, V1, V2 (sürüm A)** ve **V8 (sürüm B)** kurulumlarında var; V21 ve V3'te yok — muhtemelen daha yeni bir Verim sürümüyle gelmiş.

## Güncellenemeyen kolonlar

| Sürüm | Kaynaklar | SET listesinde olmayan kolonlar |
|---|---|---|
| A | Altın, V1, V2 | IRSALIYENO, IND5, TEVKIFAT, BekleyenMiktar, DeleteDateTime, TevkifatYuzde, KimlikTmp, TevkifatEderiTL, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndirim, MFIndOrani |
| B | V8 | IRSALIYENO, BekleyenMiktar, DeleteDateTime, SiparisDT_FID2, TevkifatYuzde, KimlikTmp, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndOrani, MFIndirim |

## API için sonuç

- Bu kolonlar **INSERT sırasında** doğru verilmelidir; sonradan UPDATE ile değiştirilemez.
- UPDATE sonrası değerin gerçekten değiştiğini doğrulamak gerekir (hata dönmez).
- Kurulumda bu trigger'ın olup olmadığı ve hangi sürümünün olduğu API açılışında kontrol edilmelidir (`OBJECT_ID('TGR_FaturaDT_InsteadOf_Update')`).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, Depozito, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKALAN1, EKALAN2, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, FiyatBaglaDT_FID, FiyatBagla_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | B | 2025-01-02 13:36:45 |
| eTic·Adım | eticaret | A | 2026-05-05 16:00:48 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-01-12 15:07:53 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — Rest·Altın, Sip·V1, Rest·V2, eTic·Adım, Ürt·Brango  (hash 6319554aa2)"

    ````sql
    
    CREATE TRIGGER [dbo].[TGR_FaturaDT_InsteadOf_Update]
       ON  [dbo].[FATURADT]
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @updated_ID						int,
    		@updated_Fatura_FID				int,
    		@updated_Irsaliye_FID			int,
    		@updated_SiparisDT_FID			int;
    
    DECLARE @xID INT
    DECLARE UPDATE_EDILENLER CURSOR FOR SELECT FaturaDT_ID FROM INSERTED
    OPEN UPDATE_EDILENLER
    FETCH NEXT FROM UPDATE_EDILENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE FTDT SET
    		FTDT.FaturaDT_FID = INS.FaturaDT_FID,
    		FTDT.Fatura_FID = INS.Fatura_FID,
    		FTDT.Irsaliye_FID = INS.Irsaliye_FID,
    		FTDT.StokKart_FID = INS.StokKart_FID,
    		FTDT.CariKart_FID = INS.CariKart_FID,
    		FTDT.SiparisDT_FID = INS.SiparisDT_FID,
    		FTDT.SiparisDT_FID2 = INS.SiparisDT_FID2,
    		FTDT.FFFaturaDT_FID = INS.FFFaturaDT_FID,
    		FTDT.IndMasHiz_FID = INS.IndMasHiz_FID,
    		FTDT.FasonDT_FID = INS.FasonDT_FID,
    		FTDT.Depolar_FID = INS.Depolar_FID,
    		FTDT.Depolar_FID2 = INS.Depolar_FID2,
    		FTDT.Seriler_FID = INS.Seriler_FID,
    		FTDT.TMP_Serino = INS.TMP_Serino,
    		FTDT.ISLEMTARIHI = INS.ISLEMTARIHI,
    		FTDT.DONEM = INS.DONEM,
    		FTDT.TURU = INS.TURU,
    		FTDT.CARIKODU = INS.CARIKODU,
    		FTDT.ACIKLAMA = INS.ACIKLAMA,
    		FTDT.GIRENMIKTAR = INS.GIRENMIKTAR,
    		FTDT.CIKANMIKTAR = INS.CIKANMIKTAR,
    		FTDT.MIKTARI = INS.MIKTARI,
    		FTDT.REFBIRIMI = INS.REFBIRIMI,
    		FTDT.REFCARP = INS.REFCARP,
    		FTDT.BIRIMI = INS.BIRIMI,
    		FTDT.BIRIMFIYAT = INS.BIRIMFIYAT,
    		FTDT.PARABIRIMI = INS.PARABIRIMI,
    		FTDT.TOPLAM = INS.TOPLAM,
    		FTDT.OZELKOD = INS.OZELKOD,
    		FTDT.MASRAF = INS.MASRAF,
    		FTDT.IND = INS.IND,
    		FTDT.INDTL = INS.INDTL,
    		FTDT.KDV = INS.KDV,
    		FTDT.KDVTL = INS.KDVTL,
    		FTDT.FATURANO = INS.FATURANO,
    		FTDT.DVZBIRIMFIYAT = INS.DVZBIRIMFIYAT,
    		FTDT.STOKDOVIZEDERI = INS.STOKDOVIZEDERI,
    		FTDT.IND2 = INS.IND2,
    		FTDT.IND3 = INS.IND3,
    		FTDT.IND4 = INS.IND4,
    		FTDT.SEVKTARIHI = INS.SEVKTARIHI,
    		FTDT.BIRIMMALIYET = INS.BIRIMMALIYET,
    		FTDT.TOPLAMMALIYET = INS.TOPLAMMALIYET,
    		FTDT.IRSALIYETARIHI = INS.IRSALIYETARIHI,
    		FTDT.SATICIPRIMORANI = INS.SATICIPRIMORANI,
    		FTDT.SATICIPRIMI = INS.SATICIPRIMI,
    		FTDT.KODU = INS.KODU,
    		FTDT.KALAN = INS.KALAN,
    		FTDT.ALTIND = INS.ALTIND,
    		FTDT.DVZBIRIMMALIYETI = INS.DVZBIRIMMALIYETI,
    		FTDT.DVZTOPLAMMALIYET = INS.DVZTOPLAMMALIYET,
    		FTDT.OZELKOD2 = INS.OZELKOD2,
    		FTDT.SATIR = INS.SATIR,
    		FTDT.OTV = INS.OTV,
    		FTDT.OTVTUTARI = INS.OTVTUTARI,
    		FTDT.BARKOD = INS.BARKOD,
    		FTDT.KDVSIZTOPLAM = INS.KDVSIZTOPLAM,
    		FTDT.IR_SATIR = INS.IR_SATIR,
    		FTDT.TEVKIFAT_KDVSI = INS.TEVKIFAT_KDVSI,
    		FTDT.SEVIYE = (Case when INS.SEVIYE = 1 then 1 else NULL end),
    		FTDT.KALANTUTAR = INS.KALANTUTAR,
    		FTDT.FFTUTARI = INS.FFTUTARI,
    		FTDT.BAGLIMASRAF = INS.BAGLIMASRAF,
    		FTDT.ISLEMTIPI = INS.ISLEMTIPI,
    		FTDT.LOKASYON = INS.LOKASYON,
    		FTDT.KARSILOKASYON = INS.KARSILOKASYON,
    		FTDT.CARIADI = INS.CARIADI,
    		FTDT.EKFIYAT1 = INS.EKFIYAT1,
    		FTDT.EKFIYAT2 = INS.EKFIYAT2,
    		FTDT.EKACIKLAMA = INS.EKACIKLAMA,
    		FTDT.OZELKOD3 = INS.OZELKOD3,
    		FTDT.EKALAN = INS.EKALAN,
    		FTDT.TOTALSTOK = INS.TOTALSTOK,
    		FTDT.SATIRTUTARI = INS.SATIRTUTARI,
    		FTDT.SATIRKARI = INS.SATIRKARI,
    		FTDT.STOKDOVIZI = INS.STOKDOVIZI,
    		FTDT.IS_IRSALIYEDEN = INS.IS_IRSALIYEDEN,
    		FTDT.ISLEMKODU = INS.ISLEMKODU,
    		FTDT.OzelKod_FID = INS.OzelKod_FID,
    		FTDT.OzelKod2_FID = INS.OzelKod2_FID,
    		FTDT.OzelKod3_FID = INS.OzelKod3_FID,
    		FTDT.ANABIRIMFIYAT= INS.ANABIRIMFIYAT,
    		FTDT.GC_Tipi = INS.GC_Tipi,
    		FTDT.SATIRKARORANI = INS.SATIRKARORANI,
    		FTDT.Upt_Flg = CASE WHEN (FTDT.Upt_Flg = 1) AND (INS.Upt_Flg = 2) THEN 1 WHEN (FTDT.Upt_Flg = 1) AND (INS.Upt_Flg = 0) THEN 0 WHEN (FTDT.Upt_Flg = 2) AND ((INS.Upt_Flg = 0) OR (FTDT.Upt_Flg = 0)) THEN 0 WHEN (FTDT.Upt_Flg <> 1) AND ((INS.Upt_Flg <> 0) OR (FTDT.Upt_Flg = 0)) THEN 2 ELSE INS.Upt_Flg END,
    		FTDT.KarDurum = INS.KarDurum,
    		FTDT.HazirMiktar = INS.HazirMiktar,
    		FTDT.URETICIKODU = INS.URETICIKODU,
    		FTDT.TakimiBozma = INS.TakimiBozma,
    		FTDT.Miktar2 = INS.Miktar2,
    		FTDT.Miktar3 = INS.Miktar3,
    		FTDT.EKALAN1 = INS.EKALAN1,
    		FTDT.EKALAN2 = INS.EKALAN2,
    		FTDT.KRS_KONSINYE = INS.KRS_KONSINYE,
    		FTDT.KonsinyeFaturaDT_FID = INS.KonsinyeFaturaDT_FID,
    		FTDT.SECIM = INS.SECIM,
    		FTDT.OncekiAlis = INS.OncekiAlis,
    		FTDT.Kalite = INS.Kalite,
    		FTDT.Miktar4 = INS.Miktar4,
    		FTDT.SatirEderiTL = INS.SatirEderiTL,
    		FTDT.KDVEderiTL = INS.KDVEderiTL,
    		FTDT.TakimUrun = INS.TakimUrun,
    		FTDT.EkVergiler = INS.EkVergiler,
    		FTDT.MatrahEkVergi = INS.MatrahEkVergi,
    		FTDT.Depozito = INS.Depozito,
    		FTDT.DigerDoviz = INS.DigerDoviz,
    		FTDT.DigerDovizFiyat = INS.DigerDovizFiyat,
    		FTDT.InsertTriggerProcCalisti = INS.InsertTriggerProcCalisti,
    		FTDT.KdvFarki = INS.KdvFarki,
    		FTDT.FiyatBaglaDT_FID = INS.FiyatBaglaDT_FID,
    		FTDT.FiyatBagla_FID = INS.FiyatBagla_FID
    	 FROM FATURADT FTDT, INSERTED INS
    	 WHERE FTDT.FaturaDT_ID = @xID AND INS.FaturaDT_ID = @xID
    
    	FETCH NEXT FROM UPDATE_EDILENLER INTO  @xID
    END
    CLOSE UPDATE_EDILENLER
    DEALLOCATE UPDATE_EDILENLER
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    
    ````

??? note "Sürüm B — Topt·V8  (hash 060c58d87e)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_FaturaDT_InsteadOf_Update]
       ON  [dbo].[FATURADT]
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @updated_ID						int,
    		@updated_Fatura_FID				int,
    		@updated_Irsaliye_FID			int,
    		@updated_SiparisDT_FID			int;
    
    DECLARE @xID INT
    DECLARE UPDATE_EDILENLER CURSOR FOR SELECT FaturaDT_ID FROM INSERTED
    OPEN UPDATE_EDILENLER
    FETCH NEXT FROM UPDATE_EDILENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE FTDT SET
    		FTDT.FaturaDT_FID = INS.FaturaDT_FID,
    		FTDT.Fatura_FID = INS.Fatura_FID,
    		FTDT.Irsaliye_FID = INS.Irsaliye_FID,
    		FTDT.StokKart_FID = INS.StokKart_FID,
    		FTDT.CariKart_FID = INS.CariKart_FID,
    		FTDT.SiparisDT_FID = INS.SiparisDT_FID,
    		FTDT.FFFaturaDT_FID = INS.FFFaturaDT_FID,
    		FTDT.IndMasHiz_FID = INS.IndMasHiz_FID,
    		FTDT.FasonDT_FID = INS.FasonDT_FID,
    		FTDT.Depolar_FID = INS.Depolar_FID,
    		FTDT.Depolar_FID2 = INS.Depolar_FID2,
    		FTDT.Seriler_FID = INS.Seriler_FID,
    		FTDT.TMP_Serino = INS.TMP_Serino,
    		FTDT.ISLEMTARIHI = INS.ISLEMTARIHI,
    		FTDT.DONEM = INS.DONEM,
    		FTDT.TURU = INS.TURU,
    		FTDT.CARIKODU = INS.CARIKODU,
    		FTDT.ACIKLAMA = INS.ACIKLAMA,
    		FTDT.GIRENMIKTAR = INS.GIRENMIKTAR,
    		FTDT.CIKANMIKTAR = INS.CIKANMIKTAR,
    		FTDT.MIKTARI = INS.MIKTARI,
    		FTDT.REFBIRIMI = INS.REFBIRIMI,
    		FTDT.REFCARP = INS.REFCARP,
    		FTDT.BIRIMI = INS.BIRIMI,
    		FTDT.BIRIMFIYAT = INS.BIRIMFIYAT,
    		FTDT.PARABIRIMI = INS.PARABIRIMI,
    		FTDT.TOPLAM = INS.TOPLAM,
    		FTDT.OZELKOD = INS.OZELKOD,
    		FTDT.MASRAF = INS.MASRAF,
    		FTDT.IND = INS.IND,
    		FTDT.INDTL = INS.INDTL,
    		FTDT.KDV = INS.KDV,
    		FTDT.KDVTL = INS.KDVTL,
    		FTDT.FATURANO = INS.FATURANO,
    		FTDT.DVZBIRIMFIYAT = INS.DVZBIRIMFIYAT,
    		FTDT.STOKDOVIZEDERI = INS.STOKDOVIZEDERI,
    		FTDT.IND2 = INS.IND2,
    		FTDT.IND3 = INS.IND3,
    		FTDT.IND4 = INS.IND4,
    		FTDT.IND5 = INS.IND5,
    		FTDT.SEVKTARIHI = INS.SEVKTARIHI,
    		FTDT.BIRIMMALIYET = INS.BIRIMMALIYET,
    		FTDT.TOPLAMMALIYET = INS.TOPLAMMALIYET,
    		FTDT.IRSALIYETARIHI = INS.IRSALIYETARIHI,
    		FTDT.SATICIPRIMORANI = INS.SATICIPRIMORANI,
    		FTDT.SATICIPRIMI = INS.SATICIPRIMI,
    		FTDT.KODU = INS.KODU,
    		FTDT.KALAN = INS.KALAN,
    		FTDT.ALTIND = INS.ALTIND,
    		FTDT.DVZBIRIMMALIYETI = INS.DVZBIRIMMALIYETI,
    		FTDT.DVZTOPLAMMALIYET = INS.DVZTOPLAMMALIYET,
    		FTDT.OZELKOD2 = INS.OZELKOD2,
    		FTDT.SATIR = INS.SATIR,
    		FTDT.OTV = INS.OTV,
    		FTDT.OTVTUTARI = INS.OTVTUTARI,
    		FTDT.BARKOD = INS.BARKOD,
    		FTDT.KDVSIZTOPLAM = INS.KDVSIZTOPLAM,
    		FTDT.IR_SATIR = INS.IR_SATIR,
    		FTDT.TEVKIFAT_KDVSI = INS.TEVKIFAT_KDVSI,
    		FTDT.TEVKIFAT = INS.TEVKIFAT,
    		FTDT.SEVIYE = (Case when INS.SEVIYE = 1 then 1 else NULL end),
    		FTDT.KALANTUTAR = INS.KALANTUTAR,
    		FTDT.FFTUTARI = INS.FFTUTARI,
    		FTDT.BAGLIMASRAF = INS.BAGLIMASRAF,
    		FTDT.ISLEMTIPI = INS.ISLEMTIPI,
    		FTDT.LOKASYON = INS.LOKASYON,
    		FTDT.KARSILOKASYON = INS.KARSILOKASYON,
    		FTDT.CARIADI = INS.CARIADI,
    		FTDT.EKFIYAT1 = INS.EKFIYAT1,
    		FTDT.EKFIYAT2 = INS.EKFIYAT2,
    		FTDT.EKACIKLAMA = INS.EKACIKLAMA,
    		FTDT.OZELKOD3 = INS.OZELKOD3,
    		FTDT.EKALAN = INS.EKALAN,
    		FTDT.TOTALSTOK = INS.TOTALSTOK,
    		FTDT.SATIRTUTARI = INS.SATIRTUTARI,
    		FTDT.SATIRKARI = INS.SATIRKARI,
    		FTDT.STOKDOVIZI = INS.STOKDOVIZI,
    		FTDT.IS_IRSALIYEDEN = INS.IS_IRSALIYEDEN,
    		FTDT.ISLEMKODU = INS.ISLEMKODU,
    		FTDT.OzelKod_FID = INS.OzelKod_FID,
    		FTDT.OzelKod2_FID = INS.OzelKod2_FID,
    		FTDT.OzelKod3_FID = INS.OzelKod3_FID,
    		FTDT.ANABIRIMFIYAT= INS.ANABIRIMFIYAT,
    		FTDT.GC_Tipi = INS.GC_Tipi,
    		FTDT.SATIRKARORANI = INS.SATIRKARORANI,
    		FTDT.Upt_Flg = CASE WHEN (FTDT.Upt_Flg = 1) AND (INS.Upt_Flg = 2) THEN 1 WHEN (FTDT.Upt_Flg = 1) AND (INS.Upt_Flg = 0) THEN 0 WHEN (FTDT.Upt_Flg = 2) AND ((INS.Upt_Flg = 0) OR (FTDT.Upt_Flg = 0)) THEN 0 WHEN (FTDT.Upt_Flg <> 1) AND ((INS.Upt_Flg <> 0) OR (FTDT.Upt_Flg = 0)) THEN 2 ELSE INS.Upt_Flg END,
    		FTDT.KarDurum = INS.KarDurum,
    		FTDT.HazirMiktar = INS.HazirMiktar,
    		FTDT.URETICIKODU = INS.URETICIKODU,
    		FTDT.TakimiBozma = INS.TakimiBozma,
    		FTDT.Miktar2 = INS.Miktar2,
    		FTDT.Miktar3 = INS.Miktar3,
    		FTDT.EKALAN1 = INS.EKALAN1,
    		FTDT.EKALAN2 = INS.EKALAN2,
    		FTDT.KRS_KONSINYE = INS.KRS_KONSINYE,
    		FTDT.KonsinyeFaturaDT_FID = INS.KonsinyeFaturaDT_FID,
    		FTDT.SECIM = INS.SECIM,
    		FTDT.OncekiAlis = INS.OncekiAlis,
    		FTDT.Kalite = INS.Kalite,
    		FTDT.Miktar4 = INS.Miktar4,
    		FTDT.SatirEderiTL = INS.SatirEderiTL,
    		FTDT.KDVEderiTL = INS.KDVEderiTL,
    		FTDT.TakimUrun = INS.TakimUrun,
    		FTDT.EkVergiler = INS.EkVergiler,
    		FTDT.MatrahEkVergi = INS.MatrahEkVergi,
    		FTDT.Depozito = INS.Depozito,
    		FTDT.DigerDoviz = INS.DigerDoviz,
    		FTDT.DigerDovizFiyat = INS.DigerDovizFiyat,
    		FTDT.InsertTriggerProcCalisti = INS.InsertTriggerProcCalisti,
    		FTDT.KdvFarki = INS.KdvFarki,
    		FTDT.FiyatBaglaDT_FID = INS.FiyatBaglaDT_FID,
    		FTDT.FiyatBagla_FID = INS.FiyatBagla_FID,
    		FTDT.TevkifatEderiTL = INS.TevkifatEderiTL
    	 FROM FATURADT FTDT, INSERTED INS
    	 WHERE FTDT.FaturaDT_ID = @xID AND INS.FaturaDT_ID = @xID
    
    	FETCH NEXT FROM UPDATE_EDILENLER INTO  @xID
    END
    CLOSE UPDATE_EDILENLER
    DEALLOCATE UPDATE_EDILENLER
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FaturaDT_InsteadOf_Update.md`</small>
