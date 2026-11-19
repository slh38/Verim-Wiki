# EDITTEMP

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> Belge kilidi: hangi kullanıcı hangi tabloda hangi belgeyi düzenliyor (TabloAdi, Belge_FID, Kullanici_FID). Yazan nesne veritabanında yok; muhtemelen masaüstü belge ekranı açılınca yazıp kapanınca siliyor, kalan satırlar düzgün kapanmamış oturumlardan (V21 6.632, Brango 6.231).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EditTemp_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `TabloAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Belge_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Kullanici_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Belge_FID` → ❓ _hedef bulunamadı_
- `Kullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EDITTEMP | CLUSTERED | ✓ | ✓ | EditTemp_ID |  |
| PK_EditTemp_1 | CLUSTERED | ✓ | ✓ | EditTemp_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 6.791 | 2026-01-01 08:59:21 |
| Rest·Altın | restoran | 37 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 4.022 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 933 | 2026-01-02 11:34:57 |
| Topt·V8 | toptan | 3.680 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 2.796 | 2026-01-05 23:58:58 |
| eTic·DBMob | eticaret | 2.784 | 2026-01-01 10:52:24 |
| Ürt·Elitra | uretim | 4.319 | 2026-01-05 08:07:39 |
| Ürt·Zelmira | uretim | 1.791 | 2026-01-05 11:05:31 |
| Ürt·Brango | uretim | 6.231 | 2026-01-05 10:44:51 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EDITTEMP.md`</small>
