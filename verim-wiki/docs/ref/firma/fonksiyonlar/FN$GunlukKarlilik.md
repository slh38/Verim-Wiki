# FN$GunlukKarlilik

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> İki tarih arası (isteğe göre plasiyer) günlük satış, indirim, KDV, maliyet ve kâr özeti.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Tarih1` | datetime |  |
| 2 | `@Tarih2` | datetime |  |
| 3 | `@Plasiyer` | varchar(20) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Tarih` | datetime | ✓ |  |
| 2 | `Satilan_Miktar` | decimal(18,6) | ✓ |  |
| 3 | `Indirim` | decimal(18,6) | ✓ |  |
| 4 | `AltInd` | decimal(18,6) | ✓ |  |
| 5 | `Satilan_Tutar` | decimal(18,6) | ✓ |  |
| 6 | `KDV` | decimal(18,6) | ✓ |  |
| 7 | `Maliyet` | decimal(18,6) | ✓ |  |
| 8 | `Masraf` | decimal(18,6) | ✓ |  |
| 9 | `Personel` | decimal(18,6) | ✓ |  |
| 10 | `Havale` | decimal(18,6) | ✓ |  |
| 11 | `Pos` | decimal(18,6) | ✓ |  |
| 12 | `Nakit` | decimal(18,6) | ✓ |  |
| 13 | `CekSenet` | decimal(18,6) | ✓ |  |
| 14 | `Plasiyer` | varchar(20) | ✓ |  |
| 15 | `BankaIslem` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, IslemKodu, SATICIADI, TARIH`
- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `BORC, CariKart_FID, ISLEMKODU, SATICIADI, TARIH, TLALACAK`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, IslemKodu`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `ALTIND, CIKANMIKTAR, DVZTOPLAMMALIYET, INDTL, ISLEMKODU, ISLEMTARIHI, KDVTL, SATICI, STOKDOVIZEDERI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 91ba577571)"

    ````sql
    
    CREATE Function [dbo].[FN$GunlukKarlilik](@Tarih1 as DateTime,@Tarih2 as DateTime,@Plasiyer Varchar(20))
    RETURNS @Gunluk_Karlilik Table (Tarih  dateTime,Satilan_Miktar Decimal(18,6),Indirim Decimal(18,6),AltInd Decimal(18,6),Satilan_Tutar Decimal(18,6),KDV Decimal(18,6),Maliyet Decimal(18,6),Masraf Decimal(18,6),Personel Decimal(18,6),Havale Decimal(18,6),Pos Decimal(18,6),Nakit Decimal(18,6),CekSenet Decimal(18,6),Plasiyer Varchar(20),BankaIslem Decimal(18,6))
    BEGIN
    DECLARE
    	@Gun datetime,
    	@Gun2 datetime,
    	@cikan decimal(18,6),
    	@Tutar Decimal(18,6),
    	@Maliyet Decimal (18,6),
    	@Masraf Decimal (18,6),
    	@Personel Decimal (18,6),
    	@Ind Decimal(18,6),
    	@Alt Decimal(18,6),
    	@Havale Decimal(18,6),
    	@KdvTL decimal(18,6),
    	@Pos Decimal(18,6),
    	@Nakit Decimal(18,6),
    	@CekSenet Decimal(18,6),
    	@BankaIslem Decimal(18,6),
    	@Satici Varchar(20)
    
    Set @Gun=@Tarih1
    While @Gun<=@Tarih2
    BEGIN
    IF @Plasiyer=''
    BEGIN
    DECLARE Satislar CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI),SUM(INDTL),sum(ALTIND),SUM(KDVTL),SUM(DVZTOPLAMMALIYET) FROM dbo.View_STOKHAREKETLERI Where ISLEMTARIHI=@Gun and (ISLEMKODU='IR_Satis' or ISLEMKODU='FT_Satis')
    OPEN Satislar
    FETCH NEXT FROM Satislar INTO @Cikan,@Tutar,@Ind,@Alt,@KdvTL,@Maliyet
    
    DECLARE MASRAF CURSOR FOR SELECT SUM(CARIEXTR.BORC) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and CARIKART.ISLEMKODU='CRK_Masraf' and CARIEXTR.ISLEMKODU<>'CR_BorcDekontu'
    OPEN MASRAF
    FETCH NEXT FROM MASRAF INTO @Masraf
    
    DECLARE NAKIT CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='KS_Tahsil'
    OPEN NAKIT
    FETCH NEXT FROM NAKIT INTO @Nakit
    
    
    DECLARE HAVALE CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='BN_GelenHavale'
    OPEN HAVALE
    FETCH NEXT FROM HAVALE INTO @Havale
    
    DECLARE CEK CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and (CARIEXTR.ISLEMKODU='CK_CekGiris' or CARIEXTR.ISLEMKODU='CK_SenetGiris')
    OPEN CEK
    FETCH NEXT FROM CEK INTO @CekSenet
    
    DECLARE POS CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='BN_PosKartTahsil'
    OPEN POS
    FETCH NEXT FROM POS INTO @Pos
    
    DECLARE BANKA CURSOR FOR SELECT SUM(BANKAISLEM.ALACAK) FROM dbo.BANKAISLEM WHERE BANKAISLEM.TARIH=@Gun  and (BANKAISLEM.ISLEMKODU='BN_BankaIslemi') -- or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN BANKA
    FETCH NEXT FROM BANKA INTO @BankaIslem
    
    DECLARE PERSONEL CURSOR FOR SELECT SUM(CARIEXTR.BORC) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and CARIKART.ISLEMKODU='CRK_Personel'
    OPEN PERSONEL
    FETCH NEXT FROM PERSONEL INTO @Personel
    
    SET @Satici=''
    
    END
    		ELSE
    BEGIN
    DECLARE Satislar CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI),SUM(INDTL),sum(ALTIND),SUM(KDVTL),SUM(DVZTOPLAMMALIYET) FROM dbo.View_STOKHAREKETLERI Where ISLEMTARIHI=@Gun and (ISLEMKODU='IR_Satis' or ISLEMKODU='FT_Satis')and SATICI=@Plasiyer
    OPEN Satislar
    FETCH NEXT FROM Satislar INTO @Cikan,@Tutar,@Ind,@Alt,@KdvTL,@Maliyet
    
    DECLARE MASRAF CURSOR FOR SELECT SUM(CARIEXTR.BORC) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and CARIKART.ISLEMKODU='CRK_Masraf'and CARIEXTR.SATICIADI=@Plasiyer
    OPEN MASRAF
    FETCH NEXT FROM MASRAF INTO @Masraf
    
    DECLARE NAKIT CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='KS_Tahsil' and CARIEXTR.SATICIADI=@Plasiyer
    OPEN NAKIT
    FETCH NEXT FROM NAKIT INTO @Nakit
    
    
    DECLARE HAVALE CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='BN_GelenHavale' and CARIEXTR.SATICIADI=@Plasiyer
    OPEN HAVALE
    FETCH NEXT FROM HAVALE INTO @Havale
    
    DECLARE CEK CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and (CARIEXTR.ISLEMKODU='CK_CekGiris' or CARIEXTR.ISLEMKODU='CK_SenetGiris') and CARIEXTR.SATICIADI=@Plasiyer
    OPEN CEK
    FETCH NEXT FROM CEK INTO @CekSenet
    
    DECLARE POS CURSOR FOR SELECT SUM(CARIEXTR.TLALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and (CARIKART.ISLEMKODU<>'CRK_Masraf' or CARIKART.ISLEMKODU<>'CRK_Personel') and CARIEXTR.ISLEMKODU='BN_PosKartTahsil' and CARIEXTR.SATICIADI=@Plasiyer
    OPEN POS
    FETCH NEXT FROM POS INTO @Pos
    
    DECLARE BANKA CURSOR FOR SELECT SUM(BANKAISLEM.ALACAK) FROM dbo.BANKAISLEM WHERE BANKAISLEM.TARIH=@Gun  and (BANKAISLEM.ISLEMKODU='BN_BankaIslemi') and BANKAISLEM.SATICIADI=@Plasiyer -- or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN BANKA
    FETCH NEXT FROM BANKA INTO @BankaIslem
    
    DECLARE PERSONEL CURSOR FOR SELECT SUM(CARIEXTR.BORC) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE CARIEXTR.TARIH=@Gun and CARIKART.ISLEMKODU='CRK_Personel' and CARIEXTR.SATICIADI=@Plasiyer
    OPEN PERSONEL
    FETCH NEXT FROM PERSONEL INTO @Personel
    
    END
    
    INSERT INTO @Gunluk_Karlilik(Tarih,Satilan_Miktar,Satilan_Tutar,Maliyet,Indirim ,AltInd ,KDV,Masraf,Personel,Havale,Pos,Nakit,CekSenet,Plasiyer,BankaIslem)
    	Select @Gun,@cikan,@Tutar,@Maliyet,@Ind,@Alt,@KdvTL,@Masraf,@Personel,@Havale,@Pos,@Nakit,@CekSenet,@Plasiyer,@BankaIslem
    CLOSE PERSONEL
    DEALLOCATE PERSONEL
    CLOSE MASRAF
    DEALLOCATE MASRAF
    CLOSE HAVALE
    DEALLOCATE HAVALE
    CLOSE CEK
    DEALLOCATE CEK
    CLOSE NAKIT
    DEALLOCATE NAKIT
    CLOSE POS
    DEALLOCATE POS
    CLOSE Satislar
    DEALLOCATE Satislar
    CLOSE BANKA
    DEALLOCATE BANKA
    Set @Gun=@Gun+1
    END
    
    RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$GunlukKarlilik.md`</small>
