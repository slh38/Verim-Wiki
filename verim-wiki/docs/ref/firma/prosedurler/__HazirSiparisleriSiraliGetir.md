# __HazirSiparisleriSiraliGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Satırları 'SP_Hazir' olan siparişleri (stoğa göre sıralı) sevkiyat ekranı için listeler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ARATOPLAM, ASAMADURUMU, Adresler_FID, Alacak, BELGENO, BankaIslem_FID, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, DipIsktOrani, EkVergiler, FaturaAdres_FID, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OZELKOD2` …
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, DURUMKODU, Siparis_FID, StokKart_FID`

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
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1a4107598e)"

    ````sql
    
    	CREATE PROCEDURE [dbo].[__HazirSiparisleriSiraliGetir]
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    
    		DECLARE @SiparisId TABLE(
    			siparisId int
    		)
    
    		DECLARE @SipId INT
    		DECLARE CRS CURSOR FOR
    			SELECT Siparis_FID FROM SIPARISDT WHERE DURUMKODU = 'SP_Hazir' ORDER BY StokKart_FID
    		OPEN CRS
    		FETCH NEXT FROM CRS INTO @SipId
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    			IF((SELECT * FROM @SiparisId WHERE siparisId = @SipId) IS NULL)
    			BEGIN
    				INSERT INTO @SiparisId(siparisId) VALUES (@SipId)
    			END
    			FETCH NEXT FROM CRS INTO @SipId
    		END
    		CLOSE CRS
    		DEALLOCATE CRS
    
    		SELECT Siparis_ID AS Id, SevkAdres_FID AS SevkAdresFId, Plasiyer_FID AS PlasiyerFId, CariKart_FID AS CariKartFId, SIPARISNO AS SiparisNo, ISLEMTIPI AS IslemTipi, TARIH AS Tarih, DONEM AS Donem, HESAPKODU AS HesapKodu, HESAPADI AS HesapAdi, BELGENO AS BelgeNo, OZELKOD AS OzelKod, ACIKLAMA AS Aciklama, INDIRIM AS Indirim, TOPLAM AS Toplam, NETBORC AS NetBorc, NETALACAK AS NetAlacak, PARABIRIMI AS ParaBirimi, ISLEMKURU AS IslemKuru, CARIKURU AS CariKuru, TLBORC AS TLBorc, TLALACAK AS TLAlacak, DOVIZBORC AS DovizBorc, DOVIZALACAK AS DovizAlacak, CARIDOVIZI AS CariDovizi, KDV AS KDV, KDVDAHIL AS KDVDahil, TESLIMTARIHI AS TeslimTarihi, DURUMU AS Durumu, ACIKLAMA2 AS Aciklama2, ACIKLAMA3 AS Aciklama3, SATICIADI AS SaticiAdi, OTV AS OTV, MASRAF AS Masraf, TEVKIFAT_KDVSI AS TevkifatKDVsi, TEVKIFAT AS Tevkifat, SAAT AS Saat, OZELKOD2 AS OzelKod2, OZELKOD3 AS OzelKod3, VADESI AS Vadesi, ISLEMKODU AS IslemKodu, DONEMNO AS DonemNo, URTGRUBU AS URTGrubu, URTOZELKODU AS URTOzelKodu, ONAY AS Onay, DURUMKODU AS DurumKodu, KdvDurumKodu AS KdvDurumKodu, OzelKod_FID AS OzelKodFId, OzelKod2_FID AS OzelKod2FId, OzelKod3_FID AS OzelKod3FId, ToplamMiktar AS ToplamMiktar, ToplamReferansMiktar AS ToplamReferansMiktar, WebSiparis_ID AS WebSiparisId, GC_Tipi AS GCTipi, FaturaAdres_FID AS FaturaAdresFId, Fatura_FID AS FaturaFId, Upt_Flg AS UptFlg, ASAMADURUMU AS AsamaDurumu, Siparis_FID AS SiparisFId, TeklifDurumu AS TeklifDurumu, TeslimGun AS TeslimGun, TedarikNo AS TedarikNo, Sube_FID AS SubeFId, BankaIslem_FID AS BankaIslemFId, SabitKur AS SabitKur, WebTeklif_ID AS WebTeklifId, DipIsktOrani AS DipIsktOrani, Tevk_Payi AS TevkPayi, Tevk_Paydasi AS TevkPaydasi, ARATOPLAM AS AraToplam, WebSiparisNo AS WebSiparisNo, EkVergiler AS EkVergiler, Borc AS Borc, Alacak AS Alacak, Rota AS Rota, Adresler_FID AS AdreslerFId, TevkifatKodu AS TevkifatKodu FROM SIPARIS WHERE Siparis_ID IN (SELECT siparisId FROM @SiparisId) AND ISNULL(ACIKLAMA3, '') <> '' and DURUMKODU='SP_Hazir' order by (select top 1 ACIKLAMA from SIPARISDT where SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID)
    
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HazirSiparisleriSiraliGetir.md`</small>
