# Fornext Master demo kurulumu: şema karşılaştırması

!!! info "Durum: 2026-11-25, yazma (CRUD) aşamasının ilk adımı"
    Verim ERP'nin bugünkü ticari adı **Fornext Master**; veritabanı adları yine `VerimSQL` ve `Verim_<Firma_ID>`. Proje sahibi demoyu bu bilgisayara kurdu. Amaç: programın her işlemde ne yazdığını boş bir veritabanında izlemek ve API'nin yazma testlerini burada yapmak. Canlı müşteri verisine hiç yazılmaz.

## Kurulum

| | |
|---|---|
| SQL örneği | `PC\MASTER` (ayrı örnek; wiki kaynaklarının durduğu `.` örneğine dokunmaz) |
| Sürüm | SQL Server 2019 Express (15.0.2000.5), uyumluluk düzeyi 120, `Turkish_CI_AS` |
| Veritabanları | `VerimSQL` (1 firma), `Verim_1` (503 tablo) |
| Başlangıç verisi | 1 stok kartı, 1 cari kartı, fatura yok |
| Bağlantı | Windows kimliği (bu bilgisayarın kullanıcısı sysadmin). Parola dosyaya yazılmaz. |

Şema, `tools/Export-VerimSchema.ps1` ile geçici bir klasöre çıkarıldı (`config/sources.json`'a eklenmedi; demo wiki sayfalarına kaynak değil) ve bütün wiki kaynaklarıyla karşılaştırıldı.

## Sonuç: şema wiki ile aynı, birkaç nesne daha yeni sürümde

**Sistem (`VerimSQL`):** 101 nesne; yeni ya da eksik nesne yok, tanımlar aynı. Tek fark: `RAPORMENU.AnaGrup` ve `RAPORMENU.DosyaYolu` kolonları demoda yok.

**Firma (`Verim_1`):** 1.157 nesne.

- Demoda olup wiki'de olmayan nesne **yok**; wiki'deki bütün kaynaklarda olup demoda olmayan nesne de **yok**.
- Ortak tablolarda yeni ya da eksik kolon **yok**.
- Tanımı olan 654 nesnenin 636'sı en az bir müşterideki tanımla birebir aynı. En yakın kaynaklar test sunucusu (`test-verim2` 630/654) ve Altıntabak.
- **Demo da `__` nesnelerini içeriyor** (ör. `__AKAKCE`, `__STOKKART_Update`). Demo veritabanı boş kurulmamış; 2020'de oluşturulmuş bir şablondan geliyor (`FATURA` 2020-08-21, `STOKKART` 2025-06-10). Kurulum sırasında 123 tablo, 28 trigger ve 11 view güncellendi (sürüm yükseltme betikleri).

**Hiçbir müşteriyle aynı olmayan 18 tanım** (demo daha yeni sürüm):

| Köken | Nesneler |
|---|---|
| Çekirdek | `SP$FaturaIrsaliyesiOlustur` |
| 🟧 `__` prosedür | `__BankaIslemAl`, `__BankaIslemInsert`, `__FaturaIptal`, `__FaturaIptalKaldir`, `__FaturaIslemleri`, `__FaturaWebIslemleri`, `__GeraPOSStokGetir`, `__Hayvan_Onliste_HayvanFaturaDetayYaz`, `__KasaIslemAl`, `__KasaIslemInsert`, `__SiparisRezervKontrol`, `__SiparisWebIslemleri`, `__UrunToplamaOnayiVer` |
| 🟧 `__` trigger | `__REZERVUPDATE`, `__STOKFISIDT_INSERT`, `__STOKKART_Update` |
| 🟧 `__` view | `__J_TAKIMLISIPARISDT` |

`SP$FaturaIrsaliyesiOlustur` farkı: Faturadaki irsaliyesiz satırlar için yeni irsaliye açmak yerine, aynı faturada zaten bir irsaliye varsa satırları ona bağlıyor (`Context_Info 0x55555` ile trigger'ları susturarak `FATURADT.Irsaliye_FID` güncelliyor).

**Kolon tipi farkı (61, hepsi `__`):** `__URETIMRCTHESAPSABLONU.Deger1Sablon…Deger60Sablon` demoda `varchar(100)`, müşterilerde `varchar(max)`; `__SEVKIYATURUNTOPLAMADETAY.SevkBarkod` demoda `varchar(30)`, müşterilerde `varchar(50)`. Müşteriler bu alanları kendi kurulumlarında büyütmüş.

**Anlamı:** Wiki'deki tablo ve kolon belgeleri demo için de geçerli. Yazma işlerinde stok, fatura ve sipariş trigger'larının demodaki sürümü esas alınmalı; özellikle `__STOKKART_Update` ve `__STOKFISIDT_INSERT` stok yazmasını doğrudan etkiler.

## Açık sorular

1. Demo kurulumu `__` nesnelerini de getiriyor. Bunlar Fornext Master'ın standart kurulumunun parçası mı, yoksa senin şirketinin bayi kurulum şablonu mu?
2. Demo sürümü müşterilere de dağıtılacak sürüm mü? (18 tanım müşterilerdekinden yeni.)
