# __GeraPOSTetikleme

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Süreye bağlı ek ücret — açık adisyonlardaki satırlar __STOKTETIKLEME'de tanımlı süreyi aşınca satır fiyatına ek ücret ekler (ör. oturum/saatlik ücretli ürünler) ve fatura toplamlarını yeniden hesaplar.

## Açıklama

Periyodik çalıştırılmak üzere yazılmış (zamanlayıcıdan/POS'tan çağrılıyor olmalı; DB içinde çağıranı yok).

1. Açık adisyonların (`KAPATMA = '-'` ve `ACIKLAMA4 = 'AdisyonFisi'`) `__STOKTETIKLEME`'de tanımlı stoklara ait satırlarını alır.
2. `DATEDIFF(MINUTE, FATURADT.SEVKTARIHI, GETDATE()) > Sure` ise ve masa "kullanımda değilse" (bkz. sorun):
    - `TekSeferMi = 1` ve daha önce uygulanmamışsa (`BIRIMFIYAT = ANABIRIMFIYAT`): birim fiyata `Miktar × BirimFiyat` ek ücret ekler, satırın tutar/KDV alanlarını ve `SEVKTARIHI`'ni günceller, `__FATURASTOKDETAYI`'na 'Tek Seferlik İlave oturum ücreti' kaydı yazar.
    - Değilse her periyotta tekrar ekler.
3. Fatura başlığı toplamlarını satırlardan yeniden hesaplar.

## Sorunlar

- `__MASALAR.Kullanimda` hiçbir yerde set edilmediği için masa kontrolü anlamsız.
- `SEVKTARIHI` çekirdekte sevk tarihi; burada **satırın sipariş zamanı** olarak kullanılıyor (sektörel yeniden kullanım).
- KDV, toplam tutarın içinden değil üstüne hesaplanıyor; KDV dahil fiyatlarda tutarsız olabilir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ARATOPLAM, Borc, DOVIZBORC, NETBORC, TLBORC, TOPLAM`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMFIYAT, DVZBIRIMFIYAT, KDVSIZTOPLAM, KDVTL, SATIRKARI, SATIRTUTARI, SEVKTARIHI, STOKDOVIZEDERI, SatirEderiTL, TOPLAM`
- [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md) — kolonlar: `FaturaDT_FID, FaturaStokDetayAciklama, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati`

## Okuduğu tablolar / view'lar

- [__MASALAR](../tablolar/__MASALAR.md) — kolonlar: `ID, Kullanimda`
- [__STOKTETIKLEME](../tablolar/__STOKTETIKLEME.md) — kolonlar: `BirimFiyat, StokKart_FID, Sure, TekSeferMi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:50 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4c35c04483)"

    ````sql
    CREATE PROCEDURE [dbo].[__GeraPOSTetikleme]
    AS
    BEGIN
    SET NOCOUNT ON;
    DECLARE @FaturaDTIDleri TABLE (
    	ID INT NOT NULL IDENTITY(1, 1),
    	FaturaDT_ID INT NOT NULL,
    	SEVKTARIHI DATETIME NOT NULL,
    	StokKart_FID INT NOT NULL)
    
    INSERT INTO @FaturaDTIDleri SELECT FaturaDT_ID, SEVKTARIHI, StokKart_FID FROM FATURADT WHERE Fatura_FID IN (SELECT Fatura_ID FROM FATURA WHERE KAPATMA = '-' AND ACIKLAMA4 = 'AdisyonFisi') AND StokKart_FID IN (SELECT StokKart_FID FROM __STOKTETIKLEME)
    
    DECLARE @AcikFaturaSayisi INT = (SELECT COUNT(ID) FROM @FaturaDTIDleri)
    DECLARE @Dongu INT = 1
    WHILE(@Dongu <= @AcikFaturaSayisi)
    BEGIN
    	IF((SELECT DATEDIFF(MINUTE, (SELECT SEVKTARIHI FROM @FaturaDTIDleri WHERE ID = @Dongu),GETDATE())) > (SELECT Sure FROM __STOKTETIKLEME WHERE StokKart_FID = (SELECT StokKart_FID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    	BEGIN
    		-- Masa acik degilse islem al
    		IF((SELECT Kullanimda FROM __MASALAR WHERE ID = (SELECT PerFatura_FID FROM FATURA WHERE Fatura_ID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))) = 0)
    		BEGIN
    			-- Tek Seferlik Artirim
    			IF((SELECT TekSeferMi FROM __STOKTETIKLEME WHERE StokKart_FID = (SELECT StokKart_FID FROM @FaturaDTIDleri WHERE ID = @Dongu)) = 1)
    			BEGIN
    				-- Daha once islem yapilmis mi
    				IF((SELECT BIRIMFIYAT FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)) = (SELECT ANABIRIMFIYAT FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    				BEGIN
    					-- Update FaturaDT
    					DECLARE @_SatirBirimFiyati DECIMAL(18,6) = (SELECT BIRIMFIYAT FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin Birim Fiyati
    					DECLARE @_SatirMiktari DECIMAL(18,6) = (SELECT MIKTARI FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin Miktari
    					DECLARE @_SatirKDVOrani DECIMAL(18,6) = (SELECT KDV FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin KDV Orani
    					DECLARE @_IlaveUcret DECIMAL(18,6) = (SELECT BirimFiyat FROM __STOKTETIKLEME WHERE StokKart_FID = (SELECT StokKart_FID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin �lave Fiyati
    					DECLARE @_IslemSonrasiBirimFiyat DECIMAL(18,6) = (@_SatirBirimFiyati + (@_SatirMiktari * @_IlaveUcret))
    					DECLARE @_IslemSonrasiToplamFiyat DECIMAL(18,6) = (@_IslemSonrasiBirimFiyat * @_SatirMiktari)
    					DECLARE @_IslemSonrasiToplamKDV DECIMAL(18,6) = ((@_IslemSonrasiToplamFiyat * @_SatirKDVOrani) / 100)
    
    					UPDATE FATURADT SET
    						BIRIMFIYAT = @_IslemSonrasiBirimFiyat,
    						TOPLAM = @_IslemSonrasiToplamFiyat,
    						KDVTL = @_IslemSonrasiToplamKDV,
    						DVZBIRIMFIYAT = @_IslemSonrasiBirimFiyat,
    						STOKDOVIZEDERI = @_IslemSonrasiBirimFiyat,
    						SEVKTARIHI = GETDATE(),
    						KDVSIZTOPLAM = (@_IslemSonrasiToplamFiyat - @_IslemSonrasiToplamKDV),
    						SATIRTUTARI = @_IslemSonrasiToplamFiyat,
    						SATIRKARI = @_IslemSonrasiToplamFiyat,
    						SatirEderiTL = (@_IslemSonrasiToplamFiyat - @_IslemSonrasiToplamKDV)
    					WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)
    					-------------------
    
    					-- StokDetayTablosuna Insert Yapiliyor
    					INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetayAciklama) VALUES
    					(
    						(SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu),
    						-1,
    						ISNULL(@_IlaveUcret,0),
    						'Tek Seferlik �lave oturum �creti'
    					)
    					-------------------
    
    					-- Update Fatura
    					DECLARE @_FaturaKDVsizToplam DECIMAL(18,6) = (SELECT SUM(KDVSIZTOPLAM) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    					DECLARE @_FaturaToplam DECIMAL(18,6) = (SELECT SUM(TOPLAM) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    					DECLARE @_FaturaKDVToplam DECIMAL(18,6) = (SELECT SUM(KDVTL) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    
    					UPDATE FATURA SET
    						TOPLAM = @_FaturaKDVsizToplam,
    						ARATOPLAM = @_FaturaKDVsizToplam,
    						NETBORC = @_FaturaToplam,
    						TLBORC = @_FaturaToplam,
    						DOVIZBORC = @_FaturaToplam,
    						Borc = @_FaturaToplam
    						WHERE Fatura_ID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))
    					----------------
    				END --Onceki islem kontrolu sonu
    			END -- Tek seferlik sonu
    			ELSE
    			BEGIN -- Surekli ekleme
    				-- Update FaturaDT
    					DECLARE @DakikaCarpani INT = ((SELECT DATEDIFF(MINUTE, (SELECT SEVKTARIHI FROM @FaturaDTIDleri WHERE ID = @Dongu),GETDATE())) / ((SELECT Sure FROM __STOKTETIKLEME WHERE StokKart_FID = (SELECT StokKart_FID FROM @FaturaDTIDleri WHERE ID = @Dongu))))-- Kac kere sureyi asti
    					DECLARE @SatirBirimFiyati DECIMAL(18,6) = (SELECT BIRIMFIYAT FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin Birim Fiyati
    					DECLARE @SatirMiktari DECIMAL(18,6) = (SELECT MIKTARI FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin Miktari
    					DECLARE @SatirKDVOrani DECIMAL(18,6) = (SELECT KDV FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin KDV Orani
    					DECLARE @IlaveUcret DECIMAL(18,6) = (SELECT BirimFiyat FROM __STOKTETIKLEME WHERE StokKart_FID = (SELECT StokKart_FID FROM @FaturaDTIDleri WHERE ID = @Dongu))-- Satirin �lave Fiyati
    					DECLARE @IslemSonrasiBirimFiyat DECIMAL(18,6) = (@SatirBirimFiyati + (@SatirMiktari * (@IlaveUcret * @DakikaCarpani)))
    					DECLARE @IslemSonrasiToplamFiyat DECIMAL(18,6) = (@IslemSonrasiBirimFiyat * @SatirMiktari)
    					DECLARE @IslemSonrasiToplamKDV DECIMAL(18,6) = ((@IslemSonrasiToplamFiyat * @SatirKDVOrani) / 100)
    
    					UPDATE FATURADT SET
    						BIRIMFIYAT = @IslemSonrasiBirimFiyat,
    						TOPLAM = @IslemSonrasiToplamFiyat,
    						KDVTL = @IslemSonrasiToplamKDV,
    						DVZBIRIMFIYAT = @IslemSonrasiBirimFiyat,
    						STOKDOVIZEDERI = @IslemSonrasiBirimFiyat,
    						SEVKTARIHI = GETDATE(),
    						KDVSIZTOPLAM = (@IslemSonrasiToplamFiyat - @IslemSonrasiToplamKDV),
    						SATIRTUTARI = @IslemSonrasiToplamFiyat,
    						SATIRKARI = @IslemSonrasiToplamFiyat,
    						SatirEderiTL = (@IslemSonrasiToplamFiyat - @IslemSonrasiToplamKDV)
    					WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)
    					-------------------
    
    					-- StokDetayTablosuna Insert Yapiliyor
    					INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetayAciklama) VALUES
    					(
    						(SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu),
    						-1,
    						ISNULL(@IlaveUcret,0),
    						'�lave oturum �creti'
    					)
    					-------------------
    
    					-- Update Fatura
    					DECLARE @FaturaKDVsizToplam DECIMAL(18,6) = (SELECT SUM(KDVSIZTOPLAM) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    					DECLARE @FaturaToplam DECIMAL(18,6) = (SELECT SUM(TOPLAM) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    					DECLARE @FaturaKDVToplam DECIMAL(18,6) = (SELECT SUM(KDVTL) FROM FATURADT WHERE Fatura_FID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu)))
    
    					UPDATE FATURA SET
    						TOPLAM = @FaturaKDVsizToplam,
    						ARATOPLAM = @FaturaKDVsizToplam,
    						NETBORC = @FaturaToplam,
    						TLBORC = @FaturaToplam,
    						DOVIZBORC = @FaturaToplam,
    						Borc = @FaturaToplam
    						WHERE Fatura_ID = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = (SELECT FaturaDT_ID FROM @FaturaDTIDleri WHERE ID = @Dongu))
    					----------------
    			END -- Surekli ekleme sonu
    		END -- Masa acikk mi sonu
    	END	-- S�re Ge�mi�se
    	SET @Dongu = @Dongu +1
    END -- While Sonu
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSTetikleme.md`</small>
