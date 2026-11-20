# Üretim: reçete, iş emri, aşama, fason

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine, elitra/brango/adım veritabanlarında salt okuma sorgularına ve GeraPOSWeb kaynak koduna dayanır; proje sahibi onayı bekliyor.

## Çekirdek değil, yerel

Verim'in çekirdek üretim tabloları (`URETIM`, `URETIMRCT`, `URETIMASAMA`…) bütün kaynaklarda boş. Tek istisna Elitra'daki birkaç yüz eski reçete satırı. Üretim tamamen yerel geliştiricinin 🟧 `__URETIM*` tablolarıyla yürüyor. GeraPOSWeb de bu tabloları kullanıyor.

| Kavram | 🟧 Tablo | Elitra | Brango | adım |
|---|---|---|---|---|
| Reçete | [__URETIMRCT](../ref/firma/tablolar/__URETIMRCT.md) / [DT](../ref/firma/tablolar/__URETIMRCTDT.md) | 55.387 / 460.038 | 19.930 / 212.837 | 392 / 1.246 |
| İş emri | [__URETIM](../ref/firma/tablolar/__URETIM.md) / [DT](../ref/firma/tablolar/__URETIMDT.md) | 33.866 / 465.395 | 1.477 / 13.678 | 160 / 882 |
| Aşama sözlüğü, süreç | `__URETIMASAMAADI`, `__URETIMSURECI/DT` | 16 aşama | 8 aşama | 5 aşama |
| Reçete / emir aşamaları | `__ASAMAURTRCT`, `__ASAMAURT` | 86.911 / 17.458 | 46.971 / 6.357 | 197 / 47 |
| Aşama hareketi | [__URETIMASAMA](../ref/firma/tablolar/__URETIMASAMA.md) | 31.138 | 1.518 | 48 |
| Tamamlanan aşama | `__URETIMBITTI` | 16.861 | 30 | 40 |
| Parti / plan | `__TOPLUURETIM`, `__URETIMPLANLAMA` | 6.765 / 7.364 | 449 / 7 | — |
| Fason | `__FASON`, `__FASONDTVERILEN`, `__FASONDTCEKILEN` | — | — | 1.252 / 4.660 / 1.251 |

Zelmira'da (saf çekirdek) üretim tablosu hiç yok; db mobilya ve tipistipis üretim yapmıyor.

Üretim kendi DevExpress Joker üretim yazılımından giriliyor; Joker `__` nesnelerini ve Verim'in verisini kullanıyor (proje sahibi, 2026-11-20). Aşağıdaki GeraPOSWeb yolu kaynak kodda olan yoldur.

## Akış

```mermaid
flowchart TB
  subgraph Tanım
    AS[__URETIMASAMAADI<br>aşama sözlüğü] --> SU[__URETIMSURECI/DT<br>aşama dizisi]
    SU --> R[__URETIMRCT 'Orjinal'<br>ana reçete]
    R --> RA[__ASAMAURTRCT<br>reçete aşamaları + süre]
  end
  SP[SIPARISDT] -->|sipariş satırına kopya| RK[__URETIMRCT kopyası<br>OZELKOD = SiparisDT.SATIR]
  R --> RK
  RK --> U[__URETIM iş emri<br>+ __URETIMDT + __ASAMAURT]
  U -->|aşama ilerlet| P[__UretimGirisCikisYap]
  P --> G[STOKFISIDT ST_UretimGiris<br>mamul +]
  P --> C[STOKFISIDT ST_UretimCikis<br>hammadde −]
  P --> H[__URETIMASAMA]
  P -->|GERCEKLESENURT| U
  U -->|tamamlandı| B[__URETIMBITTI]
```

1. **Reçete:** Ana reçeteler `ISLEMKODU = 'Orjinal'`. Elitra her sipariş satırı için kopya açıyor ve kopyanın `OZELKOD`'u '<SiparisDT_ID>.<SATIR>'. Brango'da satır miktarları ölçü formülüyle hesaplanıyor (`HESAPSABLONU`, `__URETIMRCTHESAPSABLONU`).
2. **İş emri:** Reçetenin satırları `__URETIMDT`'ye, aşamaları `__ASAMAURT`'a kopyalanır. Elitra'da emirlerin %99,99'u, Brango'da hepsi siparişe bağlı.
3. **Bildirim** (GeraPOSWeb `POST api/Uretims/UretimAsamaIlerlet` → `__UretimGirisCikisYapAltUretimli` → [__UretimGirisCikisYap](../ref/firma/prosedurler/__UretimGirisCikisYap.md)):
   - Emir başına tek giriş ve tek çıkış stok fişi tutulur; her bildirim bu fişlere satır ekler.
   - Hammadde çıkışı = reçete satır miktarı ÷ üretim çarpanı × bildirilen miktar.
   - Stok fişi satırında `OZELKOD` = Uretim_ID, `OZELKOD2` = parti no, `LOKASYON` = reçete ID'si. Mezbahada lokasyon parti no'dur.
