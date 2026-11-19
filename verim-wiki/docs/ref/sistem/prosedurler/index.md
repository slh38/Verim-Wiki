# Stored Procedure'ler — Sistem Veritabanı (VerimSQL)

Toplam **7** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## VerimSQL (Sistem) (7)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md) | YETKISABLONU'ndaki her yetkiyi, yetkisi olan her kullanıcı × firmaya eksikse 'True' (izinli) olarak ekler. Üç iç içe imleç; yeni yetkiler he |
| ✏️ | 🟧 | [__COKLAMISYETKITEMIZLE](../prosedurler/__COKLAMISYETKITEMIZLE.md) | 🟧 Bir firmada her kullanıcının çift yetki satırlarını siler; her çalıştırmada grup başına yalnız bir kopya (en büyük ID) silinir. |
| ✏️ | 🟧 | [__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md) | 🟧 Kullanıcı × firma için __BELGESERISISABLON'daki her türe BELGESERISI yoksa açar; seri = işlem kodunun büyük harfleri + sıfır dolgu + '/' ( |
| ✏️ | 🟧 | [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md) | 🟧 Hepsiburada toplu ürün Excel'i satırı (stok adı, barkod, marka, desi, KDV, garanti, 5 resim URL'si; varyantlıysa boyut). STOKKART/BARKOD g |
| ✏️ | 🟧 | [__KullaniciYetkileriniDuzenle](../prosedurler/__KullaniciYetkileriniDuzenle.md) | 🟧 Tek kullanıcı × firma için eksik yetkileri şablondan Yetki = 1 ile ekler (SP$YetkiGuncelle'nin hedefli hâli). |
| ✏️ | 🟧 | [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md) | 🟧 GeraPOS girişi: parola ile kullanıcıyı bulup ilk yetkili firmasını ve varsayılanlarını döner; @HangiBolum ile tema/perakende cari okur ya  |
| ✏️ | 🟧 | [__YeniSubeAktarimOlustur](../prosedurler/__YeniSubeAktarimOlustur.md) | 🟧 İlk şubenin __SUBEBILGI satırlarını yeni şube için Durumu = 0 olarak kopyalar. |
