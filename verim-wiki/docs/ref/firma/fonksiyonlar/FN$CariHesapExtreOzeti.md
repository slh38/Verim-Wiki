# FN$CariHesapExtreOzeti

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Tek carinin hareketlerini (7 kaynak) sadece tutar alanlarıyla döndürür — bakiye hesabı için hafif ekstre.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Belge_ID` | int |  |  |
| 2 | `Kart_ID` | int | ✓ |  |
| 3 | `BORC` | decimal(18,6) | ✓ |  |
| 4 | `ALACAK` | decimal(18,6) | ✓ |  |
| 5 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 6 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 7 | `TLBORC` | decimal(18,6) | ✓ |  |
| 8 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 9 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 10 | `ISLEMKODU` | varchar(25) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, BORC, BankaIslem_ID, BankaKart_FID, CariKart_FID, DOVIZALACAK, DOVIZBORC, IslemKodu, PARABIRIMI, TLALACAK, TLBORC`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ALACAK, BORC, CariKart_FID, CekBordro_ID, DOVIZALACAK, DOVIZBORC, ISLEMKODU, PARABIRIMI, TLALACAK, TLBORC`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ALACAK, BORC, CariKart_FID, DOVIZALACAK, DOVIZBORC, DekontIsl_ID, ISLEMKODU, PARABIRIMI, TLALACAK, TLBORC`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC, Fatura_ID, ISLEMKODU, NETALACAK, NETBORC, PARABIRIMI, TLALACAK, TLBORC`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ALACAK, BORC, CariKart_FID, DOVIZALACAK, DOVIZBORC, IslemKodu, KasaIslem_ID, KasaKart_FID, PARABIRIMI, TLALACAK, TLBORC`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ALACAK, BORC, CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMKODU, PARABIRIMI, PosTahsil_ID, TLALACAK, TLBORC`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ALACAK, BORC, CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMDOVIZI, ISLEMKODU, TLALACAK, TLBORC, TaksitPlani_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$BakimCariKartToplamlari](../prosedurler/SP$BakimCariKartToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash adff7f25e8)"

    ````sql
    
    
    create FUNCTION [FN$CariHesapExtreOzeti](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    
    SELECT     Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID, NETBORC AS BORC,
                          NETALACAK AS ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU
    FROM         FATURA
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     DekontIsl_ID, DekontIsl_ID, BORC, ALACAK, DOVIZBORC,
                          DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU
    FROM         DEKONTISL
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     KasaIslem_ID, KasaKart_FID, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU
    FROM         dbo.KASAISLEM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     CekBordro_ID, CekBordro_ID, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU
    FROM         dbo.CEKBORDRO
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     BankaIslem_ID, BankaKart_FID, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU
    FROM         dbo.BankaIsleM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     TaksitPlani_ID, TaksitPlani_ID, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, ISLEMDOVIZI, ISLEMKODU
    FROM         dbo.TAKSITPLANI
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     Postahsil_ID, Postahsil_ID, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU
    FROM         dbo.POSTAHSIL
    WHERE     (CariKart_FID=@cariid)
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariHesapExtreOzeti.md`</small>
