---
ozet: Adisyonu/paket siparişi nakit kapatır — fatura tutarı (ya da verilen tutar) için KASAISLEM 'Tahsil' kaydı açar ve faturayı KAPATMA='Nakit' olarak işaretleyip adisyon etiketini kaldırır.
durum: taslak
tanim_hash: f629cbad6f
---

Parametreler: `@FaturaID`, `@KasaID` (KASAKART), `@IslemTutari` (NULL = faturanın tamamı), `@KullaniciID`.

1. Faturadan cari, tutar, plasiyer, şube, vardiya (`Rota`) bilgilerini alır.
2. `KASAISLEM` INSERT: satış faturasında `ISLEMTIPI = 'Tahsil'` (BORC), satış iadesinde 'Odeme' (ALACAK); açıklama `'<FATURANO> nolu fatura kapatma işlemi'`. (KASAISLEM trigger'ları cari bakiyesini işler.)
3. `TABLODEGKISI`'ne ekleyen kullanıcı.
4. `UPDATE FATURA SET KAPATMA = 'Nakit', ACIKLAMA4 = ''` → masa boşalır.

Adı "Paket Servis" olsa da genel adisyon kapatmada kullanılıyor. Kart ile kapatma: `__PaketServisKrediKapat` (BANKAISLEM 'Pos Kart Tahsil', KAPATMA='Pos Kart'); parçalı: `__PaketServisParcaliKapat` (ikisini sırayla çağırır, KAPATMA='#Muhtelif').

**Dikkat:** Kısmi ödemede (`@IslemTutari` < fatura) de fatura tamamen kapatılmış sayılır (KAPATMA='Nakit'); kalan bakiye cari hesapta borç olarak kalır.
