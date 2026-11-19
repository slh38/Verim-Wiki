---
ozet: DEGISENSATIR kuyruğundaki tüm stokların toplamlarını FATURADT + STOKFISIDT hareketlerinden yeniden hesaplayıp STOKKART'a yazar, sonra kuyruğu temizler.
durum: taslak
tanim_hash: 32942b5c1b
---

Parametresiz. `FaturaDTAfterUpdate` / `FaturaDTAfterDelete` trigger'larının doldurduğu `DEGISENSATIR` tablosundaki stoklar için `SP$FaturaStokToplamlari` ile aynı hesabı yapar ve `DELETE DEGISENSATIR` ile kuyruğu boşaltır. Periyodik ya da toplu işlem sonrası çağrılması beklenir.
