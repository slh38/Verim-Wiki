# Stok reçetesi denetimi, tur 1: Claude alt ajanı (bağımsız)

2026-12-12. Malzeme: `docs/api/yazma-stok.md` bölüm 1–8 + stok tablolarının trigger/SP tanımları (Codex'e verilenle aynı), ek olarak `FN$StokSonHareket`, `SP$DegisenStokFisiStokToplamlari`, `SP$CheckSeriNo`, `SP$SeriNoArttir`, `TRG_BARKOD_After_Insert_Update`, `TGR_TAKIMURUN_After_Delete`. Codex'in bulguları gösterilmedi. Yönetici doğrulaması ve birleşik sonuç: `docs/api/yazma-stok.md` → "Denetim bulguları (tur 1)".

| # | Bulgu | Güven |
|---|---|---|
| 1 | `TGR_STOKFISIDT_After_Update`: `UPDATE ALTSTOK … WHERE StokFisi_FID = @updatedStokFisiDT_ID` yanlış kolon (silmede `StokFisiDT_FID`). | kesin |
| 2 | Tek satır varsayımı: `TGR_StokFisi_InsteadOf_Delete`, `TGR_StokFisi_After_Delete`, `__STOKFISI_DELETE`, `TGR_DEPOSAY_After_Delete`, `TGR_STOKFISIDT_After_Update`, `__STOKFISIDT_UPDATE`, `StokFisiDTAfterUpdate`. İmleçli INSTEAD OF DELETE'ler güvenli. | kesin |
| 3 | Satırda `ISLEMKODU` NULL ise `IF (@insertedIslemKodu <> 'ST_DepoTransferi')` UNKNOWN → kart güncellenmez. `FaturaDT_FID` negatif verilmemeli. | kesin |
| 4 | Satır silinince `ALISFIYATI` NULL'a düşebilir (`FN$StokSonHareket` `ST_SairGiris`'i almıyor, sıfırı elemiyor; CASE'de ELSE yok). | kesin (kod) |
| 5 | `DEGISENSATIR` + `SP$DegisenStokFisiStokToplamlari`: farklı toplam formülü, WHERE'siz `DELETE DEGISENSATIR`. Programın çağırıp çağırmadığı bilinmiyor. | kesin (kod), çağrı şüphe |
| 6 | Fiş silme zinciri reçetede yok; düzenlemenin UPDATE mi sil+ekle mi olduğu bilinmiyor. | kesin (zincir) |
| 7 | Sayım ↔ fiş bağı korunmuyor (sayım silinince fiş kalır; fiş silinince `DEPOSAY.StokFisi_FID` boşa işaret eder, yeniden aktarılamaz). | kesin |
| 8 | Seri no yarışı; numara `MAX(PK)` satırından; kilit ve tekillik kısıtı yok. Öneri `sp_getapplock`. | kesin (kod) |
| 9 | `@islemKodu` atanmıyor → `INDMASHIZ` güncellenmez; silmede geri alma yok. | kesin |
| 10 | Her hareket `__STOKKART_Update` üzerinden `__AKTARIM`'a satır düşürebilir; `__J_STOK_UPDATE` `__URETIMRCT` ve takım `Aktarim`'ı. | kesin (kod) |
| 11 | `CONTEXT_INFO 0x55555` hata durumunda oturumda kalabilir; API her transaction başında `SET CONTEXT_INFO 0x`. | muhtemel |
| 12 | Depo transferi karşı satırı trigger yazıyor; `GC_Tipi` ters çevrilmiyor. | kesin (kod) |
| 13 | 🟧 `__STOKFISIDT_DELETE` ISNULL eksik; `__STOKFISIDT_UPDATE`'te sair giriş dalı yok; eklemede `StokSevkMiktari` ISNULL'suz. | kesin |
| 14 | Kart silme: `__STOKKART_Delete` pazar yeri tabloları; `BIRIMCARPAN`, `STOKRESIM`, `STOKKARTETIKETDEGER` silinmiyor; `TGR_TAKIMURUN_After_Delete` bileşen `AutoCreated` fiyatlarını siliyor. Hareket denetimine `ALTSTOK`, `SERIHRKT`, `LOTHAREKET` eklenmeli. | kesin (kod) |
| 15 | Birim çarpanlı satır ve negatif sayım farkı izlenmedi; trigger'lar `REFCARP` kullanmıyor. | muhtemel |
| 16 | `AlisMiktari` her zaman `GIREN`'e eşitleniyor; `ALISFIYATI`'na döviz birim maliyeti; `SonHareketTarihi` eklemede yazılmıyor. | kesin |
| 17 | Hesaplanan kolonlar (`MEVCUT`, `ORTMALIYET`, `NetMiktar`) ve `SatirVerNo` yazılmaz; kolon listeleri elle; `SatirVerNo` iyimser kilit için. | kesin |

**İzlenmesi gereken:** fiş düzenleme (miktar, stok, tarih), fiş silme, aktarılmış sayımın fişini silme, sayım silme, depo transferi, çarpanlı birim, mevcuttan az sayılan sayım, lot/seri takipli kart, kart güncelleme (`DurumKodu` Pasif), pazar yeri eşlemeli kartta fiş, düzenleme/silme sonrası bakım SP'si çağrısı.
