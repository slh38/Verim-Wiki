# __AltStokIslemleri

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir belge satırının varyant kırılımını TVP (__GeraAltStok) ile ALTSTOK'a yazar (GeraPOS).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@TabloId` | int |  |
| 2 | `@AlanAdi` | varchar(30) |  |
| 3 | `@AltStok` | __GeraAltStok |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStokSiparis_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, Seviye, StokFisiDT_FID, StokFisi_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 356a64353a)"

    ````sql
    CREATE PROCEDURE [dbo].[__AltStokIslemleri]
    	@TabloId INT,
    	@AlanAdi VARCHAR(30),
    	@AltStok AS __GeraAltStok READONLY
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@Boyut1Id INT,
    		@Boyut2Id INT,
    		@FaturaId INT,
    		@FaturaDtId INT,
    		@IrsaliyeId INT,
    		@StokFisiId INT,
    		@StokFisiDtId INT,
    		@StokKartId INT,
    		@Miktari DECIMAL(18,6),
    		@Birimi VARCHAR(10),
    		@DepolarFId INT,
    		@Lokasyon VARCHAR(20),
    		@GirenMiktar DECIMAL(18, 6),
    		@CikanMiktar DECIMAL(18, 6),
    		@AltStokSablonFId INT,
    		@AltStokSiparisFId INT,
    		@RefCarp DECIMAL(18, 6),
    		@BoyutAdresi VARCHAR(20),
    		@KarsiAltStokFId INT,
    		@Seviye SMALLINT,
    		@GCTipi SMALLINT,
    		@Say INT,
    		@Id INT
    
    	SET @Say = (SELECT COUNT(SiraID) FROM @AltStok)
    	SET	@Id = 1
    
    	IF(@AlanAdi = 'FaturaDT_FID')
    	BEGIN
    		IF((SELECT COUNT(AltStok_ID) FROM ALTSTOK WITH(NOLOCK) WHERE FaturaDT_FID = @TabloId) > 0)
    		BEGIN
    			DELETE ALTSTOK WHERE FaturaDT_FID = @TabloId
    		END
    	END
    	ELSE IF(@AlanAdi = 'StokFisiDT_FID')
    	BEGIN
    		IF((SELECT COUNT(AltStok_ID) FROM ALTSTOK WITH(NOLOCK) WHERE StokFisiDT_FID = @TabloId) > 0)
    		BEGIN
    			DELETE ALTSTOK WHERE StokFisiDT_FID = @TabloId
    		END
    	END
    
    	WHILE(@Id <= @Say)
    	BEGIN
    		SET	@Boyut1Id = (SELECT BOYUT1_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@Boyut2Id = (SELECT BOYUT2_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@FaturaId = (SELECT Fatura_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@IrsaliyeId = (SELECT Irsaliye_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@StokFisiId = (SELECT StokFisi_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@StokFisiDtId = (SELECT StokFisiDT_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@FaturaDtId = (SELECT FaturaDT_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@StokKartId = (SELECT StokKart_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@Miktari = (SELECT MIKTARI FROM @AltStok WHERE SiraID = @Id)
    		SET	@Birimi = (SELECT BIRIMI FROM @AltStok WHERE SiraID = @Id)
    		SET	@DepolarFId = (SELECT Depolar_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@Lokasyon = (SELECT LOKASYON FROM @AltStok WHERE SiraID = @Id)
    		SET	@GirenMiktar = (SELECT GIRENMIKTAR FROM @AltStok WHERE SiraID = @Id)
    		SET	@CikanMiktar = (SELECT CIKANMIKTAR FROM @AltStok WHERE SiraID = @Id)
    		SET	@AltStokSablonFId = (SELECT AltStokSablonu_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@AltStokSiparisFId = (SELECT AltStokSiparis_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@RefCarp = (SELECT REFCARP FROM @AltStok WHERE SiraID = @Id)
    		SET	@BoyutAdresi = (SELECT BoyutAdresi FROM @AltStok WHERE SiraID = @Id)
    		SET	@KarsiAltStokFId = (SELECT KarsiAltStok_FID FROM @AltStok WHERE SiraID = @Id)
    		SET	@Seviye = (SELECT Seviye FROM @AltStok WHERE SiraID = @Id)
    		SET	@GCTipi = (SELECT GC_Tipi FROM @AltStok WHERE SiraID = @Id)
    
    		INSERT INTO ALTSTOK (BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, StokFisi_FID, StokFisiDT_FID, FaturaDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID, LOKASYON, GIRENMIKTAR, CIKANMIKTAR, AltStokSablonu_FID, AltStokSiparis_FID, REFCARP, BoyutAdresi, KarsiAltStok_FID, Seviye, GC_Tipi) VALUES (@Boyut1Id, @Boyut2Id, @FaturaId, @IrsaliyeId, @StokFisiId, @StokFisiDtId, @FaturaDTId, @StokKartId, @Miktari, @Birimi, @DepolarFId, @Lokasyon, @GirenMiktar, @CikanMiktar, @AltStokSablonFId, @AltStokSiparisFId, @RefCarp, @BoyutAdresi, @KarsiAltStokFId, @Seviye, @GCTipi)
    
    		SET @Id = @Id + 1
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AltStokIslemleri.md`</small>
