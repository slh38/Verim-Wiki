---
ozet: Bir bakım-onarım (servis) kaydını, kullanılan malzemeler ve işçilikle birlikte satış faturasına dönüştürür.
durum: taslak
tanim_hash: 1208a16c68
---

Parametreler: `@kullaniciId`, `@firmaId`, `@bakimOnarimId`.

`BAKIMONARIM` kaydının carisini, şikayet metinlerini (Sikayet1–4 → açıklamalar), plasiyerini ve notlarını okur. Malzemeleri (`BAKIMMALZEME`) ve işlemleri (`BAKIMISLEM`) fatura satırı yapar, `SP$GetLastSeriNo` ile fatura/irsaliye numarası üretir, FATURA + FATURADT yazar. GeraPOSWeb'de `BakimOnarimController` var; ancak bu SP'yi doğrudan çağıran kod bulunamadı (masaüstünden çağrılıyor olabilir).
