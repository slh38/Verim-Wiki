## K — Kritik

- **K1 — İptal edilmiş fatura düzenlenebiliyor.** `FaturaYazmaKomutlari.cs:460–465, 491–501, 549–554`. `Iptal` okunmuyor. `TGR_Fatura_After_Update`, `Iptal=1` olduğunda bağlı seri ve lot hareketlerini siliyor. PUT ayrıca cari ve stok tutarlarını yeniden değiştirebilir.
- **K2 — Vergi ve masraf kaybı.** `549–553, 576–580`. PUT mevcut `MASRAF`, `OTV`, `TEVKIFAT_KDVSI`, `STOPAJ`, `EkVergiler` değerlerini kontrol etmeden sıfırlıyor. Bu alanları dolu stok faturaları kabul ediliyor ve net tutar eksik hesaplanıyor.
- **K3 — Sipariş deposu yetkisi atlanıyor.** `338, 470, 629–638`. POST bağlı siparişin depo yetkisini denetliyor. DELETE yalnız fatura deposunu denetliyor. Kullanıcı yetkisiz olduğu depodaki siparişi faturayı silerek yeniden açabiliyor.

## Y — Yüksek

- **Y1 — Değişmeyen satırın KDV’si başlıktan ayrışıyor.** `64–70, 538–542, 569–570`. Örneğin 1,10 TL, %5 indirim, %10 KDV satırında ekleme KDV’si 0,11 TL, düzenleme hesabı 0,10 TL. Başka satır değiştirilince ilk satır güncellenmiyor, başlık ve API yanıtı 0,10 kullanıyor. Kayıtlı satır 0,11 kalıyor.
- **Y2 — Stok uyarısı kabul edilemiyor.** `527–529`, `FaturaYazmaModelleri.cs:22`. PUT `UyariListesi(null)` kullanıyor. `STOKSEVIYE=NULL` durumunda yetersiz stok uyarısı sürekli 409 döner. POST’taki onay mekanizması eksik.
- **Y3 — Çarpanlı miktar ve taşma kontrolleri eksik.** `155–162, 517–518, 561–562, 589–590`. POST’taki ana miktar hassasiyeti, toplam tutar ve satış maliyeti sınırları PUT’ta yok. `0,000001 × 0,1` ana miktarı trigger’da sıfıra yuvarlanır. Yüksek maliyetler `DECIMAL(18,6)` sınırını aşabilir.
- **Y4 — Dövizli satırlar TL hesabıyla ezilebiliyor.** `461–476, 494, 576–590`. Yalnız başlık `PARABIRIMI` denetleniyor. `CARIDOVIZI`, satır `PARABIRIMI` ve `STOKDOVIZI` denetlenmeden TL ve döviz tutarlarına aynı değer yazılıyor.
- **Y5 — Kapatma kontrolü tutarsız.** `492, 620`. `KAPATMA=NULL` olup bağlı `KASAISLEM` bulunan faturayı DELETE reddediyor, PUT kabul ediyor. Kasa hareketi eski tutarda kalıyor.
- **Y6 — İkinci sipariş bağı gözden kaçıyor.** `474, 495, 629–634`. `SiparisDT_FID2` okunmuyor. PUT yalnız ikinci bağı bulunan satırı kabul ediyor. DELETE ikinci siparişi kilitlemiyor. Her iki detay trigger’ı da bu bağ üzerinden tedarik SP’sini çağırıyor.

## O — Orta

- **O1 — Sipariş kilit sırası farklı.** `333–354, 476, 629–634`. POST sıralı başlıklar → satırlar → `FATURADT` yolunu izliyor. DELETE önce `FATURADT`, ardından sırasız sipariş başlıkları ve her başlığın satırlarını kilitliyor. Eşzamanlı işlemlerde kilitlenme riski var.
- **O2 — İrsaliye taraması tam koruma sağlamıyor.** `622–627`. `HOLDLOCK` yalnız `IRSALIYE` üzerinde. Başka bir irsaliyenin son detayının kontrol sonrasında kaldırılması engellenmiyor. Global silme trigger’ı o başlığı da silebilir.
- **O3 — Boş kapatma değeri gereksiz ret üretiyor.** `492, 620`. `KAPATMA=''` veya yalnız boşluk içeriyorsa `is not null` yine 409 üretiyor.
- **O4 — Eşitlik kapsamı eksik.** `faturaduzen.yaml`, adım 8–13. Değişmeyen kesirli satır, indirimsiz alış, aynı stokun farklı birimleri, stok uyarısı ve onayı, satırsız irsaliye, çoklu sipariş, `IS_IRSALIYEDEN=1`, seri/lot, banka, taksit ve e-fatura bağlantıları sınanmamış.

**Denetim sınırı:** Paylaşılan kod ve SQL tanımları üzerinden statik inceleme yaptım. Yerel okuma otomatik izin denetiminde engellendi, özel depolara erişilemedi. Banka, taksit ve e-fatura bağlantılarında kesin veri kaybını doğrulayacak tanımlar bulunmadığından bunları hata olarak sınıflandırmadım.