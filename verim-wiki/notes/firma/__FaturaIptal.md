---
ozet: Faturayı silmeden iptal eder — satır miktarlarını sıfırlar, cariyi ve e-fatura bilgilerini temizler, bağlı kasa/banka tahsilatını siler, stok toplamlarını yeniden hesaplar.
durum: taslak
tanim_hash: b5859debab
---

Parametreler: `@Fatura_ID`, `@EklenmeSaati`, `@Kullanici_ID`.

1. `FATURADT.GIRENMIKTAR = 0, CIKANMIKTAR = 0` (stok etkisi kalkar).
2. `FATURA`: `CariKart_FID = NULL`, `IPTAL = 1`, `KAPATMA = NULL`, `UUID`, `EFaturaAltDurumu`, `EFaturaDurumKodu`, `EFaturaDurumu` = NULL.
3. `KASAISLEM` ve `BANKAISLEM` (Fatura_FID) silinir.
4. `TABLODEGKISI`'ne `DOSYAADI = 'FATURASILINEN'` kaydı.
5. `SP$FisStokToplamlari(@Fatura_ID, 'F')`.

Geri alma: `__FaturaIptalKaldir`.

**Dikkat:** e-Fatura UUID'si silinir; GİB'e gönderilmiş bir faturanın iptali GİB tarafında ayrıca yapılmalıdır (bu SP sadece yerel kaydı iptal eder).
