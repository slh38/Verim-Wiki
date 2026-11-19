# TGR_POSTAHSILDT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Silinen POS taksit satırını POSTAHSILDT_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [POSTAHSILDT](../tablolar/POSTAHSILDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAADI, BANKAHESAPADI, BASKABANKA, BORC, BankaIslem_FID, BankaKart_FID, CARIADI, CARIKODU, CariKart_FID, DOVIZALACAK, DOVIZBORC, FATURAID, GUN, HESABAGECME, HESAPNO, HIZMETKOMS, ISKONTO, ISLEMTIPI, KARTSAHIBI, KESINTITOPLAMI, NETALACAK, NETBORC, PARABIRIMI, PUAN, PosTahsilDT_ID, PosTahsil_FID, SECIM, TAKSITSAYISI, TARIH, TLALACAK, TLBORC, TUTAR, VERGILER, YATMATARIHI`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 77ea9a790b)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_POSTAHSILDT_After_Delete]
       ON  [dbo].[POSTAHSILDT]
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    INSERT INTO POSTAHSILDT_DEL (PosTahsilDT_ID, PosTahsil_FID, BankaKart_FID, TARIH, TUTAR, ISKONTO, GUN, HIZMETKOMS, PUAN, YATMATARIHI, KESINTITOPLAMI, NETBORC, NETALACAK, FATURAID, PARABIRIMI, ACIKLAMA,
                           CariKart_FID, CARIKODU, CARIADI, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, HESABAGECME, BankaIslem_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, BORC, ALACAK, TAKSITSAYISI,
                          KARTSAHIBI, BANKAADI, BASKABANKA, VERGILER, SECIM)
    SELECT     PosTahsilDT_ID, PosTahsil_FID, BankaKart_FID, TARIH, TUTAR, ISKONTO, GUN, HIZMETKOMS, PUAN, YATMATARIHI, KESINTITOPLAMI, NETBORC, NETALACAK, FATURAID, PARABIRIMI, ACIKLAMA,
                           CariKart_FID, CARIKODU, CARIADI, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, HESABAGECME, BankaIslem_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, BORC, ALACAK, TAKSITSAYISI,
                          KARTSAHIBI, BANKAADI, BASKABANKA, VERGILER, SECIM
    FROM         deleted
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_POSTAHSILDT_After_Delete.md`</small>
