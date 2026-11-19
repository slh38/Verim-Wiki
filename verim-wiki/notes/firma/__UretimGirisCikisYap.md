---
ozet: "🟧 Üretim bildirimi: bir iş emri (__URETIM) için üretilen miktarı stoğa işler. Emrin giriş fişine mamul girişi (ST_UretimGiris), çıkış fişine reçete satırlarından orantılı hammadde çıkışı (ST_UretimCikis) yazar, aşama hareketini __URETIMASAMA'ya ekler, GERCEKLESENURT'u artırır. GeraPOSWeb 'UretimAsamaIlerlet' ve masaüstü bu prosedürü (__UretimGirisCikisYapAltUretimli üzerinden) çağırır. Tüm DB'lerde aynı sürüm."
durum: taslak
tanim_hash: 6a978ed4bd
kaynaklar:
  - "Tanım (elitra_Verim_25; hash tüm kaynaklarda aynı), __UretimIcinCikisDTInsert, __UretimGirisCikisYapAltUretimli"
  - "_ref GeraPOSWeb: UretimsController.UretimGirisCikisYapAltUretimli (POST api/Uretims/UretimAsamaIlerlet)"
---

## Parametreler

| Parametre | Anlam |
|---|---|
| `@Uretim_ID` | İş emri |
| `@Miktar`, `@Miktar2`, `@Miktar3` | Bildirilen miktar(lar). Miktar2/3 doluysa her biri ayrı giriş satırı ve ayrı aşama hareketi olur. |
| `@AsamaId` | Aşama (`__URETIMASAMAADI`); -1 = aşamasız |
| `@Operator` | Operatör ('-1' → NULL) |
| `@baslangicZaman`, `@bitisZaman` | Aşama süresi |
| `@KullaniciID`, `@BelgeNo` | Kullanıcı ve belge no (STOKFISIDT.OZELKOD3) |

## Adımlar

1. Emrin bilgilerini okur. `OZELKOD` '<SiparisDT_ID>.<SATIR>' biçimindeyse sipariş satırını, SATIR '1…' ise takım satırını (`SIPARISTAKIMDT`) bulur.
2. **Giriş fişi** yoksa açar (`SP$GetLastSeriNo` ile seri no, `ST_UretimGiris`) ve `__URETIM.GirisStokFisi_FID`'e yazar.
3. **Lokasyon:** Mezbaha dışında reçete ID'si adına bir `LOKASYON` (+ `LOKASYONDETAY`: reçetenin ilk 10 satırının açıklaması) açar. Mezbahada lokasyon parti no'dur.
4. **Mamul girişi:** `STOKFISIDT` satırı (`GIRENMIKTAR = @Miktar`, tutar = NETTUTAR / URETIMMIKTARI × @Miktar, `OZELKOD` = Uretim_ID, `OZELKOD2` = PARTINO, `OZELKOD3` = @BelgeNo).
5. **Aşama hareketi:** `__URETIMASAMA` (`ISLEMTIPI = 'GCFIS'`, operatör, başlangıç/bitiş zamanı).
6. `GERCEKLESENURT += @Miktar`, `ASAMADURUMU = 'GCFIS'`.
7. **Çıkış fişi** yoksa açar (`ST_UretimCikis`).
8. **Hammadde çıkışı:** `__URETIMDT`'nin her satırı ('Açıklama' satırları hariç) için `__UretimIcinCikisDTInsert`. Çıkış miktarı = satır MIKTARI ÷ URETIMCARPANI × bildirilen miktar. Stok kartı yoksa masraf/hizmet kartı (`INDMASHIZ`) satırı yazılır. Satır reçeteyse (`SATIRTURU = 'Recete'`) alt reçetenin ana mamulü çıkılır.

## Sektör anahtarı

`__SECENEKLER`'de `Kullanici_FID = 1` satırının `HayvanKesimTeraziMarkasi` dolu olması **mezbaha modu**nu açar:
- Lokasyon parti no olur.
- Çıkış miktarında çarpanlar 1 alınır.
- Gerçekleşen miktar yalnız `URETIMMIKTARI <= GERCEKLESENURT + @Miktar` koşulunda güncellenir.

## Bilinen sorunlar (düzeltme önerisi)

1. **Transaction yok, hata yakalama yok:** Giriş satırı yazılıp çıkış satırlarında hata olursa stok yarım kalır.
2. **Sessizce atlanan güncelleme:** `__URETIM` güncellemeleri `READPAST` ile yapılıyor; satır kilitliyse gerçekleşen miktar ya da fiş ID'si yazılmadan geçilir.
3. **Kırpılan cari adı:** Cari adı 50, açıklama 100 karakterde kesiliyor.
4. **Yanlış kullanıcının ayarı:** Mezbaha anahtarı sabit `Kullanici_FID = 1` satırına bakıyor.
5. **Dile bağlı dönem adı:** `set language turkish` ve `DATENAME(MONTH, …)` ile dönem adı sunucu diline göre yazılıyor.
