# __FaturaIptal

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Faturayı silmeden iptal eder — satır miktarlarını sıfırlar, cariyi ve e-fatura bilgilerini temizler, bağlı kasa/banka tahsilatını siler, stok toplamlarını yeniden hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Fatura_ID` | int |  |
| 2 | `@EklenmeSaati` | time |  |
| 3 | `@Kullanici_ID` | int |  |

## Açıklama

Parametreler: `@Fatura_ID`, `@EklenmeSaati`, `@Kullanici_ID`.

1. `FATURADT.GIRENMIKTAR = 0, CIKANMIKTAR = 0` (stok etkisi kalkar).
2. `FATURA`: `CariKart_FID = NULL`, `IPTAL = 1`, `KAPATMA = NULL`, `UUID`, `EFaturaAltDurumu`, `EFaturaDurumKodu`, `EFaturaDurumu` = NULL.
3. `KASAISLEM` ve `BANKAISLEM` (Fatura_FID) silinir.
4. `TABLODEGKISI`'ne `DOSYAADI = 'FATURASILINEN'` kaydı.
5. `SP$FisStokToplamlari(@Fatura_ID, 'F')`.

Geri alma: `__FaturaIptalKaldir`.

**Dikkat:** e-Fatura UUID'si silinir; GİB'e gönderilmiş bir faturanın iptali GİB tarafında ayrıca yapılmalıdır (bu SP sadece yerel kaydı iptal eder).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md)
- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, EFaturaAltDurumu, EFaturaDurumKodu, EFaturaDurumu, Iptal, KAPATMA, UUID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR`
- [KASAISLEM](../tablolar/KASAISLEM.md)
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, Tablo_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b5859debab)"

    ````sql
    
    CREATE  PROCEDURE [dbo].[__FaturaIptal]
    	@Fatura_ID int,
    	@EklenmeSaati time,
    	@Kullanici_ID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	UPDATE FATURADT SET GIRENMIKTAR = 0, CIKANMIKTAR = 0 WHERE Fatura_FID = @Fatura_ID
    
    	UPDATE FATURA SET CariKart_FID = NULL, IPTAL = 1, KAPATMA = NULL, UUID= null, EFaturaAltDurumu=null, EFaturaDurumKodu=null, EFaturaDurumu = null WHERE Fatura_ID = @Fatura_ID
    
    	IF ((SELECT COUNT(KasaIslem_ID) FROM KASAISLEM WHERE Fatura_FID = @Fatura_ID) > 0)
    	BEGIN
    		DELETE KASAISLEM WHERE Fatura_FID = @Fatura_ID
    	END
    
    	IF ((SELECT COUNT(BankaIslem_ID) FROM BANKAISLEM WHERE Fatura_FID = @Fatura_ID) > 0)
    	BEGIN
    		DELETE BANKAISLEM WHERE Fatura_FID = @Fatura_ID
    	END
    
    	INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMESAATI, DE_KULLANICI_ID, DE_KULLANICIADI, Tablo_FID) VALUES ('FATURASILINEN', @EklenmeSaati, @Kullanici_ID, (SELECT ISNULL(ADISOYADI, KULLANICI) FROM VerimSQL.dbo.KULLANICI WHERE Kullanici_ID = @Kullanici_ID), @Fatura_ID)
    
    	EXECUTE [dbo].[SP$FisStokToplamlari] @Fatura_ID,'F'
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaIptal.md`</small>
