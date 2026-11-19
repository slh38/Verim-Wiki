---
ozet: Stok kartı her güncellendiğinde, ürünün aktif olduğu tüm web/pazar yeri kanalları için __AKTARIM kuyruğuna senkron işi açan (küme tabanlı) trigger — pazar yeri stok/fiyat/ürün senkronizasyonunun ana tetikleyicisi.
durum: taslak
tanim_hash: 30dd36abfc
---

## Ne yapar

1. `inserted` ⋈ `deleted` + her kanalın eşleştirme tablosundaki aktiflik bayrağı → `#Src` (tek seferde, çok satırlı UPDATE'i destekler).
2. Kanal başına iş listesi `#Work (Kart_Id, Oncelik, Tur)`:

| Kanal (`__AKTARIM.Tur`) | Koşul | Oncelik |
|---|---|---|
| `ticimax` | `WebteYayinla = 1` ve WebStokKart_ID değişmemiş | 9 |
| `n11` | `__N11_STOK.N11_Aktif` veya `N11_Aktif_2` | 0 |
| `HB` | `__HB_STOK.hbAktif` | 0 |
| `EPTT` | `__EPTT_STOK.UrunDurumu` | 0 |
| `TRENDYOL` | `__TY_STOK.Aktif` | 0 |
| `CICEKSEPETI` | `__CICEKSEPETISTOK.Aktif` | 0 |
| `MODANISA` | `__MODANISA_STOK.Aktif` | 0 |
| `woo` | `__WOO_STOK.WooAktif` | 9 |
| `SFMRV` | `__SEFAMERVE_STOK.Aktif` | 0 |
| `PAZARAMA` | `__PAZARAMA_STOK.Aktif` | 0 |
| `IDEFIX` | `__IDEFIX_STOK.Aktif` | 0 |
| `AMAZON` | `__AMAZONSTOK.Aktif` | 0 |

3. Kuyruk kuralı (her kart/kanal için):
    - `insert` kaydı yoksa → `insert` işi aç.
    - `insert` var, `update` yok → `update` işi aç.
    - `update` var ve `Aktarim = 1` (gönderilmiş) → `Aktarim = 0` yap (yeniden gönder).
4. **N11 varyantları:** Çocuk ürün güncellenince ebeveyn ürünün update işi de açılır/yenilenir; çocuğun işi `Aktarim = 1` yapılır.

## __AKTARIM kuyruğu

`Kart_Id` (StokKart_ID / OzelList_ID / StokKategori_ID / CariKart_ID), `Oncelik` (9 ürün, 1 marka, 2 kategori, 0 pazar yeri ürün/stok/fiyat), `Durum` ('insert'/'update'/'delete'), `Tur` (kanal), `Aktarim` (0 bekliyor, 1 gönderildi). Kuyruğu dış entegrasyon servisi tüketir.

## Önemli

STOKKART'taki **her** UPDATE'te çalışır — satış faturası satırı eklendiğinde stok miktarı (GIREN/CIKAN) güncellendiği için de tetiklenir. Pazar yerlerine stok miktarı değişiklikleri bu yolla iletilir.
