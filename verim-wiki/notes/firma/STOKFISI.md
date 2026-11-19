---
ozet: Stok fişi başlığı — cari içermeyen stok hareketleri (devir, sayım, depo transferi, fire, sarf, üretim giriş/çıkış, sair giriş/çıkış); satırları STOKFISIDT'de.
durum: taslak
kolonlar:
  StokFisi_ID:
    genel: Birincil anahtar.
  ISLEMKODU:
    genel: "Fiş türü. Sözlükte (VerimSQL.ISLEMKODU, Grubu='StokFisleri'): ST_Devir, ST_MalSayimi, ST_DepoTransferi, ST_FireFisi, ST_SarfFisi, ST_UretimGiris, ST_UretimCikis. Kodda ayrıca: ST_SairGiris, ST_SairCikis (🟧 depo transferi/mobil), ST_UretimRezerve (üretim rezervi)."
  ISLEMTIPI:
    genel: "Tür metni. V8'de '#Tanimsiz# SP_Depo…' — sözlükte bulunmayan kod."
  GC_Tipi:
    genel: 1 giriş / 2 çıkış.
  IRSALIYENO:
    genel: "Fiş numarası (alan adı irsaliye ama fiş no). SP$GetLastSeriNo ile üretilir."
    sektor:
      eticaret: "'0STDT00000/00001' (depo transferi serisi)."
      mezbaha: "'OBBKK…' = hayvanın kulak (küpe) numarası (proje sahibi). 'WBKN…' ve 'ggaayy-n' biçimleri bilinmiyor."
  BELGENO:
    genel: Belge no.
    sektor:
      mezbaha: "'091126-4' (tarih-sıra) — kesim partisi."
      siparis: "Takım ürün üretim fişinde sipariş no."
  TARIH:
    genel: "Fiş tarihi. 🟧 __STOKFISIDT_INSERT her satır eklenişinde bu alanı satırın ISLEMTARIHI ile ezer."
  Depolar_FID:
    genel: Kaynak depo.
  Depolar_FID2:
    genel: Hedef depo (depo transferi).
  ACIKLAMA:
    genel: Açıklama.
    sektor:
      eticaret: "'Stok sayım fişidir'."
      mezbaha: "Sayısal değerler ('31','70') ve 'Mobil Depo Transferi'."
      toptan: "'Depo Talep Transferi', 'Mobil Sair Çıkış'."
  ACIKLAMA2:
    genel: "Açıklama 2 — 🟧 üretim fişinde sipariş carisinin adı."
  ACIKLAMA3:
    genel: Açıklama 3.
    sektor:
      siparis: "'ParçaBağımsız'."
  OZELKOD:
    genel: Özel kod (V21'de 'ST_Devir' — tür kodu kopyalanmış).
  Irsaliye_FID:
    genel: "🟧 Bağlı irsaliye — takım ürün sevkiyatında irsaliyeden üretilen üretim giriş/çıkış fişi. İrsaliye silinince fiş de silinir."
  Fatura_FID:
    genel: Bağlı fatura (mezbahada %61 — kesimden doğan fiş).
  FaturaDT_FID:
    genel: Bağlı fatura satırı (geçici negatif ID trigger'la düzeltilir).
  Uretim_FID:
    genel: Üretim emri (ST_UretimRezerve fişinde URETIM.RezerveStokFisi_FID'yi doldurur).
  DepoTalep_FID:
    genel: Depo talebi → DEPOTALEP.
  TOPLAM:
    genel: Tutar (yalnız V21'de, sayım/devir fişlerinde).
  StokFisi_UUID:
    genel: İç benzersiz kimlik.
sorular:
  - "[veri karşılaştırması] Mezbahada STOKFISI.IRSALIYENO 'WBKN…' ve 'ggaayy-n' biçimleri neyi kodluyor? ('OBBKK…' = kulak numarası, çözüldü)"
  - "V8'deki '#Tanimsiz#' ISLEMTIPI hangi ekrandan geliyor?"
kaynaklar:
  - "proje sahibi: 'OBBKK…' kulak numarası olarak kullanılıyor"
  - TGR_STOKFISI_After_Insert, TGR_StokFisi_InsteadOf_Delete, __STOKFISI_DELETE
  - __irsaliyeGirisStokFisiKaydet, __GirisStokFisiKaydet, __CikisStokFisiKaydet
  - VerimSQL.ISLEMKODU (Grubu='StokFisleri')
---

## Ne işe yarar

Cari karşılığı olmayan stok hareketleri. Stok etkisi satırlardadır ([STOKFISIDT](STOKFISIDT.md)); başlık yalnız gruplar.

| ISLEMKODU | GC | Kullanım (veri) |
|---|---|---|
| `ST_Devir` | 1 | Açılış/devir stoğu (V21) |
| `ST_MalSayimi` | 1/2 | Sayım farkı (V21) |
| `ST_DepoTransferi` | 2 → 1 | Depolar arası; trigger karşı depoya ayna satır yazar (V21, V3, V8) |
| `ST_FireFisi`, `ST_SarfFisi` | 2 | Fire / sarf |
| `ST_UretimGiris` / `ST_UretimCikis` | 1 / 2 | Üretim (mezbaha kesim, V1 takım ürün) |
| `ST_SairGiris` / `ST_SairCikis` 🟧 | 1 / 2 | Mobil depo transferi (`__DEPOTRANSFER`), sair çıkış (V8) |
| `ST_UretimRezerve` | — | Üretim rezervi |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_STOKFISI_After_Insert` 🟦 | ST_UretimRezerve ise URETIM.RezerveStokFisi_FID |
| DELETE | `TGR_StokFisi_InsteadOf_Delete` 🟦 | Önce satırları, sonra fişi siler |
| DELETE | `TGR_StokFisi_After_Delete` 🟦 | STOKFISI_DEL arşivi; URETIM fiş bağları ve GERCEKLESENURT |
| DELETE | `__STOKFISI_DELETE` 🟧 | Üretim fişiyse __URETIM bağını ve ilgili sevkiyat barkodlarını siler; sair fişse __DEPOTRANSFER bağını kaldırır |
