# TGR_Fatura_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Silinen faturayı cari bakiyeden düşer, FATURA_DEL'e arşivler, muhasebe/proje kayıtlarını siler ve satırsız kalan irsaliyeleri temizler.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Açıklama

## Ne yapar

1. `DELETE FROM IRSALIYE WHERE NOT EXISTS (FATURADT satırı)` — **satırı kalmamış BÜTÜN irsaliyeleri siler** (yalnızca bu faturanınkileri değil).
2. Bu faturaya bağlı irsaliyelerde `Fatura_FID = NULL`, `DRM = ''` yapar (irsaliye tekrar "faturalanmamış" olur).
3. Faturada hâlâ satır varsa `IS_IRSALIYEDEN = 0` olanların `Fatura_FID`'sini NULL yapar.
4. Cari bakiyesinden fatura tutarlarını düşer, SONISLEMTRH'yi yeniler.
5. `FATURA_DEL`'e silinen başlığın kopyasını yazar.
6. `MUHHAREKET` (IslemKodu FT_%, Belge_FID) ve `BAGLIPROJEDT` kayıtlarını siler.
7. `rpr_DELETEDRECORDS`'a (ID, 'FATURA') ekler — senkron/aktarım uygulamaları silinen kaydı buradan öğrenir.

## Dikkat

- 1. adım global bir temizliktir; başka süreçlerin geçici olarak satırsız bıraktığı irsaliyeleri de siler.
- `TGR_Fatura_InsteadOf_Delete` önce çalışır ve satırları zaten siler/ayırır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md)
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH, TLALACAK, TLBORC`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, FATURANO, Fatura_ID, Fatura_UUID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, MASRAF, NETALACAK, NETBORC, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI, TLALACAK` …
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `DRM, Fatura_FID`
- [MUHHAREKET](../tablolar/MUHHAREKET.md)
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b9c43cbbe7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_Fatura_After_Delete]
       ON  dbo.FATURA
       after DELETE
    AS
    BEGIN
    
    DECLARE @deletedFatura_ID		int,
    		@deletedCariKart_FID	int,
    		@deletedDovizBorc		DECIMAL(18,6),
    		@deletedDovizAlacak		DECIMAL(18,6),
    		@deletedTLBorc			DECIMAL(18,6),
    		@deletedTLAlacak		DECIMAL(18,6)
    
    SELECT	@deletedFatura_ID		= Fatura_ID,
    		@deletedCariKart_FID	= CariKart_FID,
    		@deletedDovizBorc		= DOVIZBORC,
    		@deletedDovizAlacak		= DOVIZALACAK,
    		@deletedTLBorc			= TLBORC,
    		@deletedTLAlacak		= TLALACAK
    	FROM deleted
    
    DELETE FROM IRSALIYE
    WHERE NOT EXISTS (
        SELECT 1
        FROM FATURADT
        WHERE FATURADT.Irsaliye_FID = IRSALIYE.Irsaliye_ID)
    
    	update IRSALIYE
    	SET Fatura_FID = null, DRM = ''
    	where Fatura_FID = @deletedFatura_ID
    
    	if EXISTS (select 1 from FATURADT where Fatura_FID = @deletedFatura_ID)
    	begin
    	update FATURADT
    	SET Fatura_FID = NULL
    	where IS_IRSALIYEDEN = 0 and Fatura_FID = @deletedFatura_ID
    	end
    
    if @deletedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA WHERE CariKart_FID = @deletedCariKart_FID),
    						BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    						ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0),
    						TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLBorc, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLAlacak, 0)
    		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    END
    
    INSERT INTO FATURA_DEL (Fatura_ID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    					  MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    					  TEVKIFAT_KDVSI, TEVKIFAT,  HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    					  DONEMNO, ISLEMKODU, FATURANO, GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID,Fatura_UUID)
    
    SELECT Fatura_ID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    	   MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    	   TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    	   DONEMNO, ISLEMKODU, FATURANO, GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID,Fatura_UUID
    FROM deleted
    
    DELETE MUHHAREKET WHERE IslemKodu Like 'FT_%' and Belge_FID = @deletedFatura_ID;
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedFatura_ID and IslemKodu like 'FT_%'
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedFatura_ID, 'FATURA';
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Fatura_After_Delete.md`</small>
