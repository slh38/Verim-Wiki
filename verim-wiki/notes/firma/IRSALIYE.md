---
ozet: İrsaliye başlığı — satırı ayrı tabloda değil FATURADT'dedir (FATURADT.Irsaliye_FID). Faturalı satışta fatura trigger'ı otomatik açar; tek başına irsaliye (IR_*) faturalanınca Fatura_FID ve DRM='F' dolar.
durum: taslak
kolonlar:
  Irsaliye_ID:
    genel: Birincil anahtar. FATURADT.Irsaliye_FID, STOKFISI.Irsaliye_FID, SPSEVKIYAT.Irsaliye_FID buraya bakar.
  Fatura_FID:
    genel: "Bağlı fatura. Faturadan otomatik açılan irsaliyede ve faturalanmış irsaliyede dolu; NULL = henüz faturalanmamış irsaliye (V1'de %45)."
  DRM:
    genel: "'F' = faturalandı. Doluluğu Fatura_FID ile birebir aynı."
  ISLEMKODU:
    genel: "Belge türü; faturalanınca değişmez. Bağımsız irsaliye: IR_Satis, IR_Alis, IR_SatisIade, IR_AlisIade, IR_Mustahsil, IR_KonsinyeGiris, IR_KonsinyeCikis (VerimSQL.ISLEMKODU, Grubu='Irsaliye'). Faturadan açılan irsaliyede faturanın kodu (FT_Satis…) kopyalanır."
  ISLEMTIPI:
    genel: İşlem türü metni (faturadan kopya).
  IRSALIYENO:
    genel: "İrsaliye numarası. Faturadan açılanda faturanın seri/numarası (V21: 'TS…', 'YF…'; Altın: 'FTS000000/000003')."
  CariKart_FID:
    genel: Cari.
  Depolar_FID:
    genel: Depo.
  GC_Tipi:
    genel: 1 giriş / 2 çıkış.
  TARIH:
    genel: İrsaliye tarihi.
  SEVKTARIHI:
    genel: Fiili sevk tarihi.
  SevkAdres_FID:
    genel: Teslimat adresi → ADRES (yalnız e-ticarette dolu).
  OZELKOD:
    genel: Özel kod.
    sektor:
      eticaret: Pazar yeri (TRD, HB, N11, PZRM) — faturadan kopya.
  ACIKLAMA:
    genel: Açıklama (faturadan kopya).
    sektor:
      eticaret: Pazar yeri sipariş no.
  ACIKLAMA3:
    genel: Kaynak etiketi (faturadan kopya).
    sektor:
      eticaret: "Kargo takip no / 'Hızlı Satış'."
      siparis: "'Mobilden gelen irsaliye', 'Webden gelen irsaliye' (GeraPOSWeb)."
      restoran: "'AdisyonFisi'."
  ACIKLAMA4:
    genel: "Belge etiketi — 'AdisyonFisi' (restoran), 'Fason' (mezbaha), 'BekletilenSatis' (toptan)."
  EIrsaliyeDurumu:
    genel: "e-İrsaliye gönderim durumu ('Kuyrukta', \"Gib'e gönderildi\")."
  EIrsaliyeSenaryo:
    genel: "e-İrsaliye senaryosu ('SEVK')."
  UUID:
    genel: e-İrsaliye ETTN.
  Irsaliye_UUID:
    genel: İç benzersiz kimlik (ALTSTOK bağı için).
  IrsaliyeDT_Sayisi:
    genel: Satır sayısı (seyrek dolu).
  TOPLAM:
    genel: KDV hariç toplam (faturadan kopya; irsaliye cari bakiyeyi etkilemez).
  NETBORC:
    genel: "Bilgi amaçlı (cariye yazılmaz). Faturalanmamış irsaliye cari bakiyeyi etkilemez (proje sahibi teyidi)."
kaynaklar:
  - "proje sahibi: faturalanmamış irsaliye cari bakiyeyi etkilemez (cari trigger'ları da yalnız FATURA'yı okuyor)"
  - TGR_Irsaliye_InsteadOf_Delete, TGR_Irsaliye_After_Delete, __J_IRSALIYE_DELETE
  - TGR_FaturaDT_After_Insert, TGR_Fatura_After_Update, SP$FaturaIrsaliyesiOlustur
  - SP$IrsaliyeAltStokBilgileriniYaz, SP$IrsaliyeStokToplamlari
  - VerimSQL.ISLEMKODU (Grubu='Irsaliye')
---

## Ne işe yarar

Verim'de irsaliyenin **ayrı satır tablosu yoktur**: başlık IRSALIYE, satırlar FATURADT'dedir (`FATURADT.Irsaliye_FID`). İki kullanım:

1. **Faturadan otomatik irsaliye:** Faturanın ilk satırı yazılınca `TGR_FaturaDT_After_Insert` / `SP$FaturaIrsaliyesiOlustur` faturanın kopyası bir IRSALIYE açar ve satırları ona bağlar. `TGR_Fatura_After_Update` başlık alanlarını eşitler. Restoranda her adisyonun bir irsaliyesi vardır (Altın 13.985).
2. **Bağımsız irsaliye (`IR_*`):** Önce irsaliye kesilir (satırları `Fatura_FID` NULL FATURADT), sonra faturalanınca satırlar faturaya bağlanır, `Fatura_FID` ve `DRM='F'` dolar. Sipariş firmasında (V1) ve mezbahada kullanılıyor.

Veri (ISLEMKODU, faturalanınca da değişmez):

| | e-ticaret (V21) | restoran (Altın) |
|---|---|---|
| `IR_Satis` (önce irsaliye) | 54.510 — 220'si faturasız | 12 |
| `FT_Satis` (faturadan otomatik) | 17.181 | 13.973 |
| `IR_Alis` / `FT_SatisIade` / `IR_AlisIade` | 1.717 / 1.120 / 92 | — |
| `IR_KonsinyeCikis` | 90 — 89'u faturasız (konsinye) | — |

e-Ticarette ana akış **irsaliye → fatura**; restoranda **fatura (adisyon) → otomatik irsaliye**.

Stok hareketi FATURADT satırlarındadır; irsaliye ayrı stok hareketi üretmez (fatura + irsaliye çift sayılmaz).

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| DELETE | `TGR_Irsaliye_InsteadOf_Delete` 🟦 | Faturalanmış satırı yoksa FATURADT satırlarını siler; **irsaliyeyi her durumda siler**; SPSEVKIYAT bağını kaldırır |
| DELETE | `TGR_Irsaliye_After_Delete` 🟦 | IRSALIYE_DEL'e arşivler |
| DELETE | `__J_IRSALIYE_DELETE` 🟧 | İrsaliyeye bağlı stok fişlerini (STOKFISI/STOKFISIDT, takım ürün üretim giriş/çıkış fişleri) siler |

## Bilinen sorunlar

1. `TGR_Irsaliye_InsteadOf_Delete` faturalanmış satır varsa satırları korur ama irsaliyeyi yine siler → FATURADT.Irsaliye_FID var olmayan kayda bakar. Açıklama yorumu FATURA trigger'ından kopya.
2. `__J_IRSALIYE_DELETE` `WHILE (SELECT COUNT(*) …) > 0` döngüsünde `READPAST` ile siler; kilitli bir stok fişi atlanırsa sayaç düşmez → **sonsuz döngü** riski.
3. `TGR_Fatura_After_Delete` satırsız tüm irsaliyeleri siler (bkz. [FATURA](FATURA.md)).
