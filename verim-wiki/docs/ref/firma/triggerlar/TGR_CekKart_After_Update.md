# TGR_CekKart_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çekin eski hâlini CEKKART_upt geçmiş tablosuna yazar.

## Trigger bilgisi

- **Tablo:** [CEKKART](../tablolar/CEKKART.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CEKKART_upt](../tablolar/CEKKART_upt.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAADI, BANKAHESAPNO, BORC, BORCLUADI, BankaKart_FID, CARIDOVIZI, CARIKURU, CEKNO, CariKart_FID, CekKart_ID, DEVIR, DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DONEMI, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, FATURANO, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, ISLEMNO, ISLEMTIPI, KEFIL, ODEMEYERI, OZELKOD, OzelKod_FID, PARABIRIMI, PROVIZYON, SECIM, SERINO, SUBESI, TANZIMTARIHI` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 800313ebc2)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_CekKart_After_Update]
       ON  [dbo].[CEKKART]
       AFTER UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	INSERT INTO CEKKART_upt ( CekKart_ID, TURU, DURUMKODU, DURUMU, ISLEMTIPI, ISLEMNO, TARIH, CEKNO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK,
    							  TLBORC, TLALACAK, TANZIMTARIHI, DEVIRTARIHI, DEVIRHESAPKODU, DEVIRHESAPADI, BORCLUADI, BANKAADI, SUBESI, ODEMEYERI, PARABIRIMI,
    							  ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, SERINO, PROVIZYON, KEFIL, BankaKart_FID, DONEMI, HESAPADI, HESAPKODU, BANKAHESAPNO,
    							  DEVIR, DONEMNO, CariKart_FID, DEVIRHESAPNO, ISLEMKODU, TURKODU, OzelKod_FID, TCNO, SECIM, TMP_Serino, UpdateDate, Tipi
    							)
    	SELECT CekKart_ID, TURU, DURUMKODU, DURUMU, ISLEMTIPI, ISLEMNO, TARIH, CEKNO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK,
    							  TLBORC, TLALACAK, TANZIMTARIHI, DEVIRTARIHI, DEVIRHESAPKODU, DEVIRHESAPADI, BORCLUADI, BANKAADI, SUBESI, ODEMEYERI, PARABIRIMI,
    							  ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, SERINO, PROVIZYON, KEFIL, BankaKart_FID, DONEMI, HESAPADI, HESAPKODU, BANKAHESAPNO,
    							  DEVIR, DONEMNO, CariKart_FID, DEVIRHESAPNO, ISLEMKODU, TURKODU, OzelKod_FID, TCNO, SECIM, TMP_Serino, GETDATE(), 'deleted' from deleted
    
    
    	INSERT INTO CEKKART_upt ( CekKart_ID, TURU, DURUMKODU, DURUMU, ISLEMTIPI, ISLEMNO, TARIH, CEKNO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK,
    							  TLBORC, TLALACAK, TANZIMTARIHI, DEVIRTARIHI, DEVIRHESAPKODU, DEVIRHESAPADI, BORCLUADI, BANKAADI, SUBESI, ODEMEYERI, PARABIRIMI,
    							  ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, SERINO, PROVIZYON, KEFIL, BankaKart_FID, DONEMI, HESAPADI, HESAPKODU, BANKAHESAPNO,
    							  DEVIR, DONEMNO, CariKart_FID, DEVIRHESAPNO, ISLEMKODU, TURKODU, OzelKod_FID, TCNO, SECIM, TMP_Serino, UpdateDate, Tipi
    							)
    	SELECT CekKart_ID, TURU, DURUMKODU, DURUMU, ISLEMTIPI, ISLEMNO, TARIH, CEKNO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK,
    							  TLBORC, TLALACAK, TANZIMTARIHI, DEVIRTARIHI, DEVIRHESAPKODU, DEVIRHESAPADI, BORCLUADI, BANKAADI, SUBESI, ODEMEYERI, PARABIRIMI,
    							  ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, SERINO, PROVIZYON, KEFIL, BankaKart_FID, DONEMI, HESAPADI, HESAPKODU, BANKAHESAPNO,
    							  DEVIR, DONEMNO, CariKart_FID, DEVIRHESAPNO, ISLEMKODU, TURKODU, OzelKod_FID, TCNO, SECIM, TMP_Serino, GETDATE(), 'updated' from inserted
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CekKart_After_Update.md`</small>
