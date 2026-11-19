---
ozet: "🟧 Büyükbaş kesimde parça girişlerini yazar: hayvanın stoğuna ait parçalama reçetesinin (__URETIMRCT 'Parcalama') her satırı için kesim giriş fişine (ST_UretimGiris) bir STOKFISIDT satırı ekler. Satırlar kulak numarasını (LOKASYON), reçete satırını (OzelKod3_FID) ve müstahsil satırını (FFFaturaDT_FID) taşır. GeraPOSWeb 'api/Hayvan/HayvanBuyukBasStokFisiDetayGirisYaz' çağırır."
durum: taslak
tanim_hash: a824b321d4
kaynaklar:
  - "Tanım (tüm kaynaklarda aynı, hash a824b321d4)"
  - "_ref GeraPOSWeb: HayvanTumIslemlerRepository.ProcedureHayvanBuyukBasStokFisiDetayGirisYaz, BuyukBasHayvanKesimDetaylari"
  - "profil: V3 STOKFISIDT OzelKod3_FID %53, FFFaturaDT_FID %66"
---

## Parametreler

| Parametre | Anlam |
|---|---|
| `@kulakNumarasi` | Hayvanın kulak numarası |
| `@cikisMiktar` | Her parça satırına yazılan ilk miktar (adı "çıkış" ama `GIRENMIKTAR`'a yazılır) |
| `@firmaId` | Kullanılmıyor |
| `@depoId` | Kullanılmıyor; depo reçete satırından alınır |

## Adımlar

1. Bulunanlar:
   - **Fiş:** `IRSALIYENO LIKE @kulakNumarasi` ve 'Üretim Giriş' olan `STOKFISI`.
   - **Stok:** Müstahsil satırının (`FATURADT.LOKASYON = kulak no`, `FT_Mustahsil`) stoğu.
   - **Satır, fatura ve tarih:** Aynı müstahsil satırının ID'si, faturası ve fatura tarihi.
2. Stoğun ilk 'Parcalama' reçetesinin satırlarını (`__URETIMRCTDT`) cursor ile dolaşır. Her satır için bir `STOKFISIDT` ekler:
   - **Stok bilgisi:** Stok, ad, birim ve kod reçete satırından alınır. Depo da reçete satırının deposudur.
   - **Miktar:** `GIRENMIKTAR = MIKTARI = @cikisMiktar`.
   - **Kesim izi:** `LOKASYON` = kulak no, `ISLEMKODU = 'ST_UretimGiris'`.
   - **Bağlar:** `FATURA_FID` müstahsil makbuzuna, `FFFaturaDT_FID` müstahsil satırına bağlanır.
   - **Reçete izi:** `OZELKOD2` = reçete satırının `MIKTARTIPI`'si, `OzelKod3_FID` = reçete satırı ID.
3. Parça ağırlıkları sonradan `__Hayvan_BuyukBasStokFisiDtGuncelle` ile tek tek güncellenir.

## Sorunlar (düzeltme önerisi)

1. **Geçici şişen stok:** Bütün parçalara aynı miktar yazılıyor. Tartım güncellenene kadar her parça hayvanın tamamı kadar stok girişi gösterir.
2. **Tekil alt sorgular:** Aynı kulak numarası birden çok `FATURADT` ya da `STOKFISI` satırında geçiyorsa (yeniden kullanılmış numara, alış + müstahsil) alt sorgu hata verir. `LIKE` kulak numarasındaki `%`/`_`'i joker sayar.
3. **Reçete seçimi:** `TOP 1` sırasız ve 'Orjinal'/'Aktif' süzgeci yok (aktarım prosedürü süzüyor). Birden çok parçalama reçetesi olan stokta yanlış reçete seçilebilir.
4. **Transaction yok:** Cursor yarıda kesilirse eksik parçalı fiş kalır.
