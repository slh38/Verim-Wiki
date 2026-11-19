---
ozet: Verilen faturanın satırlarını (FATURADT kolonları + işlem açıklaması) döndüren inline tablo fonksiyonu.
durum: taslak
tanim_hash: a8780160ea
---

Kullanım: `SELECT * FROM dbo.[FN$FaturaDetayi](@faturaId)`.

`FATURADT WHERE Fatura_FID = @faturaid`; `ISLEMTIPI` alt sorguyla `VerimSQL.dbo.ISLEMKODU`'ndan gelir. Sadece **faturaya bağlı** satırları döndürür (irsaliye satırlarını içermez).
