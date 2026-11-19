---
ozet: Fatura UUID'si ile önceden yazılmış alt stok (varyant) kayıtlarını faturaya ve satırlarına bağlar, giriş/çıkış miktarlarını hesaplar.
durum: taslak
tanim_hash: b0a8c14506
---

Parametre: `@fatura_ID`. `ALTSTOK.Fatura_UUID = FATURA.Fatura_UUID` olan kayıtlarda Fatura_FID, FaturaDT_FID, Irsaliye_FID, StokKart_FID, birim, depo, lokasyon, REFCARP alanlarını FATURADT'den doldurur; `GC_Tipi` 1 ise GIRENMIKTAR, 2 ise CIKANMIKTAR = MIKTARI × REFCARP. Trigger'ları `Context_Info 0x55555` ile kapatarak çalışır.

Çağıran: `SP$FisStokToplamlari` (fatura modu 'F').
