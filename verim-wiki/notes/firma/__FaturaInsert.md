---
ozet: FATURA'ya tek bir başlık kaydı ekleyen ince sarmalayıcı SP; tüm kolonları parametre olarak alır ve yeni Fatura_ID'yi döndürür.
durum: taslak
tanim_hash: d8e5d36d1c
---

- Parametreler: `@firstChar` (seri öneki; NULL ise 'YOK') + FATURA'nın kolonları (`@SevkAdres_FID` … `@Rota` …).
- `__SonSeriNoGetir` ile bir sonraki FATURANO hesaplanır, ancak **kullanılmaz**: INSERT'te parametre olarak gelen `@FATURANO` yazılır.
- Dönüş: `SELECT SCOPE_IDENTITY()`.
- İş kuralı yok; yan etkileri FATURA trigger'larından gelir. Satırlar ayrıca `__FaturaDTInsert` / `__FaturaDTIslemleri` ile eklenir.
