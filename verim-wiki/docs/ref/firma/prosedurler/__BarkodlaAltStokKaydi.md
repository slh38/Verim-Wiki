# __BarkodlaAltStokKaydi

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Barkod okutularak eklenen fatura satırı için ilgili varyantın ALTSTOK kaydını oluşturur.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDt_Id` | int |  |
| 2 | `@Barkod` | varchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, Seviye, StokKart_FID`

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMI, CIKANMIKTAR, Depolar_FID, FaturaDT_ID, Fatura_FID, GC_Tipi, GIRENMIKTAR, MIKTARI, REFCARP, SEVIYE, StokKart_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `Fatura_FID, Irsaliye_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID`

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5a1d9497fa)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__BarkodlaAltStokKaydi]
    	@FaturaDt_Id INT,
    	@Barkod VARCHAR(30)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@Boyut1Id INT,
    		@Boyut2Id INT,
    		@FaturaId INT,
    		@IrsaliyeId INT,
    		@StokKartId INT,
    		@Miktari DECIMAL(18,6),
    		@Birimi VARCHAR(10),
    		@DepolarFId INT,
    		@Lokasyon VARCHAR(20),
    		@GirenMiktar DECIMAL(18, 6),
    		@CikanMiktar DECIMAL(18, 6),
    		@AltStokSablonFId INT,
    		@RefCarp DECIMAL(18, 6),
    		@BoyutAdresi VARCHAR(20),
    		@KarsiAltStokFId INT,
    		@Seviye SMALLINT,
    		@GCTipi SMALLINT
    
    	IF((SELECT COUNT(AltStok_ID) FROM ALTSTOK WITH(NOLOCK) WHERE FaturaDT_FID = @FaturaDt_Id) > 0)
    	BEGIN
    		DELETE ALTSTOK WHERE FaturaDT_FID = @FaturaDt_Id
    	END
    
    	SELECT @Boyut1Id = BOYUT1_FID, @Boyut2Id = BOYUT2_FID FROM BARKOD WHERE BARKODU = @Barkod
    	SELECT
    		@FaturaId = Fatura_FID, @StokKartId = StokKart_FID, @Miktari = MIKTARI, @GirenMiktar = GIRENMIKTAR,
    		@CikanMiktar = CIKANMIKTAR, @Birimi = BIRIMI, @DepolarFId = Depolar_FID, @RefCarp = REFCARP,
    		@GCTipi = GC_Tipi, @Seviye = SEVIYE
    	FROM FATURADT WHERE FaturaDT_ID = @FaturaDt_Id
    	SELECT @IrsaliyeId = Irsaliye_ID FROM IRSALIYE WHERE Fatura_FID = @FaturaId
    	SELECT @AltStokSablonFId = AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @StokKartId
    
    	SET	@BoyutAdresi = (CONVERT(VARCHAR, @Boyut1Id) + '.' + CONVERT(VARCHAR, @Boyut2Id))
    
    	INSERT INTO ALTSTOK (BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, FaturaDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID, LOKASYON, GIRENMIKTAR, CIKANMIKTAR, AltStokSablonu_FID, REFCARP, BoyutAdresi, KarsiAltStok_FID, Seviye, GC_Tipi)
    				VALUES (@Boyut1Id, @Boyut2Id, @FaturaId, @IrsaliyeId, @FaturaDt_Id, @StokKartId, @Miktari, @Birimi, @DepolarFId, @Lokasyon, @GirenMiktar, @CikanMiktar, @AltStokSablonFId, @RefCarp, @BoyutAdresi, @KarsiAltStokFId, @Seviye, @GCTipi)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BarkodlaAltStokKaydi.md`</small>
