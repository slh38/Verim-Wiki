# 00 — SQL İlk İnceleme (Ön Keşif)

> Tarih: 2026-11-16 · Kapsam: `C:\Users\USER\Desktop\sqldata` yedekleri + yerel SQL Server'da restore edilmiş veritabanları
> Durum: **Sadece inceleme** — hiçbir veritabanında değişiklik yapılmadı.

## 1. Ortam

| Öğe | Değer |
|---|---|
| Yerel sunucu | `MSSQLSERVER` (default instance), SQL Server 2025 RTM 17.0, Developer Edition |
| Sunucu collation | `Turkish_CI_AS` |
| Erişim | Windows Authentication (`sqlcmd -S . -E -C`) |
| Not | SQL Server servis hesabı `Desktop\sqldata` klasörünü **okuyamıyor** (OS error 5). `.bak` dosyaları geçmişte `C:\DATA\...` altından restore edilmiş. |

## 2. Yedek Dosyaları

| Klasör | Dosya | Tür | Tarih | Boyut |
|---|---|---|---|---|
| altıntabak_restaurant | `Verim_1202611121700.bak` | Full | 12.11.2026 | 1,5 GB |
| altıntabak_restaurant | `Verim_1202611131700.bak` | Full | 13.11.2026 | 1,5 GB |
| altıntabak_restaurant | `VerimSQL202611131700.bak` | Full | 13.11.2026 | 7 MB |
| emin_helal_et_mezbaha | `VerimSQL-…-Diff.bak` | **Diff** | 07.10.2026 | 2 MB |
| emin_helal_et_mezbaha | `Verim_1015-…-Diff.bak` | **Diff** | 07.10.2026 | 3 MB |
| emin_helal_et_mezbaha | `Verim_1016-…-Diff.bak` | **Diff** | 07.10.2026 | 10 MB |
| tipistipis (e-ticaret + GeraPOS hızlı satış) | `VerimSQL-20260423…-Full.bak` | Full | 23.04.2026 | 15 MB |
| tipistipis | `Verim_21-20261112…-Full.bak` | Full | 12.11.2026 | 6,3 GB |
| tipistipis | `Verim_21-20261114…-Diff.bak` | Diff | 14.11.2026 | 530 MB |

Her `.bak` dosyasının yanında aynı içeriğin `.zip`/`.7z` kopyası var.

⚠️ **Mezbaha datası sadece Differential yedek.** Diff yedek, ait olduğu Full yedek olmadan restore edilemez → mezbaha için **Full yedek gerekli**.

## 3. Restore Edilmiş Veritabanları (yerel)

| DB | Kaynak | Compat | Boyut | Recovery |
|---|---|---|---|---|
| `VerimSQL` | tipistipis `VerimSQL` Full (23.04.2026, SQL 17) | 110 | 25 MB | SIMPLE |
| `Verim_21` | tipistipis `Verim_21` Full (12.11.2026, SQL 17) — **Diff (14.11) uygulanmamış** | 170 | ~245 GB (ayrılan dosya) | FULL |
| `Verim_1-altın` | altıntabak `Verim_1` Full (13.11.2026, kaynak sunucu SQL 2014 / v12) | 120 | ~20 GB | FULL |

Restoranın kendi `VerimSQL` yedeği (13.11) ve mezbaha DB'leri **henüz restore edilmemiş**.

## 4. Mimari: Verim ERP (çok firmalı yapı)

```
VerimSQL  (sistem / ana DB — firmalar, kullanıcılar, yetkiler, menü, sabit kodlar)
 ├── Verim_1     → Altıntabak restoran
 ├── Verim_21    → TıpışTıpış e-ticaret + GeraPOS hızlı satış
 ├── Verim_1015  → Emin Helal Et mezbaha (firma/dönem)
 └── Verim_1016  → Emin Helal Et mezbaha (firma/dönem)
```

