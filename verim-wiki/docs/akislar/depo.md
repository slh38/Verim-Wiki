# Depo, sayım, transfer, lot/seri

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine ve GeraPOSWeb kaynak koduna dayanır; proje sahibi onayı bekliyor.

## Özet: neyi kim kullanıyor

| Alan | Tablolar | e-ticaret (V21) | restoran | sipariş (V1) | mezbaha (V3) | toptan (V8) |
|---|---|---|---|---|---|---|
| Depo | [DEPOLAR](../ref/firma/tablolar/DEPOLAR.md) | 3 | 1–2 | 14 | 11 | 3 |
| Sayım | [DEPOSAY](../ref/firma/tablolar/DEPOSAY.md) / [DEPOSAYDT](../ref/firma/tablolar/DEPOSAYDT.md) | **210 / 87.325** | — | 1 / 1 | — | — |
| Depo talebi | [DEPOTALEP](../ref/firma/tablolar/DEPOTALEP.md) / [DEPOTALEPDT](../ref/firma/tablolar/DEPOTALEPDT.md) | — | — | 2 / 12 | — | 10 / 15 |
| Lokasyon | [LOKASYON](../ref/firma/tablolar/LOKASYON.md) | — | — | — | 7 (kulak no) | 1 (reçete) |
| Lot / seri | LOT, LOTHAREKET, SERILER, SERIHRKT, SPRLOTHAREKET, SPSERILER | — | — | — | — | — |
| 🟧 Mobil transfer | `__DEPOTRANSFER*` | — | — | — | — | — |

**Lot ve seri takibi hiçbir müşteride kullanılmıyor** (tüm tablolar boş). Kod çekirdekte hazır: trigger'lar geçici ID çözümü, LOT toplamları, seri son durumu, transferde ayna lot hareketi.

## Depo bazında stok

Depo stoğu tabloda tutulmaz; FATURADT + STOKFISIDT hareketlerinden hesaplanır. `STOKKART.GIREN/CIKAN` firma toplamıdır, depo kırılımı yoktur.

```mermaid
flowchart LR
  FDT[FATURADT<br>Depolar_FID] --> H[hareket birleşimi]
  SDT[STOKFISIDT<br>Depolar_FID<br>+ transfer ayna satırı] --> H
  H --> A[FN$DepolarinStokMevcudu<br>stok → depolar]
  H --> B[FN$DepoStokMevcutlari<br>depo → stoklar]
  H --> C[View_DepoMevcutlari<br>🟧 POS stoğu]
  H --> X[🟧 __DepolarinStokMevcuduRezervli<br>GeraPOSWeb — transfer hariç!]
```

| Nesne | Doğru mu? |
|---|---|
| `FN$DepolarinStokMevcudu(@stokid)` | ✅ `UNION ALL`, transfer dahil — **API için önerilen** |
| `FN$DepoStokMevcutlari(@depoid)`, `View_AktifDepoToplamlari` | ✅ çoğunlukla; `UNION` + satır ID, FaturaDT_ID = StokFisiDT_ID çakışmasında tek sayım (seyrek) |
| `View_DepoMevcutlari` | ✅ |
| `FN$StokDepoMevcudu`, `FN$TarihliStokDepoMevcudu` | ⚠️ iki toplamı `UNION` ile döndürür; eşitse biri düşer |
| `DEPOTOPLAMI` | ❌ yalnız FATURADT (sayım/transfer/üretim yok), ondalık yuvarlanır |
| 🟧 `__DepolarinStokMevcuduRezervli` | ❌ depo transferlerini dışlar; açık siparişin tamamını düşer |

## Depo transferi

Çekirdek transfer bir stok fişidir (`ST_DepoTransferi`, bkz. [İrsaliye ve stok fişi](irsaliye-stokfisi.md)):

1. Başlık: `Depolar_FID` = çıkan, `Depolar_FID2` = giren depo.
2. Kullanıcı yalnız çıkış satırlarını yazar; `TGR_STOKFISIDT_After_Insert` her satır için hedef depoya **ayna satır** yazar (`StokFisiDT_FID` = asıl satır, giren/çıkan yer değiştirmiş, `LOKASYON` ↔ `KARSILOKASYON`).
3. `SP$DepoTransferiSatirlari` aynaları asıl satırlardan yeniden eşitler; `SP$DepoTransferiLotGirisi` lot hareketlerinin aynasını yazar.
4. Satırın `DepoTalepDT_FID`'si varsa talep satırının `Gerceklesen`'i güncellenir.

Kaynaklar: masaüstü Verim, GeraPOSWeb "Depo Transfer" ekranı (`DepoTransfer.razor`, barkod okutarak çıkış satırı yazar), V8'de depo talebinden ('Depo Talep Transferi'). 🟧 Mobil "sair giriş/çıkış" yolu (`__DEPOTRANSFER`, `ST_SairCikis`/`ST_SairGiris` iki ayrı fiş) V8'de fişleriyle görülüyor ama başlık tabloları boş.

## Depo sayımı

```mermaid
flowchart LR
  W[GeraPOSWeb Depo Sayım<br>barkod okutma] --> S[DEPOSAY + DEPOSAYDT<br>SAYILAN, SAYIMMEVCUDU]
  S -->|🟧 __DepoSayimTekrarlanan| S2[birleştirilmiş kopya sayım]
  S -->|masaüstü: stoğa aktar| F[STOKFISI ST_MalSayimi<br>'Stok sayım fişidir']
  F --> D[DEPOSAY.StokFisi_FID]
```

