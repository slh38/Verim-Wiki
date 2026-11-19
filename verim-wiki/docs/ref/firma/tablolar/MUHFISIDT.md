# MUHFISIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe (yevmiye) fişi satırı: hesap kodu, borç/alacak, kaynak belge (BelgeIslemKodu, Belge_FID, BelgeDT_FID). Insert/update/delete trigger'ları HESAPPLANI toplamlarını hesap kodunun her kırılımına yazar. Bütün veritabanlarında boş.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_MuhFisiDT_After_Insert` 🟦 | HESAPPLANI'de kodun her kırılımına BORC/ALACAK ekler |
| UPDATE | `TGR_MuhFisiDT_After_Update` 🟦 | Eski koddan düşer, yeni koda ekler |
| DELETE | `TGR_MuhFisiDT_InsteadOf_Delete` + `_After_Delete` 🟦 | Satırları imleçle tek tek siler; her silmede toplamı düşer, MUHFISIDT_DEL arşivi |

Insert ve update trigger'ları tek satır varsayıyor. Silme imleçle satır satır yapıldığı için güvenli.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhFisiDT_ID` 🔑 identity | int |  | Birincil anahtar. |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `MuhFisi_FID` | int | ✓ | Fiş başlığı (MUHFISI).<br>→ [MUHFISI](../tablolar/MUHFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ISLEMKODU` | varchar(20) | ✓ | Fiş türü (MH_AcilisFisi, MH_KapanisFisi, MH_MahsupFisi, MH_TahsilFisi, MH_TediyeFisi). |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ | Satır tarihi; mizan ve e-defter fonksiyonları bu tarihle filtreler. |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `HESAPKODU` | varchar(20) | ✓ | Hesap kodu (noktalı kırılım). İlk 3 hanesi HESAPPLANI ana hesabıdır. |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `HESAPADI` | varchar(100) | ✓ | Hesap adı. |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `BORC` | decimal(18,6) | ✓ | Borç. |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ALACAK` | decimal(18,6) | ✓ | Alacak. |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `HesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ISLEM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `BelgeIslemKodu` | varchar(20) | ✓ | Kaynak belgenin işlem kodu (FT_%, CR_%, KS_%, BN_%, CK_%). e-Defter belge türü buradan çıkar: 'FT' → invoice, 'CR' → receipt, '%Senet%' → voucher, '%Cek%' → check. |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Belge_FID` | int | ✓ | Kaynak belge ID'si (türü BelgeIslemKodu'na göre). |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `KimlikKodu` | varchar(50) | ✓ | MUHHAREKET.KimlikKodu ile aynı biçim ('FT_&lt;id&gt;.&lt;n&gt;'). |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BorcBakiye` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `AlacakBakiye` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `EvrakNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `EvrakSeriNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `BelgeDT_FID` | int | ✓ | Kaynak belge satırı (fatura satırı için FATURADT).<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `BelgeParaBirimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `BelgeIslemKuru` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `DovizBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `DovizAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `OZELKOD2` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `OZELKOD3` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `OZELKOD4` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `OZELKOD5` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `OZELKOD6` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `OZELKOD7` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `OZELKOD8` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `OZELKOD9` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `OZELKOD10` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `OZELKOD11` | varbinary(1) / varbinary(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `OZELKOD12` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `DovizBorcBakiye` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `DovizAlacakBakiye` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md).`HesapPlani_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `MuhFisi_FID` → [MUHFISI](../tablolar/MUHFISI.md) _(SQL kodundan)_
- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `Belge_FID` → ❓ _hedef bulunamadı_
- `BelgeDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [MUHHAREKET](../tablolar/MUHHAREKET.md).`MuhFisiDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHFISIDT"] -->|MuhFisi_FID| n1["MUHFISI"]
    n0["MUHFISIDT"] -->|HesapPlani_FID| n2["HESAPPLANI"]
    n0["MUHFISIDT"] -->|BelgeDT_FID| n3["FATURADT"]
    n4["MUHHAREKET"] -->|MuhFisiDT_FID| n0["MUHFISIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_MuhFisiDT_After_Delete](../triggerlar/TGR_MuhFisiDT_After_Delete.md) | DELETE |  |
| [TGR_MuhFisiDT_After_Insert](../triggerlar/TGR_MuhFisiDT_After_Insert.md) | INSERT |  |
| [TGR_MuhFisiDT_After_Update](../triggerlar/TGR_MuhFisiDT_After_Update.md) | UPDATE |  |
| [TGR_MuhFisiDT_InsteadOf_Delete](../triggerlar/TGR_MuhFisiDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_MuhFisiDT_InsteadOf_Delete](../triggerlar/TGR_MuhFisiDT_InsteadOf_Delete.md), [TGR_MuhFisi_InsteadOf_Delete](../triggerlar/TGR_MuhFisi_InsteadOf_Delete.md)

**Okuyanlar (9):** [FN$DonemselBilanco](../fonksiyonlar/FN$DonemselBilanco.md), [FN$EDefterDokumu](../fonksiyonlar/FN$EDefterDokumu.md), [FN$HesapOzeti](../fonksiyonlar/FN$HesapOzeti.md), [FN$HizliEDefterDokumu](../fonksiyonlar/FN$HizliEDefterDokumu.md), [FN$IkıTarihArasiBilanco](../fonksiyonlar/FN$IkıTarihArasiBilanco.md), [FN$IkiTarihArasiMizan](../fonksiyonlar/FN$IkiTarihArasiMizan.md), [SP$BakimHesapPlaniToplamlari](../prosedurler/SP$BakimHesapPlaniToplamlari.md), [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md), [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUHFISIDT | CLUSTERED | ✓ | ✓ | MuhFisiDT_ID |  |
| PK__MHFISDTY__8A62CFB346B27FE2 | CLUSTERED | ✓ | ✓ | MuhFisiDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:13 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:39 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:05 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:54 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:21 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:30 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:39 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:54 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:30 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHFISIDT.md`</small>
