---
ozet: Genel amaçlı sözlük/lookup tablosu — stok grubu, marka, özel kodlar, cari grubu, belge özel kodları gibi bütün "seçmeli kod" değerleri TURU alanıyla ayrılarak burada tutulur.
durum: taslak
kolonlar:
  OzelList_ID:
    genel: Birincil anahtar. Diğer tablolardaki OzelKod*_FID, StokGrubu_FID, Markasi_FID, CariGrubu_FID, Grubu_FID kolonları buraya bakar.
  TURU:
    genel: "Değerin hangi tablonun hangi kolonu için olduğu: '<Tablo>_<Kolon>' (ör. 'StokKart_StokGrubu_FID', 'Stokkart_Markasi_FID', 'CariKart_CariGrubu_FID', 'Fatura_OzelKod_FID'). Büyük/küçük harf tutarsız ama collation duyarsız olduğu için eşleşir."
  OZELKOD:
    genel: Görünen kod/değer (ör. marka adı, grup adı, 'TRD').
    sektor:
      eticaret: "Pazar yeri kodları (TRD, HB, N11…), markalar, stok grupları."
      restoran: "'GERAPOS', 'Paket' gibi kanal/grup değerleri."
      siparis: İl adları (TURU='CariKart_IL').
      mezbaha: "'İMHA', 'KENDİSİ' gibi sınıflandırmalar."
  ACIKLAMA:
    genel: Açıklama.
  TIPI:
    genel: "'Ortak' = tüm firmalarda ortak değer (seyrek)."
  Upt_Flg:
    genel: Aktarım bayrağı; TGR_Ozellist_InsteadOf_Update özel geçiş kuralıyla yönetir.
---

## TURU değerleri (gözlenen)

| TURU | Kullanan kolon |
|---|---|
| `StokKart_StokGrubu_FID` | STOKKART.StokGrubu_FID |
| `Stokkart_Markasi_FID` | STOKKART.Markasi_FID (pazar yerine marka olarak gider) |
| `StokKart_OzelKod1_FID` … `OzelKod5_FID` | STOKKART.OzelKod1–5_FID |
| `CariKart_CariGrubu_FID` | CARIKART.CariGrubu_FID |
| `CariKart_OzelKod1_FID` … `OzelKod4_FID` | CARIKART.OzelKod*_FID |
| `CariKart_IL` | Cari il listesi |
| `Siparis_OzelKod_FID`, `Siparis_OzelKod2/3_FID` | SIPARIS özel kodları |
| `Fatura_OzelKod_FID`, `Fatura_OzelKod2_FID` | FATURA.OzelKod_FID (e-ticarette pazar yeri) |
| `Irsaliye_OzelKod_FID`, `StokFisi_Ozelkod_FID` | İrsaliye / stok fişi özel kodu |
| `BankaKart_OzelKod_FID`, `KasaKart_OzelKod_FID` | Banka / kasa kartı |
| `IndMasHiz_Grubu_FID` | INDMASHIZ.Grubu_FID |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__MARKA_Insert` | TURU marka ise `__AKTARIM`'a (Oncelik 1) 'ticimax' ve 'woo' insert işi |
| UPDATE | `__MARKA_Update` | Marka için ticimax/woo update işi |
| DELETE | `__MARKA_Delete` | Bekleyen marka işlerini siler |
| UPDATE | `TGR_Ozellist_InsteadOf_Update` (sadece V2) | UPDATE'i TURU/OZELKOD/ACIKLAMA/TIPI/Upt_Flg ile sınırlar |

## API için

- Bir `_FID` kolonunun değer listesini almak: `SELECT OzelList_ID, OZELKOD FROM OZELLIST WHERE TURU = 'StokKart_StokGrubu_FID'`.
- Yeni değer eklerken TURU **tam olarak** ilgili kolon adıyla yazılmalı.
