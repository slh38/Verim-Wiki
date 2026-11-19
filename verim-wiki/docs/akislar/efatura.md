# e-Fatura / e-Arşiv / e-İrsaliye

> Durum: ✏️ taslak — SQL şeması, 6 firma DB'sindeki veri ve GeraPOSWeb UyumSoft kodundan çıkarıldı.

## Özet

Verim'de **ayrı bir "giden e-fatura" tablosu yoktur.** e-Belge, normal FATURA / IRSALIYE kaydının gönderilmiş hâlidir; gönderim sonucu doğrudan bu kayıtların kolonlarına yazılır. Gönderim işi veritabanında değil, **uygulamada** (masaüstü Verim/GeraPOS, GeraPOSWeb) yapılır; entegratör firma bazında seçilir (`VerimSQL.FIRMA.EntegratorAdi`: uyumsoft, hizlibilisim).

```mermaid
graph LR
  F[FATURA + FATURADT] --> APP[Uygulama<br/>masaüstü Verim / GeraPOS / GeraPOSWeb]
  CFG[VerimSQL.FIRMA<br/>EFaturaUsername/Password, seriler, GonderimTuru, EntegratorAdi] --> APP
  SUBE[SUBE<br/>şubeye özel hesap/seri — boş] -.-> APP
  APP -- mükellef sorgusu --> ENT[Entegratör<br/>UyumSoft / Hızlı Bilişim]
  APP -- UBL fatura --> ENT
  ENT -- UUID, numara, durum --> F
```

## Giden e-Fatura / e-Arşiv: FATURA kolonları