- V21'de 210 sayımın 158'i stoğa aktarılmış (`StokFisi_FID` dolu); 87 bin satırın %97'si GeraPOSWeb biçiminde (`SATIR = '0-00001'`).
- Aynı stok birden çok satırda olabilir; stok/varyant bazında toplanmalı.
- Sayım kendi başına stoğu değiştirmez; fark `ST_MalSayimi` fişiyle girer (V21'de `ST_MalSayimi` fişleri). Aktarımı yapan kod veritabanında değil.

## Depo talebi (V1, V8)

Talep (`TalepMiktari`) → onay (`OnayMiktari`) → transfer fişi satırı `DepoTalepDT_FID` ile (`Gerceklesen`). Başlık toplamları satır trigger'larıyla **artımlı** tutulur (bkz. [DEPOTALEP](../ref/firma/tablolar/DEPOTALEP.md)).

## Lokasyon: sektöre göre

| Yer | Çekirdek anlamı | Gerçek kullanım |
|---|---|---|
| `LOKASYON.LOKASYON` | raf/göz kodu | mezbaha: **hayvan kulak numarası** ('OBBKK…', 'WBKN…'); toptan: üretim reçetesi no |
| `FATURADT.LOKASYON` | satırın rafı | mezbaha: hayvan alış satırında kulak no; restoran: **'İmha Et'** (iade satırı işlemi, `EKACIKLAMA = 'Iade - İmha Et -'`) |
| `STOKFISI.IRSALIYENO` | fiş no | mezbaha: kesim fişinde kulak no |
| `STOKFISIDT.LOKASYON` | satırın rafı | mezbaha: kulak no ya da `'PB-<parti>-<n>-<m>'` (parti = `__URETIM.PARTINO`, ör. '091126-1') |

🟧 `__J_FATURADT_DELETE`: 'Müstahsil Makbuzu' satırı silinince o kulak numaralı tüm stok fişlerini, satırlarını ve LOKASYON kaydını metin eşleşmesiyle siler.

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. 🟧 `__DepolarinStokMevcuduRezervli` (GeraPOSWeb'in depo stoğu): `ISLEMKODU != 'ST_DepoTransferi'` ile **transferleri dışlar** → transfer yapan firmada depo mevcutları yanlış (çıkan depo fazla, giren depo eksik). Açık siparişin `KALAN`'ı yerine `CIKANMIKTAR`'ı düşer → kısmi sevkli sipariş fazla düşülür.
2. `DEPOTOPLAMI` yalnız fatura satırlarını okur ve miktarı ondalıksız `numeric`'e çevirir.
3. `FN$StokDepoMevcudu` / `FN$TarihliStokDepoMevcudu`: iki toplam `UNION` ile → eşit toplamlarda bir satır kaybolur.
4. 🟧 `__DEPOTRANSFERONAYDT_DELETE` ölü: `@depoTransferId` atanmıyor, hiçbir şey silinmiyor.
5. DEPOTALEP toplamları artımlı; DEPOTALEPDT'de DELETE trigger'ı yok. Başlıkta `Gerceklesen` decimal(18,0) (Kg yuvarlanır); `Kalan`'ı trigger yazmıyor.
6. `TGR_LOTHAREKET_After_Insert`: `@insertedrefcarp` atanmıyor → birim çarpanı yok sayılır; SPRLOTHAREKET.KarsilananMiktar faturanın **tüm** lot hareketlerinin toplamı (satır ayrımı yok). Lot kullanılırsa düzeltilmeli.
7. `SP$CheckSeriNo` dinamik SQL'i metin birleştirerek kuruyor (SQL enjeksiyonu riski; parametreler kullanıcıdan gelmemeli).
8. GeraPOSWeb sayım ve transfer ekranları satırları `AddAsync` ile beklemeden yazıp sayfayı yeniliyor → hata durumunda satır kaybı fark edilmez. (Transfer ekranında `SAAT` saniyesi dakika değeriyle dolduruluyor — küçük hata.)
9. Tek satır varsayan trigger'lar: `TGR_DEPOSAY_After_Delete`, `TGR_DEPOTALEPDT_*`, `TGR_SERILER_Instead_Of_Delete`, `__LOKASYONINSERT`.
10. 🟧 `__J_FATURADT_DELETE` kulak numarasına göre global silme yapar (depo/tarih kontrolü yok).

## API için öneriler

- Depo bazında stok: `FN$DepolarinStokMevcudu(@stokid)` mantığı (FATURADT + STOKFISIDT, `UNION ALL`, transfer ayna satırları dahil). `__DepolarinStokMevcuduRezervli` ve `DEPOTOPLAMI` kullanılmamalı.
- Rezervli (satılabilir) stok gerekiyorsa açık siparişin `KALAN`'ını düşün.
- Depo transferi yazarken yalnız çıkış satırlarını tek tek yazın; ayna satırı trigger üretir.
- Sayım okuması: `DEPOSAYDT`'yi stok + varyant bazında toplayın; stoğa aktarılmış mı → `DEPOSAY.StokFisi_FID`.
- Lot/seri: şimdilik API kapsamı dışı (veri yok).
- `LOKASYON` kolonlarını sektör bağlamı olmadan "raf" olarak yorumlamayın.

## Açık sorular

- `[veri karşılaştırması]` 'WBKN…' de kulak numarası mı? 'PB-…' parça kodu mu?
- Sayımı stoğa aktarma (ST_MalSayimi fişi): fark mı, sayılan mı yazılıyor? (masaüstü Verim)
- V1'deki DEPOLAR maliyet/bakiye kolonlarını hangi ekran yazıyor?
- V8'de talepten fazla transfer (`Kalan = -3`) bilinçli mi?
- Lot/seri takibine ihtiyaç var mı (ilaç/UTS, son kullanma)? Çekirdek altyapı hazır ama kullanılmıyor.