4. **Tamamlanma:** Gerçekleşen miktar planlananı bulunca `__URETIM_INSERT/UPDATE` emrin tüm aşamalarını `__URETIMBITTI`'ye yazar.
5. **Fason** (yalnız adım): Fasoncuya hammadde verilir (`__FASONDTVERILEN`), mamul geri çekilir (`__FASONDTCEKILEN`). Çekiliş trigger'ı emrin gerçekleşen miktarını, sipariş rezervini ve `SIPARISDT.URETIMMIKTARI`'nı artırır.

## Sektöre göre

| | Elitra (mobilya, özel ölçü) | Brango (çelik kapı) | adım (e-ticaret + üretim) | Mezbaha (V3) |
|---|---|---|---|---|
| Reçete | Sipariş satırına özel kopya; kumaş, ölçü | Parametrik, ölçü formüllü; alt reçeteler | Standart | Karkas parçalama (`ORAN` = randıman, 'Kanca 1-4') |
| Emir | Siparişten, hafta-sıra partisi ('10-5') | Siparişten, haftalık parti ('27-HAFTA') | Az; fason ağırlıklı | 'ParçaBağımsız' kesim (GeraPOSWeb, parti 'ddMMyy-n') |
| Stok fişi | Var (emirlerin %96'sı) | **Neredeyse yok** (1.477 emrin 6'sı) | Var | Var |
| Aşamalar | Kumaş kesim, kırlent üretimi, montaj, malzeme kutusu… (16) | Kesim, büküm, kaynak, boyahane, montaj (8) | Terzihane, boya, paketleme (5) | Parçalama + operatör adları |

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **Yarım kalan stok:** `__UretimGirisCikisYap` transaction ve hata yakalama içermiyor. Çıkış satırlarında hata olursa mamul girişi yazılmış, hammadde düşülmemiş kalır.
2. **Atlanan güncellemeler:** Emir güncellemeleri `READPAST` ile yapılıyor; kilitte gerçekleşen miktar ve fiş bağlantısı sessizce atlanır.
3. **Yetim kayıtlar:** Emir silme trigger'ı tek satır varsayıyor ve aşama hareketlerini silmiyor. Elitra'da 183, Brango'da 24 yetim aşama hareketi var.
4. **Rastgele ayar:** `__URETIM_INSERT/UPDATE` sevkiyat türünü sırasız `TOP 1 __SECENEKLER`'den okuyor.
5. **Sabit kullanıcıya bağlı anahtar:** Mezbaha davranışı `__SECENEKLER`'de `Kullanici_FID = 1` satırının terazi ayarına bağlı.
6. **Fason trigger'ları:** Tek satır varsayıyorlar.
7. **Reçete şişmesi:** Elitra'da 55 bin reçete var ve yıl devrinde taşınıyor. Sipariş kopyaları hiç temizlenmiyor.
8. **Stok fişi tarihi bildirim tarihi değil:** `__UretimGirisCikisYap` fiş satırlarına emrin `URETIMTARIHI`'ni yazar (Elitra 35.504 / 35.504 giriş satırı). Gerçek üretim zamanı yalnız okutmalarda; okutmasız tamamlanan emirlerin (Elitra 21.673) bitiş tarihi bilinmez.
9. **Kullanılamayan tutar kolonları:** `__URETIM.TOPLAM` / `NETTUTAR` planlanan maliyetle tutmuyor; doğru değer `BIRIMFIYATI × URETIMMIKTARI` (= Σ `__URETIMDT.TOPLAMFIYATI`).

## API için öneriler

Uygulanan raporlar ve doğrulama: [Üretim modülü (API)](../api/uretim.md).

- Üretim için yalnız 🟧 `__URETIM*` tablolarını okuyun; çekirdek `URETIM*` boş.
- Ana reçete = `ISLEMKODU = 'Orjinal'`. Sipariş kopyası `OZELKOD`'dan sipariş satırına bağlanır.
- Emrin durumu için: `GERCEKLESENURT` / `URETIMMIKTARI`, `ASAMADURUMU` ve `__URETIMBITTI`.
- Stok etkisi `STOKFISIDT`'de (`ISLEMKODU` ST_UretimGiris / ST_UretimCikis, `OZELKOD` = Uretim_ID).
- Bildirim yazmak gerekirse `__UretimGirisCikisYapAltUretimli`'yi GeraPOSWeb gibi çağırın, ama transaction ile sarın. Brango gibi stok fişi kullanmayan müşteride bildirim yalnız aşama takibidir.

## Açık sorular

- Brango'da üretilen kapıların stoğa girişi hangi belgeyle yapılıyor (stok fişi neredeyse yok)?
- adım'daki parti no ('31-12-2056') ve `OZELKOD` ('E…') neyi kodluyor?
- Elitra'da sipariş başına reçete kopyası bilinçli bir tercih mi (müşteri özel ürün), yoksa ekranın yan etkisi mi?
- Mezbahada aşama adı olarak operatör adları kullanılıyor; aşama = operatör mü?
