# İrsaliye ve stok fişi

!!! warning "Durum: taslak"
    SQL tanımlarına ve profil verisine dayanır; proje sahibi onayı bekliyor.

## Stok hareketinin üç kaynağı

Verim'de stok miktarı üç satır tablosundan gelir. `STOKKART.GIREN/CIKAN` bunların toplamıdır (trigger'larla artımlı, `SP$…StokToplamlari` ile toplu).

| Kaynak | Başlık | Satır | Cari | Kullanım |
|---|---|---|---|---|
| Fatura | [FATURA](../ref/firma/tablolar/FATURA.md) | FATURADT | var | satış, alış, iade |
| İrsaliye | [IRSALIYE](../ref/firma/tablolar/IRSALIYE.md) | **FATURADT** (`Irsaliye_FID`) | var (faturalanana kadar bakiyeyi etkilemez — proje sahibi teyidi) | sevk, konsinye |
| Stok fişi | [STOKFISI](../ref/firma/tablolar/STOKFISI.md) | [STOKFISIDT](../ref/firma/tablolar/STOKFISIDT.md) | yok | devir, sayım, transfer, fire, sarf, üretim |

!!! note "İrsaliyenin ayrı satır tablosu yok"
    Bir FATURADT satırı hem `Fatura_FID` hem `Irsaliye_FID` taşır. Faturalı satışta satır bir kez yazılır, iki belgeye birden bağlıdır; stok **bir kez** hareket eder.

## İrsaliye akışları

```mermaid
flowchart LR
  subgraph A[Fatura önce — restoran, hızlı satış]
    F1[FATURA + FATURADT] -->|TGR_FaturaDT_After_Insert<br>SP$FaturaIrsaliyesiOlustur| I1[IRSALIYE<br>ISLEMKODU = FT_Satis]
  end
  subgraph B[İrsaliye önce — e-ticaret, sipariş]
    I2[IRSALIYE IR_Satis<br>FATURADT Fatura_FID NULL] -->|faturalama| F2[FATURA<br>satırlar bağlanır]
    F2 --> D[IRSALIYE.Fatura_FID, DRM = 'F']
  end
```

| Veri | e-ticaret (V21) | restoran (Altın) |
|---|---|---|
| `IR_Satis` | 54.510 (220 faturasız) | 12 |
| `FT_Satis` | 17.181 | 13.973 |
| `IR_KonsinyeCikis` | 90 (89 faturasız) | — |

İrsaliye türleri (VerimSQL.ISLEMKODU, Grubu='Irsaliye'): `IR_Alis`, `IR_Satis`, `IR_AlisIade`, `IR_SatisIade`, `IR_Mustahsil`, `IR_KonsinyeGiris`, `IR_KonsinyeCikis`. Kodda ayrıca `IR_EmanetGiris/Cikis` (konsinye toplamlarına katılır, sözlükte yok).

e-İrsaliye alanları IRSALIYE'dedir (`UUID`, `EIrsaliyeDurumu`, `EIrsaliyeSenaryo='SEVK'`) — bkz. [e-Fatura / e-İrsaliye](efatura.md).

### Sipariş ve takım ürün sevkiyatında (🟧)

İrsaliye kesildikten sonra `__irsaliyeGirisCikislariniYap`:

- **Takım ürün yoksa:** `__REZERVSTOK.StokSevkMiktari` düşer, `SevkEdilenMiktar` artar.
- **Takım ürün varsa:** takım ürün için **üretim giriş** fişi (`ST_UretimGiris`, `__irsaliyeGirisStokFisiKaydet`), bileşenleri için **üretim çıkış** fişi (`ST_UretimCikis`) açılır; sevkiyat varsa okutulan koli barkodlarından (`__irsaliyeCikisStokFisiDTKaydet`), yoksa takım oranlarından (`__TekliCikisStokFisiDTKaydet`). Bu fişler `STOKFISI.Irsaliye_FID` ile irsaliyeye bağlıdır; irsaliye silinince `__J_IRSALIYE_DELETE` siler.

Faturadan aynı iş: `__FaturaGirisCikislariniYap`, `__GirisStokFisiKaydet`, `__CikisStokFisiKaydet`.

## Stok fişi türleri

