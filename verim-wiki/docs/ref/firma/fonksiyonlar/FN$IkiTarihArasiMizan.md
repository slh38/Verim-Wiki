# FN$IkiTarihArasiMizan

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> İki tarih arası mizan: HESAPPLANI'deki her hesap için MUHFISIDT'de kodu o hesapla başlayan satırların borç/alacak toplamı (imleçle). @kapanisvar = 0 ise MH_KapanisFisi hariç tutulur.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Tarih1` | datetime |  |
| 2 | `@Tarih2` | datetime |  |
| 3 | `@kapanisvar` | bit |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `HesapKodu` | varchar(30) | ✓ |  |
| 2 | `HesapAdi` | varchar(100) | ✓ |  |
| 3 | `Borc` | decimal(18,6) | ✓ |  |
| 4 | `Alacak` | decimal(18,6) | ✓ |  |
| 5 | `Seviye` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `ALACAK, BORC, HESAPADI, HESAPKODU, SEVIYE`
- [MUHFISI](../tablolar/MUHFISI.md) — kolonlar: `ISLEMKODU, MuhFisi_ID`
- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ALACAK, BORC, HESAPKODU, MuhFisi_FID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2025-02-24 13:09:29 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e0e5be3089)"

    ````sql
    CREATE Function [dbo].[FN$IkiTarihArasiMizan](@Tarih1 as DateTime,@Tarih2 as DateTime,@kapanisvar bit)
    RETURNS @Mizan Table (HesapKodu Varchar(30),HesapAdi Varchar(100),Borc Decimal(18,6),Alacak Decimal(18,6),Seviye int)
    	BEGIN
    	DECLARE
    	@HesapKodu Varchar(30),
    	@HesapAdi Varchar(100),
    	@Borc2 decimal(18,6),
    	@Alacak2 decimal(18,6),
    	@insertedBorc decimal(18,6),
    	@insertedAlacak decimal(18,6),
    	@insertedHesapKodu Varchar(30),
    	@insertedHesapAdi Varchar(100),
    	@insertedSeviye int
    
    
    	DECLARE HesapPlanlari CURSOR FOR SELECT  BORC, ALACAK, HESAPKODU,HESAPADI,SEVIYE FROM HESAPPLANI
    	OPEN HesapPlanlari
    	FETCH NEXT FROM HesapPlanlari INTO @insertedBorc, @insertedAlacak, @insertedHesapKodu,@insertedHesapAdi,@insertedSeviye
    	WHILE @@FETCH_STATUS<>-1
    	BEGIN
    
    
    
    	IF @kapanisvar=0
    	BEGIN
    	SELECT @Borc2=sum(MUHFISIDT.BORC),@Alacak2=sum(MUHFISIDT.ALACAK) from MUHFISIDT
    	LEFT JOIN MUHFISI ON MUHFISI.MuhFisi_ID=MUHFISIDT.MuhFisi_FID
    	Where HESAPKODU Like @insertedHesapKodu+'%' and MUHFISIDT.TARIH>=@Tarih1 and MUHFISIDT.TARIH<=@Tarih2 and MUHFISI.ISLEMKODU<>'MH_KapanisFisi'
    	END
    	ELSE
    	BEGIN
    	SELECT @Borc2=sum(BORC),@Alacak2=sum(ALACAK) from MUHFISIDT
    	Where HESAPKODU Like @insertedHesapKodu+'%' and TARIH>=@Tarih1 and TARIH<=@Tarih2
    	END
    	SET  @HesapKodu=@insertedHesapKodu
    	SET @HesapAdi=@insertedHesapAdi
    
    	INSERT INTO @Mizan(HesapKodu,HesapAdi,Borc,Alacak,Seviye)
    	Select @HesapKodu,@HesapAdi,@Borc2,@Alacak2,@insertedSeviye
    
    		FETCH NEXT FROM HesapPlanlari INTO @insertedBorc, @insertedAlacak, @insertedHesapKodu,@insertedHesapAdi,@insertedSeviye
    	END
    	CLOSE HesapPlanlari
    	DEALLOCATE HesapPlanlari
    	RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$IkiTarihArasiMizan.md`</small>
