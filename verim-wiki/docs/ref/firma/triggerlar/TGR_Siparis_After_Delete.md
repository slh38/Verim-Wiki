# TGR_Siparis_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Silinen siparişi SIPARIS_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [SIPARIS](../tablolar/SIPARIS.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ASAMADURUMU, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, FaturaAdres_FID, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OZELKOD2, OZELKOD3, OzelKod2_FID, OzelKod3_FID, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8652987f7a)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_Siparis_After_Delete]
       ON  dbo.SIPARIS
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    INSERT INTO SIPARIS_DEL (Siparis_ID, SevkAdres_FID, Plasiyer_FID, CariKart_FID, SIPARISNO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, HESAPADI, BELGENO, OZELKOD, ACIKLAMA, INDIRIM,
                          TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, CARIDOVIZI, KDV, KDVDAHIL,
                          TESLIMTARIHI, DURUMU, ACIKLAMA2, ACIKLAMA3, SATICIADI, OTV, MASRAF, TEVKIFAT_KDVSI, TEVKIFAT, SAAT, ASAMADURUMU, OZELKOD2, OZELKOD3, VADESI,
                          ISLEMKODU, DONEMNO, URTGRUBU, URTOZELKODU, ONAY, DURUMKODU, KdvDurumKodu, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ToplamMiktar,
                          ToplamReferansMiktar, WebSiparis_ID, GC_Tipi, FaturaAdres_FID, Fatura_FID, Upt_Flg, Siparis_FID
                          )
    
    SELECT					 Siparis_ID, SevkAdres_FID, Plasiyer_FID, CariKart_FID, SIPARISNO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, HESAPADI, BELGENO, OZELKOD, ACIKLAMA, INDIRIM,
                          TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, CARIDOVIZI, KDV, KDVDAHIL,
                          TESLIMTARIHI, DURUMU, ACIKLAMA2, ACIKLAMA3, SATICIADI, OTV, MASRAF, TEVKIFAT_KDVSI, TEVKIFAT, SAAT, ASAMADURUMU, OZELKOD2, OZELKOD3, VADESI,
                          ISLEMKODU, DONEMNO, URTGRUBU, URTOZELKODU, ONAY, DURUMKODU, KdvDurumKodu, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ToplamMiktar,
                          ToplamReferansMiktar, WebSiparis_ID, GC_Tipi, FaturaAdres_FID, Fatura_FID, Upt_Flg, Siparis_FID
    FROM       deleted
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Siparis_After_Delete.md`</small>
