# FN$AylikKarlilik

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Seçilen yıl için aylık satış miktarı, tutar, maliyet, kâr ve tahsilat dağılımı.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Yil` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Ay` | varchar(20) | ✓ |  |
| 2 | `Satilan_Miktar` | decimal(18,6) | ✓ |  |
| 3 | `Satilan_Tutar` | decimal(18,6) | ✓ |  |
| 4 | `Maliyet` | decimal(18,6) | ✓ |  |
| 5 | `Tahsil` | decimal(18,6) | ✓ |  |
| 6 | `Cek_Senet` | decimal(18,6) | ✓ |  |
| 7 | `Havale` | decimal(18,6) | ✓ |  |
| 8 | `PosTahsil` | decimal(18,6) | ✓ |  |
| 9 | `BankaIslem` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, IslemKodu, TARIH`
- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `ALACAK, CariKart_FID, ISLEMKODU, TARIH`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID`
- [View_FATURA](../viewler/View_FATURA.md) — kolonlar: `ISLEMKODU, TARIH, TLBORC`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, DVZTOPLAMMALIYET, ISLEMKODU, ISLEMTARIHI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cad2cf0b8d)"

    ````sql
    
    CREATE Function [dbo].[FN$AylikKarlilik](@Yil as Integer)
     RETURNS @Aylik_Karlilik Table (Ay Varchar(20),Satilan_Miktar Decimal(18,6),Satilan_Tutar Decimal(18,6),Maliyet Decimal(18,6),Tahsil Decimal(18,6),Cek_Senet Decimal(18,6),Havale Decimal(18,6),PosTahsil Decimal(18,6),BankaIslem Decimal(18,6))
    BEGIN
    DECLARE
    	@Gun int,
    	@Gun2 int,
    	@cikan decimal(18,6),
    	@Tutar Decimal(18,6),
    	@Maliyet Decimal (18,6),
    	@Tahsil Decimal (18,6),
    	@Cek_Senet Decimal (18,6),
    	@Havale Decimal(18,6),
    	@BankaIslem Decimal(18,6),
    	@PosTahsil Decimal(18,6)
    
    Set @Gun=1
    While @Gun<=12
    BEGIN
    DECLARE Satislar CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(DVZTOPLAMMALIYET) FROM dbo.View_STOKHAREKETLERI Where MONTH(ISLEMTARIHI)=@Gun and YEAR(ISLEMTARIHI)=@Yil and(ISLEMKODU='IR_Satis' or ISLEMKODU='FT_Satis')
    OPEN Satislar
    FETCH NEXT FROM Satislar INTO @Cikan,@Maliyet
    
    DECLARE Faturalar CURSOR FOR SELECT SUM(TLBORC) FROM dbo.View_FATURA Where MONTH(TARIH)=@Gun and YEAR(TARIH)=@Yil and (ISLEMKODU='FT_Satis')
    OPEN Faturalar
    FETCH NEXT FROM Faturalar INTO @Tutar
    
    DECLARE TAHSIL CURSOR FOR SELECT SUM(CARIEXTR.ALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE MONTH(CARIEXTR.TARIH)=@Gun and YEAR(CARIEXTR.TARIH)=@Yil  and CARIEXTR.ISLEMKODU='KS_Tahsil'
    OPEN TAHSIL
    FETCH NEXT FROM TAHSIL INTO @Tahsil
    
    DECLARE CEKSENET CURSOR FOR SELECT SUM(CARIEXTR.ALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE MONTH(CARIEXTR.TARIH)=@Gun and YEAR(CARIEXTR.TARIH)=@Yil and  (CARIEXTR.ISLEMKODU='CK_CekGiris' or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN CEKSENET
    FETCH NEXT FROM CEKSENET INTO @Cek_Senet
    
    DECLARE HAVALE CURSOR FOR SELECT SUM(CARIEXTR.ALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE MONTH(CARIEXTR.TARIH)=@Gun and YEAR(CARIEXTR.TARIH)=@Yil and (CARIEXTR.ISLEMKODU='BN_GelenHavale') -- or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN HAVALE
    FETCH NEXT FROM HAVALE INTO @Havale
    
    DECLARE BANKA CURSOR FOR SELECT SUM(BANKAISLEM.ALACAK) FROM dbo.BANKAISLEM WHERE MONTH(BANKAISLEM.TARIH)=@Gun and YEAR(BANKAISLEM.TARIH)=@Yil and (BANKAISLEM.ISLEMKODU='BN_BankaIslemi') -- or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN BANKA
    FETCH NEXT FROM BANKA INTO @BankaIslem
    
    DECLARE POS CURSOR FOR SELECT SUM(CARIEXTR.ALACAK) FROM dbo.CARIEXTR INNER JOIN CARIKART ON (CARIKART.CariKart_ID=CARIEXTR.CariKart_FID) WHERE MONTH(CARIEXTR.TARIH)=@Gun and YEAR(CARIEXTR.TARIH)=@Yil and (CARIEXTR.ISLEMKODU='BN_PosKartTahsil') -- or CARIEXTR.ISLEMKODU='CK_SenetGiris' )
    OPEN POS
    FETCH NEXT FROM POS INTO @PosTahsil
    
    INSERT INTO @Aylik_Karlilik(Ay,Satilan_Miktar,Satilan_Tutar,Maliyet,Tahsil,Cek_Senet,Havale,PosTahsil,BankaIslem)
    	Select @Gun,@cikan,@Tutar,@Maliyet,@Tahsil,@Cek_Senet,@Havale,@PosTahsil,@BankaIslem
    CLOSE CEKSENET
    DEALLOCATE CEKSENET
    CLOSE TAHSIL
    DEALLOCATE TAHSIL
    CLOSE Satislar
    DEALLOCATE Satislar
    CLOSE Faturalar
    DEALLOCATE Faturalar
    CLOSE HAVALE
    DEALLOCATE HAVALE
    CLOSE BANKA
    DEALLOCATE BANKA
    CLOSE POS
    DEALLOCATE POS
    
    Set @Gun=@Gun+1
    END
    
    RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$AylikKarlilik.md`</small>
