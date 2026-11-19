---
ozet: GeraPOSWeb API'sinin fatura/irsaliye kaydettiği SP — başlık + satırları TVP ile alır, tek transaction'da belge, satır, stok, fire fişi ve log kayıtlarını oluşturur; yeni belgenin ID'sini döndürür.
durum: taslak
tanim_hash: e945f78142
kaynaklar:
  - GeraPOSWeb FaturaRepository.cs (çağıran)
---

## Çağıran

**GeraPOSWeb API** (`FaturaRepository.cs`) — `CommandType.StoredProcedure` + `ExecuteScalar`. Mobil/web satış, adisyon kapatma ve web irsaliyesi bu SP ile yazılır.

## Parametreler

| Parametre | Tip | Açıklama |
|---|---|---|
| `@KullaniciId` | int | VerimSQL.KULLANICI.Kullanici_ID — plasiyer, şube, depo varsayılanları ve belge serisi buradan okunur |
| `@FirmaId` | int | VerimSQL.FIRMA.Firma_ID |
| `@Fatura` | `__FaturaWebType` (TVP, 12 kolon) | Tek satır: `MasaId, FaturaId (0 = yeni), CariId, DepoId, Aciklama, Aciklama2, Aciklama3, Aciklama4, SevkAdresi_FID, Faturadresi_FID, IslemKodu, SAYFA` |
| `@FaturaDetay` | `__FaturaDetayWebType` (TVP, 16 kolon) | Satırlar: `SiraNo (1..n), FaturaDetayId (0 = yeni), SepetId, SiparisDT_FID, StokId, Birimi, BirimFiyat, Miktar, Toplam, OZELKOD3, TakimUrun, REFBIRIMI, REFCARP, BARKOD, IND, LOKASYON` |

> TVP'de kolon adı yazım hatalı tanımlı: `Faturadresi_FID` (GeraPOSWeb `FaturaAdresi_FID` adıyla gönderir). ADO.NET TVP'yi kolon **sırasına** göre eşlediği için çalışır; yeni API'de kolon sırası birebir korunmalıdır. Bu adres değeri SP içinde kullanılmıyor.

**Dönüş:** `SELECT @faturaId` (FT_* işlemlerde) ya da `SELECT @irsaliyeId` (IR_*). Hata durumunda **sonuç seti dönmez**.

## Akış

1. Gelen TVP'leri XML olarak `__SQLLOG`'a yazar (her çağrıda 2 log satırı — `__SQLLOG`'un büyümesinin nedeni).
2. Varsayılanlar: plasiyer, şube, depo ← `VerimSQL..KULLANICIVARSAYILAN`; belge serisi ← `VerimSQL..BELGESERISI` (yoksa `'FİS0000000/'`); KDV durumu ← `SECENEK.SATISFTRKDV`; vardiya ← açık `__VARDIYA`; vade ← `CARIKART.VADEGUNU`.
3. ISLEMTIPI/GC_Tipi/HAREKETTURU'yu IslemKodu'ndan belirler (FT_Satis, FT_Alis, FT_AlisIade, FT_SatisIade, IR_Satis, IR_Alis, IR_AlisIade, IR_SatisIade).
4. Belge no: `SP$GetLastSeriNo` (FATURA.FATURANO ya da IRSALIYE.IRSALIYENO).
5. **Yeni belge** (FaturaId ≤ 0): FATURA ya da IRSALIYE'ye INSERT + `TABLODEGKISI` (ekleyen kullanıcı). **Mevcut belge**: sadece cari, açıklamalar, masa, sevk adresi güncellenir.
6. Her satır için:
    - Stok bilgisi `__GeraPOSStokGetir` ile alınır (KDV, birim, maliyet).
    - KDV dahil/hariç hesabı, iskonto.
    - LOKASYON `'X_Y'` biçimindeyse `LOKASYON = X`, `OZELKOD2 = Y`. Lokasyon stoğu yetmiyorsa **'Fire Fişi'** (STOKFISI ST_FireFisi) açılır.
    - Yeni satır: FATURADT INSERT (OZELKOD3 = plasiyer kısa adı, EKALAN1 = '1') → `SP$FisStokToplamlari(@FDTID,'F')` → `SP$SiparisDTKalanToplamlari`.
    - Sepette seçilmiş ürün opsiyonları (`__SEPETDETAY_DEL`) varsa `__FATURASTOKDETAYI`'na yazılır ve satır ACIKLAMA'sı 'Ürün - opsiyon1- opsiyon2' olur. TVP'deki OZELKOD3 doluysa o da `__FATURASTOKDETAYI` açıklaması olarak eklenir.
    - Mevcut satır: miktar/fiyat/tutar alanları güncellenir.
7. Başlık toplamları (KDV, TOPLAM, NETBORC/NETALACAK, TLBORC/…, ARATOPLAM, INDIRIM, ToplamMiktar) **mevcut değere eklenerek** güncellenir.
8. COMMIT; hata olursa ROLLBACK + `__SQLHATALARI`'na yazar.

## Sektöre özgü yazdığı değerler

| Kolon | Yazılan değer |
|---|---|
| `FATURA.PerFatura_FID` | **Masa ID** (@masaId) |
| `FATURA.Rota` | **Açık vardiya ID'si** |
| `FATURA.BELGENO` | O günkü fatura sayısı + 1 (mutfak sıra no) |
| `FATURA.KAPATMA` | `'-'` (FIRMA.ISFTPUPLOAD=1 ise `''`) |
| `FATURA.ACIKLAMA2` | Her zaman NULL (gelen değer sadece 'mobil' kontrolü için kullanılır) |
| `FATURADT.OZELKOD3` | PLASIYER.KISAADI |
| `FATURADT.EKALAN1` | `'1'` |

## Sürümler

| Sürüm | Kaynaklar |
|---|---|
| A | V21, V1, V2 |
| B | Altın, V3 |
| C | V8 |

Farklar için: `tools/show_def.py __FaturaWebIslemleri --diff`.

## Bilinen sorunlar / riskler

1. **Hatalar yutuluyor:** CATCH bloğu hatayı `__SQLHATALARI`'na yazıp sessizce bitiyor; çağıran sadece "sonuç yok" görür. API hata durumunu ayırt edemez.
2. **GC_Tipi tutarsız:** Satış faturasında da `GC_Tipi = 1` yazar (masaüstü satışta 2 kullanır). GC_Tipi'ye göre filtreleyen raporlar web satışlarını yanlış sınıflar.
3. **Toplamlar birikimli:** Mevcut faturaya satır eklenirken/güncellenirken başlık toplamları yeniden hesaplanmaz, eklenir. Güncellenen satırlar başlıkta çift sayılabilir.
4. **Belge no yarışı:** BELGENO `COUNT(*)+1` ile, FATURANO `SP$GetLastSeriNo` ile üretiliyor; eşzamanlı isteklerde aynı numara üretilebilir.
5. **Fire fişi metni** `__J_FATURA_DELETE`'in aradığı metinle eşleşmiyor; fatura silinince web fire fişleri kalır.
6. Satır satır `WHILE` döngüsü + her satırda `__GeraPOSStokGetir` çağrısı — çok satırlı belgelerde yavaş.