| Kolon | Anlam |
|---|---|
| `UUID` | GİB ETTN — doluysa fatura **gönderilmiş** sayılır (tekrar gönderim engeli). İptalde NULL yapılır |
| `FATURANO` | Gönderimden sonra **entegratörün verdiği GİB numarasıyla üzerine yazılır** (3 harf seri + yıl + 9 hane); FATURADT.FATURANO da güncellenir |
| `EFaturaNO` | Entegratör belge numarası (bazı entegrasyonlar) |
| `EFaturaSenaryo` | e-Fatura mı e-Arşiv mi. Değerler uygulamaya göre farklı yazılıyor: masaüstü 'EFATURA'/'EARSIV', GeraPOSWeb 'EFatura'/'EArşiv' |
| `EFaturaTipi` | SATIS, IADE, ISTISNA, IHRACKAYITLI, TEVKIFAT, TEVKIFATIADE… |
| `EFaturaTuru` | Profil: TICARIFATURA, TEMELFATURA, IHRACAT (iade faturaları TEMELFATURA'ya zorlanır) |
| `EFaturaDurumu` / `EFaturaDurumKodu` / `EFaturaAltDurumu` | Entegratör durumu: 'Kuyrukta', 'İşleniyor', 'Onaylandı', 'Onay Bekliyor', 'Cevap Verilmedi', 'Gönderilemedi', 'UniCloud'…; kodlar 0/100/200/1000/1300; alt durum = hata/doğrulama mesajı |
| `EArsivEmailiGonderildi`, `IrsaliyeNoGonder`, `FaturaSeriGonder` | Gönderim seçenekleri |
| `TevkifatKodu`, `Tevk_Payi`, `Tevk_Paydasi`, `TEVKIFAT_KDVSI` | Tevkifat (kodlar VerimSQL.TEVKIFATKODU) |
| `TesvikNo`, `TesvikTarihi` | Yatırım teşvik belgesi (satırlar EFTESVIKBILGILARI) |

Yardımcı tablolar: `EFATURAIADE` (iade edilen fatura referansı), `EFATURAVERGI` / `EFATURAKDVOTV` (satır vergi/muafiyet), `BELGENOTU` (fatura notu), `IHRACATEVRAK` / `IHRACATSTOK` (ihracat), `EBELGEBILGISI` (belgeye özel alıcı), `E_SERI` (seriler), `__EFATURAIPTAL` (iptal UUID'leri), `__EFATURAKAYIT` (gönderen uygulama).

Birim: satır biriminin e-Fatura kodu `BIRIMTANIMDT.EFaturaBirimi`'nden (stoğa özel `Guncel='+'` kaydı önce, sonra genel set), yoksa 'C62'.

## e-Fatura mı, e-Arşiv mi?

Veritabanında sabit bir alan yok. GeraPOSWeb, gönderim anında alıcının VKN/TCKN'si ile entegratöre **mükellef sorgusu** yapar: alıcı e-fatura mükellefiyse e-Fatura (firma `EFaturaSerisi`), değilse e-Arşiv (`EArsivSerisi`). Alıcının birden çok posta kutusu (alias) varsa istekte seçilebilir, seçilmezse ilki kullanılır. Alias önceliği: `FATURA.FaturaAdres_FID` → ADRES.EFaturaPK, yoksa CARIKART.EFaturaPK.

## GeraPOSWeb gönderim akışı (`POST api/Faturas/EfaturaGonder`)

İstek: `FirmaId`, `FaturaId`, `AliciAlias`, `SatirlariBirlestir`, `OemKodunaGoreBirlestir`.

1. Fatura, cari kontrol; `UUID` doluysa "daha önce gönderilmiş" döner.
2. Bağlantı: kullanıcı/şifre ve seriler önce **şubeden** (`SUBE.EFatura*`), yoksa **firmadan** (`VerimSQL.FIRMA`). `FIRMA.GonderimTuru = 'EFaturaCanli'` ise canlı, değilse test ortamı.
3. Mükellef sorgusu → senaryo ve seri.
4. `WhoAmI` (gönderici bilgileri, her istekte çağrılıyor).
5. UBL belge oluşturma (`UyumSoftInvoiceBuilder`): satırlar, vergiler, iade referansı, ihracat bilgisi, irsaliye referansı (`IrsaliyeNoGonder`), notlar, cari bakiye notu (`FIRMA.eFaturaCariBakiyesiGonder`).
6. `ValidateInvoice` → hata ise `EFaturaAltDurumu`'na mesaj.
7. `SendInvoice` → `UUID`, `FATURANO`, `EFaturaSenaryo`; `QueryOutboxInvoiceStatus` → `EFaturaDurumu/Kodu`; FATURADT.FATURANO güncellenir.
8. Hata/istisna → `EFaturaDurumu = 'Gönderilemedi'`, `EFaturaAltDurumu` = mesaj (100 karakter).

**Eksikler:** "Satırları birleştir" ve "OEM koduna göre birleştir" seçenekleri kodda boş (satırlar olduğu gibi gönderiliyor). Durum sorgulama sadece gönderim anında yapılıyor; sonradan GİB yanıtını güncelleyen bir iş yok.

## e-İrsaliye

IRSALIYE kolonları: `UUID`, `EIrsaliyeSenaryo` ('SEVK'), `EIrsaliyeDurumu` ('Kuyrukta', "Gib'e gönderildi"). Taşıma bilgisi `EIRSALIYEBILGILERI` (taşıyıcı, şoför, plaka, dorse, ağırlık, TEMELIRSALIYE/SEVK). GeraPOSWeb `IrsaliyesController` → `SendDespatch` → UUID/durum geri yazılır. Kullanım: V21 %0,1, V1 %13.

## Gelen e-fatura (alış) aktarımı

`EFATURA` / `EFATURADT` / `EFATURAEKVERGI` (gelen faturanın ara kopyası), `EFAKTARAYAR` (tedarikçi bazında ürün eşleştirme kuralı), `__EFATURAESLESTIR` (ürün adı ↔ stok eşleştirme hafızası; V21'de 438 kayıt). Ara tablolar tüm DB'lerde boş — aktarım tamamlanınca temizleniyor ya da kullanılmıyor.

## GİB kod sözlükleri (VerimSQL)

`EFATURABIRIM`, `TEVKIFATKODU`, `VERGIKODU`, `TAMISTISNAKODU`, `KISMIISTISNAKODU`, `OTVISTISNAKODU`, `OZELMATRAHKODU`, `EFATURAOTVTIPI`, `TESVIKHARCAMATIPI`, ihracat: `Ih_UlkeKodu`, `Ih_TeslimSarti`, `Ih_KapKodu`, `Ih_EsyaGonderimSekli`, `Ih_OdemeSekli`, `Ih_OdemeKanali`; birleşik istisna listesi `View_ISTISNAKODLARI`. Mükellef listesi önbelleği `EFaturaMukList` (boş).

## Sektörlere göre

| | E-ticaret (V21) | Restoran | Sipariş (V1) | Toptan (V8) |
|---|---|---|---|---|
| Kullanım | %72 e-belge; e-Arşiv ağırlıklı, istisna, iade, iptal listesi | GeraPOS ile e-Arşiv (Altıntabak %55 UUID; 'UniCloud' durumu), `__EFATURAKAYIT` | test | %66; e-Fatura ağırlıklı, **ihraç kayıtlı** (112), istisna, döviz |
| Seri | – | – | – | TEF / TRF / TRE (`E_SERI`) |

## Güvenlik

Entegratör kullanıcı/şifreleri **açık metin**: `VerimSQL.FIRMA.EFaturaUsername/Password`, `EArsivSMTPParola`, `SUBE.EFaturaPassword`. Yeni API'de secret store'a taşınmalı; hiçbir uçta döndürülmemeli.

## Yeni API için öneri

- e-Belge gönderimini **entegratör bağımsız** bir arayüzle (`IEInvoiceProvider`: UyumSoft, Hızlı Bilişim, …) ve **kuyruk + arka plan işi** olarak tasarlayın; durum sorgusunu periyodik yapın.
- `UUID` doluysa tekrar göndermeyin (mevcut kural); `FATURANO`'nun gönderimde değiştiğini istemcilere bildirin.
- Senaryo değerlerini tek biçime normalize edin ('EFATURA'/'EARSIV').
- FATURADT'de sonradan UPDATE edilemeyen kolonlara (tevkifat, MF…) dikkat: e-belge öncesi satırlar doğru yazılmış olmalı.

## Açık sorular

- [ ] Masaüstü Verim hangi entegratörlerle doğrudan gönderim yapıyor? 'UniCloud' durumu hangi entegratöre ait?
- [ ] Gönderilmiş faturaların GİB durumunu (kabul/red) sonradan güncelleyen bir süreç var mı?
- [ ] Gelen e-fatura aktarımı (EFATURA ara tabloları) hangi ekrandan yapılıyor, neden tablolar boş?
