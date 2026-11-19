---
ozet: Bir stok için cari, birim ve fiyat grubuna göre geçerli fiyatı ve uygulanacak indirimleri kademeli öncelik kuralıyla çözen ana fiyat fonksiyonu.
durum: taslak
tanim_hash: 29ce304c06
---

## Kullanım

```sql
SELECT * FROM dbo.[FN$FiyatGetir](@StokKart_ID, @CariKart_ID, @Birim, @FiyatGrubu_FID, @olmayanBirimFiyatiniUret)
-- 0 verilen ID'ler NULL kabul edilir. @olmayanBirimFiyatiniUret = 1 ise istenen birimde fiyat yoksa başka birimin fiyatından çarpanla üretir.
```

Dönüş: fiyat satır(lar)ı — `BirimFiyati`, `IndirimYuzde`, `ZamYuzde`, `KdvDurumKodu`, `PriceType`, `Carpan`…

## Öncelik sırası (fiyat)

Fiyat grubu verilmemişse **carinin fiyat grubu** (`CARIKART.FiyatGrubu_FID`), o da yoksa **varsayılan satış fiyat grubu** (`SECENEK.FiyatGrubu_FID`) kullanılır. İlk bulunan kazanır:

1. **Cariye özel fiyat** — FIYAT.CariKart_FID = cari (`PriceType = 'CariyeOzelFiyat'`)
2. **Cari grubuna özel fiyat** — FIYAT.CariGrubu_FID = carinin grubu (`'CariGrubaOzelFiyat'`)
3. **Fiyat grubuna göre genel fiyat** — stok + fiyat grubu + birim (`'FiyatGrubunaGoreFiyat'`)
4. Cari verilmemişse varsayılan satış fiyat grubundaki fiyat (`'StandartTanimliFiyat'`)
5. Hiçbiri yoksa ve izin verildiyse **başka birimin fiyatından üret** (BIRIMTANIMDT.CARPAN) (`'UretilenFiyat'`)

`BirimFiyati = 0` satırları elenir.

## İndirimler (BirimFiyati NULL olan FIYAT satırları)

Fiyat cariye özel değilse ayrıca indirim satırları eklenir:

| PriceType | Kapsam |
|---|---|
| `iCarininStokKartinaGoreBirimli` / `…Birimsiz` | Bu cariye bu stokta indirim |
| `iCarininStokGrubunaGoreBirimsiz` | Bu cariye stok grubunda indirim |
| `iCarininGenelIndirimiBirimli` / `…Birimsiz` | Carinin genel indirimi |
| `iStokgunCariGrubunaGoreBirimli` | Cari grubuna bu stokta indirim |
| `iCariGrubunStokGrubunaGore` | Cari grubuna stok grubunda indirim |
| `iCarininGrubunaGenel` | Cari grubunun genel indirimi |
| `iStogunFiyatGrubunaGenelBirimli` / `…Birimsiz` | Fiyat grubundaki stok indirimi |

## API için

- Satış ekranı / sipariş / pazar yeri fiyatı hep bu fonksiyonla alınmalı; `STOKKART.SATISFIYATI` son satış fiyatıdır, liste fiyatı değildir.
- Çoklu tablo değişkenli (multi-statement) fonksiyon olduğundan büyük listelerde satır başına çağrı yavaştır. Toplu fiyat listesi için `__TopluFiyatStokListesi` / `FN$FiyatListele` / `FN$YeniFiyatGetir` (CTE tabanlı) değerlendirilmeli.