- Firma DB adı kalıbı: `Verim_<Firma_ID>` (`VerimSQL.FIRMA.Firma_ID`; `LISTNO` değil). Test sunucusunda doğrulandı, bkz. [02](02-test-sunucusu-inceleme.md).
- **Tüm firma DB'leri aynı şemayı kullanıyor.** Sektör farkı şema değil, *hangi tabloların dolu olduğu* ile ortaya çıkıyor → tek bir API şeması tüm müşterilere hizmet verebilir.
- Firmaların bazıları **yıl bazlı ayrı DB** (ör. LISTNO 87–94 → 2020–2025 dönemleri). API'de "firma + dönem → DB" çözümleyicisi gerekecek.

### 4.1 VerimSQL (sistem DB) — 96 tablo
Önemli tablolar: `FIRMA` (58 kolon), `KULLANICI`, `KULLANICIYETKI` (78k satır), `YETKI`, `FIRMAYETKISI`, `SUBEYETKI`, `DEPOYETKISI`, `BELGESERISI`, `DOVIZLER`, `RAPORMENU`, `EFATURABIRIM`, `TEVKIFATKODU`, `VERGIKODU`, `Ih_*` (ihracat kodları), `ETicaretEntegrasyon`.
Prosedürler: `__ParoladanFirmaVeKullaniciIDGetir`, `__KullaniciYetkileriniDuzenle`, `__GeraBelgeSerisiOlustur`, `__YeniSubeAktarimOlustur`.

🔐 **Güvenlik:** `FIRMA` tablosunda `Password`, `EFaturaUsername/Password`, `EArsivSMTPParola`, `UtsToken`, `MensupKey` kolonları var (değerler okunmadı). API bu kolonları **asla** dışarı vermemeli; ileride secret store'a taşınması değerlendirilmeli.

### 4.2 Firma DB'leri — nesne sayıları

| Nesne | Verim_21 | Verim_1-altın |
|---|---|---|
| Tablo | 490 | 508 |
| Trigger | 219 | 218 |
| Stored procedure | 187 | 191 |
| View | 133 | 134 |
| Fonksiyon (FN/IF/TF) | 105 | 105 |
| Foreign key | **sadece 41** | 41 |

➡️ İlişkiler büyük ölçüde FK ile değil **isim kuralıyla** tanımlı: `<Tablo>_ID` (PK), `<Tablo>_FID` (referans). Örn. `FATURADT.Fatura_FID → FATURA.Fatura_ID`. İlişki haritası bu kurala göre çıkarılmalı.

➡️ İş mantığının büyük kısmı **trigger + SP içinde** (219 trigger). API yazarken doğrudan tabloya INSERT yerine mevcut SP'lerin (`__FaturaInsert`, `__SiparisInsert`, `__KasaIslemInsert`, `__BankaIslemInsert`…) kullanılması ya da trigger yan etkilerinin çok iyi anlaşılması şart.

## 5. Modül Haritası (tablo önekleri / adlarına göre)

