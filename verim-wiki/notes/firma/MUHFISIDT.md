---
ozet: "Muhasebe (yevmiye) fişi satırı: hesap kodu, borç/alacak, kaynak belge (BelgeIslemKodu, Belge_FID, BelgeDT_FID). Insert/update/delete trigger'ları HESAPPLANI toplamlarını hesap kodunun her kırılımına yazar. Bütün veritabanlarında boş."
durum: taslak
kolonlar:
  MuhFisiDT_ID:
    genel: Birincil anahtar.
  MuhFisi_FID:
    genel: Fiş başlığı (MUHFISI).
  ISLEMKODU:
    genel: "Fiş türü (MH_AcilisFisi, MH_KapanisFisi, MH_MahsupFisi, MH_TahsilFisi, MH_TediyeFisi)."
  TARIH:
    genel: Satır tarihi; mizan ve e-defter fonksiyonları bu tarihle filtreler.
  HESAPKODU:
    genel: "Hesap kodu (noktalı kırılım). İlk 3 hanesi HESAPPLANI ana hesabıdır."
  HESAPADI:
    genel: Hesap adı.
  BORC:
    genel: Borç.
  ALACAK:
    genel: Alacak.
  BelgeIslemKodu:
    genel: "Kaynak belgenin işlem kodu (FT_%, CR_%, KS_%, BN_%, CK_%). e-Defter belge türü buradan çıkar: 'FT' → invoice, 'CR' → receipt, '%Senet%' → voucher, '%Cek%' → check."
  Belge_FID:
    genel: Kaynak belge ID'si (türü BelgeIslemKodu'na göre).
  BelgeDT_FID:
    genel: Kaynak belge satırı (fatura satırı için FATURADT).
  KimlikKodu:
    genel: "MUHHAREKET.KimlikKodu ile aynı biçim ('FT_<id>.<n>')."
kaynaklar:
  - TGR_MuhFisiDT_After_Insert/Update/Delete, TGR_MuhFisiDT_InsteadOf_Delete, FN$EDefterDokumu, FN$IkiTarihArasiMizan, View_GMSS_Aktar, View_Muhasebe_Faturadt_Aktar
  - "profil: tüm veritabanlarında 0 satır"
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_MuhFisiDT_After_Insert` 🟦 | HESAPPLANI'de kodun her kırılımına BORC/ALACAK ekler |
| UPDATE | `TGR_MuhFisiDT_After_Update` 🟦 | Eski koddan düşer, yeni koda ekler |
| DELETE | `TGR_MuhFisiDT_InsteadOf_Delete` + `_After_Delete` 🟦 | Satırları imleçle tek tek siler; her silmede toplamı düşer, MUHFISIDT_DEL arşivi |

Insert ve update trigger'ları tek satır varsayıyor. Silme imleçle satır satır yapıldığı için güvenli.
