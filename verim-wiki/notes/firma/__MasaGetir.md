---
ozet: POS masa ekranı — (isteğe göre bir departmandaki) masaları, açık adisyon faturası, tarihi, kalan borcu ve son sipariş zamanıyla listeler.
durum: taslak
tanim_hash: 147b830361
kaynaklar:
  - GeraPOSWeb MasaGetirRepository.cs (çağıran)
---

Parametre: `@departmanId` (0 = tüm departmanlar).

`__MASALAR LEFT JOIN FATURA ON PerFatura_FID = masa AND KAPATMA = '-' AND ACIKLAMA4 = 'AdisyonFisi'`. Dönen alanlar: masa ID/adı, `Fatura_ID` (NULL = boş masa), `TARIH`, **kalan tutar** = `NETBORC` − bu faturaya bağlı KASAISLEM/BANKAISLEM tahsilatları, `SEVKTARIHIFDT` (son eklenen satırın zamanı — mutfak/bekleme süresi), `RetailFatura_FID`.

Çağıran: GeraPOSWeb `MasaGetirRepository` (masa listesi ekranı). Benzer view: `__ViewMASALAR` (e-fatura durumlarıyla).

Not: `set statistics io, time on` satırı kodda bırakılmış (hata ayıklama kalıntısı).