| Modül | Ana tablolar |
|---|---|
| Cari | `CARIKART` (101 kol.), `ADRES`, `SEVKADRES`, `CARIBANKA`, `CARIGORUSME`, `PLASIYER` |
| Stok | `STOKKART` (155 kol.), `ALTSTOK` (varyant), `BARKOD`, `FIYAT`, `FIYATGRUBU`, `STOKKATEGORI`, `STOKRESIM`, `BIRIMTANIM`, `LOT`, `SERILER`, `DEPOLAR`, `LOKASYON` |
| Satış/Alış belgeleri | `FATURA`/`FATURADT`, `IRSALIYE`, `SIPARIS`/`SIPARISDT`, `STOKFISI`/`STOKFISIDT`, `PERFATURA` |
| Finans | `KASAKART`/`KASAISLEM`, `BANKAKART`/`BANKAISLEM`, `CEKKART`/`CEKBORDRO`, `DEKONTFISI`/`DEKONTISL`, `TAKSITPLANI`, `POSHAREKET`, `KURTBL` |
| Muhasebe | `HESAPPLANI`, `MUHFISI`/`MUHFISIDT`, `MUHHAREKET`, `MUHBAGLANTISI`, `FN$EDefterDokumu`, `FN$IkiTarihArasiMizan` |
| e-Belge | `EFATURA*`, `EBELGEBILGISI`, `EIRSALIYEBILGILERI`, `E_SERI`, `__EFATURAESLESTIR`, `__EFATURAIPTAL`, `__EFATURAKAYIT`; `FATURA.UUID/EFaturaDurumu/EFaturaGIBCode/EFaturaSenaryo` |
| Üretim | `URETIM*`, `__URETIM*`, `ALTSTOKRECETE`, `FASON`, `KALITEKONTROL*` |
| Sevkiyat/Depo | `SEVKIYAT*`, `__DEPOTRANSFER*`, `DEPOSAY`, `KARGO*`, `ROTA*` |
| Restoran / POS | `__MASALAR`, `__SEPET`/`__SEPETDETAY`, `__VARDIYA`, `__DEPARTMANLAR`, `__YAZARKASA*`, `__HUGINBANKALISTESI`, `__PAVOSECENEKLER`/`__PAVOSEYYAR` (Pavo POS), `__GeraPOS*` SP'leri, `__PaketServis*Kapat` |
| Mezbaha (hayvan) | `__Hayvan_*` SP'leri (büyükbaş/küçükbaş giriş-çıkış, ön liste → fatura/sipariş), `__DARALAR`, `KANTAR` (VerimSQL) |
| Log/Audit | `__SQLLOG`, `__SQLHATALARI` (8,3M satır), `*_DEL` / `*_UPT` gölge tablolar, `rpr_DELETEDRECORDS`, `FATURALOG` |

## 6. Pazar Yeri / E-Ticaret Entegrasyonları (mevcut tablolar)

| Kanal | Tablolar / View | Verim_21'de veri |
|---|---|---|
| Trendyol | `__TY_STOK`, `__TY_ATTRIBUTE`, `__TY_BRAND`, `__TY_KATEGORI`, `__TYSECENEKLER`, `__TRRakip*`, view `__TY` | ✅ yoğun |
| Hepsiburada | `__HB_STOK`, `__HB_ALTSTOK`, `__HBUrunFiyat`, `__HBRakip*`, view `__HB` | ✅ yoğun |
| Ticimax | `__TICIMAXSTOK`, view `__TICIMAX`, `__TICIMAXALTSTOK` | ✅ |
| N11 | `__N11_*` | ✅ az |
| Pazarama | `__PAZARAMA_STOK`, view `__PZRM` | ✅ |
| İdefix | `__IDEFIX_STOK` | ✅ |
| Amazon | `__AMAZONSTOK` | ✅ az |
| PTT AVM | `__EPTT_*` | ✅ kategori |
| WooCommerce | `__WOO_STOK` | ✅ az |
| ÇiçekSepeti, Modanisa, Koçtaş, Getir/GetirÇarşı, Sefamerve, Akakçe, GittiGidiyor (`__GG_*`, sadece Verim_1) | ilgili `__*SECENEKLER` / `__*STOK` | ⬜ boş/ayar |
| Yemek: Trendyol Yemek, Yemeksepeti | `__TYYEMEK*`, `__YEMEKSEPETI*` | ⬜ |
| Genel XML/web | `__XML*`, `WEB*`, view'lar `__Products`, `__ProductImages`, `View_STOKKART_4Web` | ✅ |

Kalıp: her kanal için `__<KANAL>SECENEKLER` (ayar) + `__<KANAL>_STOK` (eşleştirme) + `STOKKART` üzerinde INSERT/UPDATE trigger'ı (`__HB_STOK_INSERT`, `__N11_STOKKART_UPDATE`…). Bu, ileride "kanal adaptörü" mimarisine birebir oturuyor.

