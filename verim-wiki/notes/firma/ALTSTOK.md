---
ozet: Varyant (renk × beden) bazında stok hareketleri — fatura/irsaliye/stok fişi satırlarının varyant kırılımı; varyant mevcudu bu tablodan hesaplanır.
durum: taslak
kolonlar:
  AltStok_ID:
    genel: Birincil anahtar.
  StokKart_FID:
    genel: Ana stok → STOKKART (AltStokSablonu_FID dolu olan stoklar).
  AltStokSablonu_FID:
    genel: Varyant şablonu → ALTSTOKSABLONU.
  BOYUT1_FID:
    genel: 1. boyut (genelde renk ya da beden) → ALTSTOKBOYUT1.
  BOYUT2_FID:
    genel: 2. boyut → ALTSTOKBOYUT2.
  BoyutAdresi:
    genel: Boyut kombinasyonunun metin adresi (Boyut1Id+Boyut2Id).
  Fatura_FID:
    genel: Bağlı fatura → FATURA.
  FaturaDT_FID:
    genel: Bağlı fatura satırı → FATURADT. Negatif değer = henüz kaydedilmemiş satırın geçici ID'si (trigger gerçek ID'ye çevirir).
  Irsaliye_FID:
    genel: Bağlı irsaliye.
  StokFisi_FID:
    genel: Bağlı stok fişi → STOKFISI.
  StokFisiDT_FID:
    genel: Bağlı stok fişi satırı → STOKFISIDT.
  AltStokSiparis_FID:
    genel: Sipariş varyant satırı → ALTSTOKSIPARIS.
  KarsiAltStok_FID:
    genel: Depo transferinde karşı (giriş/çıkış) ALTSTOK kaydı.
  MIKTARI:
    genel: Miktar (satırın biriminde).
  BIRIMI:
    genel: Birim.
  REFCARP:
    genel: Ana birim çarpanı.
  GIRENMIKTAR:
    genel: Giren (ana birim) — GC_Tipi 1.
  CIKANMIKTAR:
    genel: Çıkan (ana birim) — GC_Tipi 2.
  GC_Tipi:
    genel: 1 giriş / 2 çıkış.
  Depolar_FID:
    genel: Depo.
  LOKASYON:
    genel: Lokasyon.
  Fatura_UUID:
    genel: Faturaya UUID ile bağlama (SP$FaturaAltStokBilgileriniYaz).
  FaturaDT_UUID:
    genel: Fatura satırı UUID'si.
  StokFisi_UUID:
    genel: Stok fişi UUID'si.
  StokFisiDT_UUID:
    genel: Stok fişi satırı UUID'si.
---

## Ne işe yarar

Varyantlı ürünlerde (e-ticaret giyim: renk/beden) her belge satırının hangi varyanttan olduğunu tutar. Sadece **V21 (e-ticaret)** yoğun kullanıyor (31.000 kayıt).

```mermaid
graph LR
  S[STOKKART<br/>AltStokSablonu_FID] --> T[ALTSTOKSABLONU]
  T --> B1[ALTSTOKBOYUT1<br/>renk]
  T --> B2[ALTSTOKBOYUT2<br/>beden]
  A[ALTSTOK] --> B1
  A --> B2
  A --> FDT[FATURADT / STOKFISIDT]
  BK[BARKOD<br/>BOYUT1/2_FID] --> B1
```

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_ALTSTOK_After_Insert` | Negatif (geçici) FaturaDT_FID / StokFisiDT_FID'yi gerçek ID'ye çevirip Fatura/İrsaliye/StokFisi bağlarını doldurur; depo transferinde karşı ALTSTOK kaydını oluşturur |
| UPDATE | `TGR_ALTSTOK_After_Update` | Miktar değiştiyse ALTSTOKSIPARIS/ALTSTOKDEPOTALEP karşılanan miktarını ve kendi GIREN/CIKAN'ını günceller |
| UPDATE | `TGR_ALTSTOK_InsteadOf_Update` | UPDATE'i sabit kolon listesiyle satır satır uygular |
| DELETE | `TGR_AltStok_InsteadOf_Delete` | Karşı kaydı (KarsiAltStok_FID) da siler |
| DELETE | `TGR_ALTSTOK_After_Delete` | Sipariş/depo talep karşılamalarını geri alır |

## Varyant mevcudu

`FN$AltStokToplamlariniGetir(@stok, @depo, @bekleyenSiparisDus)`, `__AltStokMevcutlariniGetir(@stok)` (depo × varyant), `FN$VaryantToplamlari`, `__AltStokMiktarHesapla`.