| ISLEMKODU | GC | Not | Veri |
|---|---|---|---|
| `ST_Devir` | 1 | Açılış stoğu | V21 |
| `ST_MalSayimi` | 1/2 | Sayım farkı ('Stok sayım fişidir') | V21 |
| `ST_DepoTransferi` | 2→1 | Trigger karşı depoya ayna satır yazar (`StokFisiDT_FID`); stok toplamına katılmaz | V21, V3, V8 |
| `ST_FireFisi` / `ST_SarfFisi` | 2 | | — |
| `ST_UretimGiris` / `ST_UretimCikis` | 1/2 | Mezbaha kesimi, takım ürün | V1, V3 |
| `ST_SairGiris` / `ST_SairCikis` | 1/2 | 🟧 mobil depo transferi (`__DEPOTRANSFER`), 'Mobil Sair Çıkış'; sözlükte yok | V8 |
| `ST_UretimRezerve` | — | URETIM rezerv fişi | — |

### Satır yazılınca (🟦 `TGR_STOKFISIDT_After_Insert`)

- `ST_DepoTransferi`: hedef depo için ayna satır.
- Diğerleri: `STOKKART.GIREN/CIKAN/AlisMiktari/DovizToplamMaliyet` artımlı; giriş fişlerinde `ALISFIYATI` = son giriş maliyeti.
- `DEPOTALEPDT.Gerceklesen`, `URETIMDT.HarcananMiktar` (+`SP$UretimHarcananRezerve`), `INDMASHIZ` borç/alacak.
- Negatif (geçici) `FaturaDT_FID` gerçek ID'ye çevrilir.
- 🟧 `__STOKFISIDT_INSERT`: üretim girişini sipariş üretimlerine (`__SIPARISURETIM`) ve rezerve dağıtır; `STOKFISI.TARIH`'i satır tarihiyle ezer.

## Sektöre göre

| Kolon | e-ticaret | mezbaha (V3) | toptan (V8) |
|---|---|---|---|
| `STOKFISI.IRSALIYENO` | '0STDT00000/00001' | 'OBBKK…' (**kulak numarası**), 'WBKN…', '091126-4' | — |
| `STOKFISI.ACIKLAMA` | 'Stok sayım fişidir' | sayılar, 'Mobil Depo Transferi' | 'Depo Talep Transferi', 'Mobil Sair Çıkış' |
| `STOKFISIDT.LOKASYON` | — | 'PB-091126-1-2' (%94) | — |
| `STOKFISIDT.ACIKLAMA` | stok adı | karkas/parça adı ('DANA', 'DERİ BÜYÜKBAŞ') | 'BEYANNAME' |
| `IRSALIYE.ACIKLAMA4` | — | 'Fason' | 'BekletilenSatis' |

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. `TGR_Irsaliye_InsteadOf_Delete`: faturalanmış satırlar varsa onları korur ama irsaliyeyi yine siler → `FATURADT.Irsaliye_FID` boşa düşer.
2. `__J_IRSALIYE_DELETE`: `WHILE (COUNT > 0)` + `READPAST` → kilitli fiş varsa sonsuz döngü.
3. `SP$StokFisiStokToplamlari` eski sürümü (V1) `UNION` ile aynı hareketleri tek sayar; V8'deki yeni sürüm düzeltilmiş. **Müşteriler farklı Verim sürümlerinde** — `show_def.py --diff` ile kontrol edin.
4. `TGR_STOKFISIDT_After_Insert` ile toplu hesap `AlisMiktari`'nı farklı tanımlıyor (iade dahil/hariç).
5. 🟧 `__irsaliyeGirisStokFisiKaydet` depoyu `SELECT TOP 1 Depolar_ID FROM DEPOLAR` ile seçiyor — çok depolu firmada rastgele depo.
6. Sözlükte olmayan kodlar: `ST_SairGiris/Cikis`, `IR_Emanet*`, V8'de ISLEMKODU yerine metin ('Sair Çıkış') ve '#Tanimsiz#' ISLEMTIPI.

## API için öneriler

- Stok miktarını okurken `STOKKART.GIREN - CIKAN` hızlıdır ama trigger/sürüm farkı nedeniyle sapabilir; doğrulama için hareketlerden hesaplayın (`View_STOKHAREKETLERI`, depo bazında `FN$DepoStokMevcutlari`).
- İrsaliye yazarken satırı FATURADT'ye `Irsaliye_FID` ile, tek tek yazın; faturalamayı aynı satırlara `Fatura_FID` vererek yapın (yeni satır açmayın).
- Stok fişinde yalnız sözlükteki `ST_*` kodlarını kullanın.

## Açık sorular

- `[veri karşılaştırması]` Mezbahada `STOKFISI.IRSALIYENO` 'WBKN…' ve `STOKFISIDT.LOKASYON` 'PB-…' biçimleri neyi kodluyor? ('OBBKK…' = kulak numarası — proje sahibi.)
- V8'deki '#Tanimsiz#' ISLEMTIPI hangi ekrandan geliyor?

Çözülenler: faturalanmamış irsaliye cari bakiyeyi etkilemez (proje sahibi).