## 7. Sektör Profilleri (dolu tablolar üzerinden)

**Verim_21 — e-ticaret + hızlı satış** (fatura: 31.12.2025 → 11.11.2026, 74.432 adet; 71,5k satış, 1,6k alış, iadeler)
Varyantlı ürün (`ALTSTOK` 31k), sipariş (`SIPARIS` 56k), depo sayım, çek/senet, dekont, pazar yeri tabloları, e-fatura iade/iptal.

**Verim_1-altın — restoran** (fatura: 02.08.2026 → 13.11.2026, 14.721 adet, hepsi satış)
`__FATURASTOKDETAYI` (78k), `__MASALAR` (66), `__SEPET`, `__DEPARTMANLAR`, `__KULLANICIKATEGORI`, Pavo POS ayarları, muhasebe (`HESAPPLANI`, `MUHHAREKET`).
Ek olarak **ASP.NET Identity + EF Core 5.0.17** tabloları (`__AspNetUsers`… `__EFMigrationsHistory`: 3 migration, 2022-06) ve Serilog benzeri `__APILogs` (719 kayıt) → **mevcut bir .NET API bu DB'ye bağlanmış.**

**Mezbaha** — veri yok (sadece Diff). Şemada `__Hayvan_*` SP'leri hazır.

## 8. Tespit Edilen Riskler / Dikkat Noktaları

1. **Mezbaha Full yedeği eksik.**
2. `Verim_21` Diff (14.11) uygulanmamış; `VerimSQL` restoranın değil tipistipis'in Nisan yedeği. Eşleme `Firma_ID` üzerinden yapıldığı için `FIRMA` tablosunda `Firma_ID = 21` aranmalı (LISTNO değil).
3. Compat level farkları (110 / 120 / 170) ve kaynak sunucu sürüm farkı (SQL 2014 vs SQL 2025). API SQL 2014 ile uyumlu sorgu yazmalı (ör. `STRING_SPLIT` yok — DB'de `STRING_SPLIT_2014` var).
4. FK neredeyse yok; bütünlük trigger ve uygulamaya emanet.
5. 219 trigger → API'den yazma işlemleri yan etkili; `SP$DisableAllTriggers` gibi tehlikeli SP'ler mevcut.
6. Enum'lar metin olarak tutuluyor (`ISLEMTIPI = 'Satış Faturası'`) → Türkçe karakter/collation duyarlılığı (`Turkish_CI_AS`, `I/İ` sorunu). Ör. `CEKKART_del` vs `CEKKART_DEL` iki DB'de farklı yazılmış.
7. Gölge tablolar (`*_DEL`, `*_UPT`) ve `__SQLHATALARI` (8,3M satır) büyüyor → rapor API'si için performans/arşiv konusu.
8. `FIRMA` tablosunda düz metin parola/token kolonları.
9. `Verim_21` dosya boyutu ~245 GB ayrılmış (muhtemelen log dosyası) — yerel disk planlaması.

## 9. Sonraki Adımlar (öneri, onay bekliyor)

1. Kullanıcıdan: SQL Server bağlantı bilgisi + mevcut .NET API GitHub linki + mezbaha Full yedeği.
2. Her modül için ayrı detay dokümanı: `docs/modules/<modul>.md` (tablolar, kolonlar, `_FID` ilişki haritası, trigger/SP yan etkileri, örnek sorgular).
3. Otomatik şema dökümü (tablo/kolon/SP/trigger tanımları) → `schema/` klasörüne versiyonlanabilir script olarak.
4. Mevcut .NET API'nin hangi tablo/SP'leri kullandığını eşleştirme.
5. Hedef API katmanlarının taslağı: Core (cari/stok/belge), Rapor, Entegrasyon (pazar yeri adaptörleri), e-Belge, POS (Pavo/GeraPOS).
6. Çoklu ajan çalışması için: modül bazlı bağımsız iş paketleri + ortak `CLAUDE.md` / kurallar dosyası.
