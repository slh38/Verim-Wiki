---
ozet: Fatura satırında stok kartı veya sipariş satırı değişince satırı DEGISENSATIR kuyruğuna yazar (sonradan toplu stok yeniden hesaplama için).
durum: taslak
tanim_hash: 6f47812e19
---

Eski ve yeni `SiparisDT_FID` ya da `StokKart_FID` farklıysa `DEGISENSATIR`'a (FaturaDT_FID, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, FaturaDT_Is_Irsaliyeden, StokKart_FID) ekler. Kuyruğu `SP$DegisenFaturaStokToplamlari` işleyip temizler.
