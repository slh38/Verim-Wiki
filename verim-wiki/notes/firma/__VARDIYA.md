---
ozet: Kasa/POS vardiyaları (gün sonu dönemleri) — açılış/kapanış zamanı ve vardiya no; satış faturaları FATURA.Rota ile vardiyaya bağlanır.
durum: taslak
kolonlar:
  Vardiya_ID:
    genel: Vardiya ID'si — FATURA.Rota'ya (metin olarak) yazılır.
  Kullanici_FID:
    genel: Kullanıcı bazlı vardiyada vardiyanın sahibi (VerimSQL.KULLANICI). __SECENEKLER.KullaniciBazliVardiya=1 ise dolu.
  Vardiya_Baslangic:
    genel: Açılış zamanı.
  Vardiya_Bitis:
    genel: Kapanış zamanı. NULL = açık vardiya.
  Vardiya_No:
    genel: "'GG.AA.YYYY-n' (o günün kaçıncı vardiyası)."
---

Açık vardiya: `Vardiya_Bitis IS NULL`. `__VardiyaAl()` en büyük açık vardiya ID'sini döner; `__FaturaIslemleri` / `__FaturaWebIslemleri` açık vardiyayı `FATURA.Rota`'ya yazar.

Vardiya raporu (Z raporu benzeri): `SELECT … FROM FATURA WHERE Rota = CONVERT(varchar, @vardiyaId)` + bağlı KASAISLEM/BANKAISLEM. Yazdırma şablonu örneği: `Z-Rapor.frx` (__YAZDIRMAAYARLARI).

E-ticaret (V21) hızlı satışta da kullanılıyor (635 vardiya). Köken: 🟧.
