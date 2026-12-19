---
ozet: "Çek bordrosu (başlık) — bir seferde yapılan çek giriş/çıkış işlemi: müşteriden çek alma, cariye ciro, bankaya tahsile verme, iade. Satırları CEKBORDRODT; her satır bir CEKKART'ın durumunu değiştirir (kartı program açar). Başlık cariye, gerekirse kasa/bankaya kayıt yazar."
durum: taslak
kolonlar:
  CekBordro_ID:
    genel: Birincil anahtar.
  ISLEMKODU:
    genel: "Veride: CK_CekGiris (müşteriden çek alındı), CK_CekCikisCH (cariye ciro / kendi çekimizle ödeme), CK_CekCikisBT (bankaya tahsile), CK_IadeAlinanCek, CK_IadeVerilenCek. Kodda ayrıca kasa/bankadan tahsil ve ödeme: CK_CekTahsilKasa/Banka, CK_CekOdemeKasa/Banka ve senet karşılıkları (CK_Senet…)."
  ISLEMTIPI:
    genel: "Tür metni ('Çek Giriş', 'Çek Çıkış (Cari Hesaba)', 'Çek Çıkış (Banka Tahsil)')."
  CariKart_FID:
    genel: Cari.
  HESAPKODU:
    genel: Cari kodu.
  HESAPADI:
    genel: Cari adı (maskeli).
  TARIHI:
    genel: Bordro tarihi.
  TOPLAMTUTAR:
    genel: Bordrodaki çeklerin toplamı.
  KAYITSAYISI:
    genel: Çek adedi.
  ORTALAMAVADE:
    genel: Ortalama vade.
  BORC:
    genel: "Cariye borç (çıkış bordrosu: ciro ettiğimiz çek cariye borç)."
  ALACAK:
    genel: Cariye alacak (giriş bordrosu).
  BankaKart_FID:
    genel: Bankaya tahsile verilen bordroda banka.
  KasaKart_FID:
    genel: Kasaya devirde kasa.
  ACIKLAMA:
    genel: Açıklama ('TAHSİLe koyuldu').
  SERINO:
    genel: Bordro no.
  DONEMNO:
    genel: Dönem.
  Plasiyer_FID:
    genel: Plasiyer.
kaynaklar:
  - TGR_CEKBORDRO_After_Insert/Update/Delete, TGR_CEKBORDRODT_After_Insert/Update/Delete, TGR_CekBordroDT_InsteadOf_Delete, SP$SilmiCekBordro
  - "profil: V21 78 bordro (hepsi CK_CekCikisCH — kendi çekleriyle ödeme), V3 15 (giriş), V8 278 (tüm türler)"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| Başlık INSERT | `TGR_CEKBORDRO_After_Insert` 🟦 | CARIKART borç/alacak; `CK_CekTahsilKasa/Banka`, `CK_CekOdemeKasa/Banka` (ve senet karşılıkları) ise KASAISLEM / BANKAISLEM kaydı |
| Başlık UPDATE | `TGR_CEKBORDRO_After_Update` 🟦 | Cari, kasa/banka kayıtlarını ve BAGLIPROJEDT'yi eşitler |
| Başlık DELETE | `TGR_CEKBORDRO_After_Delete` 🟦 | Satırları, kasa/banka kayıtlarını ve proje bağını siler, cariden düşer, CEKBORDRO_DEL arşivi |
| Satır INSERT | `TGR_CEKBORDRODT_After_Insert` 🟦 | CEKKART'ı günceller (durum, devir hesabı; kartı program açar), aynı evrakın önceki hareketlerini `CanDelete = 0` yapar. Kasa/banka kaydı yalnız bordrosuz satırda (`CekBordro_FID` NULL) |
| Satır DELETE | `TGR_CEKBORDRODT_After_Delete` 🟦 | Çekin önceki bordro satırı varsa çeki o durumuna döndürür ve önceki satırı silinebilir yapar (`CanDelete = 1`); yoksa (ilk giriş) CEKKART'ı ve muhasebe hareketini (MUHHAREKET, `CK_%`) siler; CEKBORDRODT_DEL arşivi |

## Bilinen sorunlar

1. **`SP$SilmiCekBordro` hatalı:** imleç `SELECT @CekBordro_ID FROM CEKBORDRODT` ile parametrenin kendisini tablodaki satır sayısı kadar döndürür (filtre yok); her turda aynı sorguyu çalıştırıp bordro satırlarından yalnız birinin (son okunan) `CanDelete` değerini alır; tüm tabloyu boşuna dolaşır. "Bordro silinebilir mi" kontrolü yanlış/yavaş.
2. Tek satır varsayan trigger'lar (satır silme instead-of imleçle güvenli).
3. `CK_CekOdemeBanka`: `TGR_CEKBORDRO_After_Insert` banka satırının `DOVIZALACAK/TLALACAK` kolonlarına `DOVIZBORC`'u (boş → 0) yazar; `ALACAK` doğru. TL karşılığını okuyan rapor çek ödemelerini görmez ([reçete](../../../api/yazma-cek.md)).
