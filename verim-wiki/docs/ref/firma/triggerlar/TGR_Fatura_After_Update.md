# TGR_Fatura_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura güncellenince cari bakiyesini, bağlı irsaliyeyi, proje dağılımını ve aktarım bayrağını eşitler; iptalde lot/seri hareketlerini siler.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

## Ne yapar

`Context_Info` = `0x55555` ise hiçbir şey yapmaz (Verim'in "trigger'ı atla" bayrağı). Aksi halde, tek satır varsayarak:

1. **Upt_Flg durumu:** Eski 1 → yeni 2 ise tekrar 1 yapar; eski ≠ 1 ve (yeni ≠ 0 veya eski = 0) ise 2 yapar. Kendi UPDATE'inde döngüye girmemek için Context_Info'yu geçici olarak `0x55555` yapar.
2. **Bağlı irsaliye eşitleme:** Faturaya bağlı **tek** IRSALIYE varsa ve bu irsaliye `IS_IRSALIYEDEN=1` satırlarına ait değilse (yani faturanın otomatik irsaliyesiyse), başlık alanlarını (cari, tarih, tutarlar, açıklamalar, depo, şube…) faturadan kopyalar.
3. **Cari bakiye:** Cari değiştiyse eski cariden düşer, yeni cariye ekler. Cari aynı ama döviz tutarları değiştiyse farkı uygular. Her durumda SONISLEMTRH yenilenir.
4. **Proje dağılımı:** TL tutarlar değiştiyse ve faturaya bağlı `BAGLIPROJEDT` (IslemKodu FT_%) varsa, oranlara göre tutarları yeniden dağıtır.
5. **İptal:** `Iptal = 1` ise irsaliyeden gelmeyen satırlara ait `LOTHAREKET` ve `SERIHRKT` kayıtlarını siler.

## Dikkat

- Cari bakiyesi yalnızca **DOVIZBORC/DOVIZALACAK değişince** güncellenir. Sadece TLBORC değişirse cari TL bakiyesi güncellenmez (koşul döviz alanlarına bakıyor).
- Çok satırlı UPDATE'te bakiye hesabı yanlış olur.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, Borc, TLAlacak, TLBorc, Tutar`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH, TLALACAK, TLBORC`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `Upt_Flg`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKURU, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SECIM, SEVKTARIHI, SevkAdres_FID, Sube_FID, TARIH, TEVKIFAT, TEVKIFAT_KDVSI` …
- [LOTHAREKET](../tablolar/LOTHAREKET.md)
- [SERIHRKT](../tablolar/SERIHRKT.md)

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, IS_IRSALIYEDEN, Irsaliye_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 885d8e22da)"

    ````sql
    CREATE TRIGGER [TGR_Fatura_After_Update]
       ON  dbo.FATURA
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT OFF;
    
    	DECLARE	@insertedDovizAlacak	DECIMAL(18,6),
    			@insertedDovizBorc		DECIMAL(18,6),
    			@deletedDovizAlacak		DECIMAL(18,6),
    			@deletedDovizBorc		DECIMAL(18,6),
    			@insertedTLAlacak		DECIMAL(18,6),
    			@insertedTLBorc			DECIMAL(18,6),
    			@deletedTLAlacak		DECIMAL(18,6),
    			@deletedTLBorc			DECIMAL(18,6),
    			@deletedCariKart_FID	int,
    			@insertedCariKart_FID	int,
    			@irsaliye_FID			int,
    			@Fatura_ID				int,
    			@insertedUpt_Flg		int,
    			@deletedUpt_Flg			int,
    			@Iptal					bit;
    
    	SELECT  @deletedUpt_Flg			= Upt_Flg,
    			@deletedDovizBorc		= coalesce(DOVIZBORC,0),
    			@deletedDovizAlacak		= coalesce(DOVIZALACAK,0),
    			@deletedCariKart_FID	= coalesce(CariKart_FID, 0),
    			@deletedTLBorc			= coalesce(TLBORC,0),
    			@deletedTLAlacak		= coalesce(TLALACAK,0),
    			@deletedCariKart_FID	= coalesce(CariKart_FID, 0)
    		FROM deleted;
    
    	SELECT  @insertedUpt_Flg		= Upt_Flg,
    			@Fatura_ID				= Fatura_ID,
    			@insertedDovizAlacak	= coalesce(DOVIZALACAK,0),
    			@insertedDovizBorc		= coalesce(DOVIZBORC,0),
    			@insertedCariKart_FID	= coalesce(CariKart_FID, 0),
    			@insertedTLBorc			= coalesce(TLBORC,0),
    			@insertedTLAlacak		= coalesce(TLALACAK,0),
    			@insertedCariKart_FID	= coalesce(CariKart_FID, 0),
    			@Iptal				  = Iptal
    		FROM inserted;
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE FATURA SET Upt_Flg = 1 WHERE (Fatura_ID = @Fatura_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE FATURA SET Upt_Flg = 2 WHERE (Fatura_ID = @Fatura_ID); SET Context_Info 0x44444;
    	end
    
    
    
    	SELECT @irsaliye_FID = IRSALIYE.Irsaliye_ID FROM IRSALIYE WHERE IRSALIYE.Fatura_FID = @Fatura_ID;
    
    	IF (COALESCE(@irsaliye_FID, 0) <> 0) AND ( (SELECT COUNT(IRSALIYE.Irsaliye_ID) FROM IRSALIYE WHERE IRSALIYE.Fatura_FID = @Fatura_ID) = 1 )
    		AND @irsaliye_FID
    			NOT IN (SELECT dbo.FATURADT.Irsaliye_FID FROM FATURADT WHERE FATURADT.IS_IRSALIYEDEN = 1)
    	BEGIN
    		UPDATE IRS SET
    			IRS.Fatura_FID = INS.Fatura_ID,
    			IRS.CariKart_FID = INS.CariKart_FID,
    			IRS.Plasiyer_FID = INS.Plasiyer_FID,
    			IRS.SevkAdres_FID = INS.SevkAdres_FID,
    			IRS.TARIH = INS.TARIH,
    			IRS.DONEM = INS.DONEM,
    			IRS.HESAPKODU = INS.HESAPKODU,
    			IRS.BELGENO = INS.BELGENO,
    			IRS.OZELKOD = INS.OZELKOD,
    			IRS.KDV = INS.KDV,
    			IRS.ACIKLAMA = INS.ACIKLAMA,
    			IRS.MASRAF = INS.MASRAF,
    			IRS.INDIRIM = INS.INDIRIM,
    			IRS.TOPLAM = INS.TOPLAM,
    			IRS.NETBORC = INS.NETBORC,
    			IRS.NETALACAK = INS.NETALACAK,
    			IRS.PARABIRIMI = INS.PARABIRIMI,
    			IRS.ISLEMKURU = INS.ISLEMKURU,
    			IRS.CARIKURU = INS.CARIKURU,
    			IRS.TLBORC = INS.TLBORC,
    			IRS.TLALACAK = INS.TLALACAK,
    			IRS.DOVIZBORC = INS.DOVIZBORC,
    			IRS.DOVIZALACAK = INS.DOVIZALACAK,
    			IRS.KDVDAHIL = INS.KDVDAHIL,
    			IRS.CARIDOVIZI = INS.CARIDOVIZI,
    			IRS.TEVKIFAT_KDVSI = INS.TEVKIFAT_KDVSI,
    			IRS.TEVKIFAT = INS.TEVKIFAT,
    			IRS.HESAPADI = INS.HESAPADI,
    			IRS.SAAT = INS.SAAT,
    			IRS.SATICI = INS.SATICI,
    			IRS.ACIKLAMA2 = INS.ACIKLAMA2,
    			IRS.ACIKLAMA3 = INS.ACIKLAMA3,
    			IRS.ACIKLAMA4 = INS.ACIKLAMA4,
    			IRS.OTV = INS.OTV,
    			IRS.SEVKTARIHI = INS.SEVKTARIHI,
    			IRS.Depolar_FID = INS.Depolar_FID,
    			IRS.VADESI = INS.VADESI,
    			IRS.DONEMNO = INS.DONEMNO,
    			IRS.ONAY = INS.ONAY,
    			IRS.KdvDurumKodu = INS.KdvDurumKodu,
    			IRS.OzelKod_FID = INS.OzelKod_FID,
    			IRS.ToplamMiktar = INS.ToplamMiktar,
    			IRS.ToplamReferansMiktar = INS.ToplamReferansMiktar,
    			IRS.GC_Tipi = INS.GC_Tipi,
    			IRS.Upt_Flg = INS.Upt_Flg,
    			IRS.SECIM = INS.SECIM,
    			IRS.Sube_FID = INS.Sube_FID
    		 FROM IRSALIYE IRS, INSERTED INS
    		 WHERE IRS.Fatura_FID = INS.Fatura_ID;
    	END;
    
    	IF (@insertedCariKart_FID <> @deletedCariKart_FID)
    	BEGIN
    	SET @Fatura_ID = @Fatura_ID;
    
    		IF  (@deletedCariKart_FID <> 0)
    			UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA WHERE CariKart_FID = @deletedCariKart_FID),
    								BORC	= coalesce(BORC, 0)	- coalesce(@deletedDovizBorc, 0),
    								ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedDovizAlacak, 0),
    								TLBORC	= coalesce(TLBORC, 0) - coalesce(@deletedTLBorc, 0),
    								TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLAlacak, 0)
    				WHERE CARIKART.CariKart_ID = @deletedCariKart_FID;
    
    		IF (@insertedCariKart_FID <> 0)
    			UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA WHERE CariKart_FID = @insertedCariKart_FID),
    								BORC	= coalesce(BORC, 0)	 + coalesce(@insertedDovizBorc, 0),
    								ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedDovizAlacak, 0),
    								TLBORC	= coalesce(TLBORC, 0) + coalesce(@insertedTLBorc, 0),
    								TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0)
    				WHERE CARIKART.CariKart_ID = @insertedCariKart_FID;
    
    	END
    	ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    	BEGIN
    
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA WHERE CariKart_FID = @insertedCariKart_FID),
    							BORC	= coalesce(BORC, 0)	+ coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0),
    							ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedDovizAlacak, 0) - coalesce(@deletedDovizAlacak, 0),
    							TLBORC	= coalesce(TLBORC, 0) + coalesce(@insertedTLBorc, 0) - coalesce(@deletedTLBorc, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0) - coalesce(@deletedTLAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedCariKart_FID;
    	END
    
    	if (@insertedTLBorc <> @deletedTLBorc) or (@deletedTLAlacak <> @insertedTLAlacak)
    	if EXISTS(Select * from BAGLIPROJEDT Where IslemKodu like 'FT_%' and Belge_FID = @Fatura_ID)
    		begin
    		Update BAGLIPROJEDT
    		Set Tutar = (coalesce(inserted.NETBORC,0) + coalesce(inserted.NETALACAK,0)) / 100 * Coalesce(Oran,0),
    		Borc = coalesce(inserted.NETBORC,0) / 100 * Coalesce(Oran,0), Alacak = coalesce(inserted.NETALACAK,0) / 100 * Coalesce(Oran,0),
    		TLBorc = coalesce(inserted.TLBORC,0) / 100 * Coalesce(Oran,0), TLAlacak = coalesce(inserted.TLALACAK,0) / 100 * Coalesce(Oran,0)
    		From BAGLIPROJEDT
    		left join inserted on Fatura_ID = Belge_FID
    		Where Belge_FID = @Fatura_ID and BAGLIPROJEDT.IslemKodu like 'FT_%'
    		END
    
    	if @Iptal = 1
    		begin
    		Delete LOTHAREKET where Fatura_FID = @Fatura_ID and FaturaDT_FID in (Select FaturaDT_ID from FATURADT Where Fatura_FID = @Fatura_ID and IS_IRSALIYEDEN = 0)
    		Delete SERIHRKT where Fatura_FID = @Fatura_ID and FaturaDT_FID in (Select FaturaDT_ID from FATURADT Where Fatura_FID = @Fatura_ID and IS_IRSALIYEDEN = 0)
    		end;
    		-- SET NOCOUNT ON added to prevent extra result sets from
    		-- interfering with SELECT statements.
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Fatura_After_Update.md`</small>
