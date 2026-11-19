---
ozet: Tüm stok hareketleri — fatura/irsaliye satırları (FATURADT) ile stok fişi satırları (STOKFISIDT) birleşik; cari, plasiyer, özel kod ve işlem açıklamasıyla. Stok raporlarının ana kaynağı.
durum: taslak
tanim_hash: 842c463b93
---

`FATURADT ⋈ FATURA` (+ CARIKART, ADRES, PLASIYER, OZELLIST) **UNION** `STOKFISIDT ⋈ STOKFISI`. Ortak kolonlar: `FisDT_ID`, `Fis_FID`, `Irsaliye_FID`, `StokKart_FID`, `CariKart_FID`, `Depolar_FID`, `ISLEMTARIHI`, `GIRENMIKTAR`, `CIKANMIKTAR`, `MIKTARI`, `BIRIMI`, maliyet ve fiyat alanları, `ISLEMKODU`, `ISLEMTIPI` (VerimSQL.ISLEMKODU).

Hafif sürümü: `View_STOKHAREKETLERI_KISA` (sadece miktar/depo/işlem kodu). Tek stok için: `FN$StokHareketleri(@stokid)`. Toplamlar: `View_StokToplamlari` (depo transferi hariç), depo bazında: `View_STOKOZET`, `FN$StokHH(@depo)`, `View_StokDevir`.

GeraPOSWeb `VStokHareketleriController` bu view'ı kullanıyor.
