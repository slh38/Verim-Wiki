---
ozet: Fatura silinirken satırlarını siler ya da (irsaliyeden gelmişse) irsaliyeye geri döndürür, bağlı ihracat/puan/sevkiyat kayıtlarını temizler, sonra faturayı siler.
durum: taslak
tanim_hash: d1cf5c76f5
---

## Ne yapar (tek fatura varsayımıyla)

1. Faturanın satırlarındaki `ISLEMKODU`'na göre geri dönüş kodunu belirler: FT_Alis/FT_AlisIK → `IR_Alis`; FT_Satis/FT_SatisIK/FT_Ihracat → `IR_Satis`; FT_AlisIade → `IR_AlisIade`; FT_SatisIade → `IR_SatisIade`.
2. `IS_IRSALIYEDEN ≠ 1` olan satırları **siler**.
3. `IS_IRSALIYEDEN = 1` olan satırları faturadan ayırır: `Fatura_FID = NULL`, `ISLEMKODU = <IR kodu>` (satır tekrar irsaliye satırı olur).
4. Takım ürünler için STOKFISI / STOKFISIDT'deki `Fatura_FID` bağını kaldırır.
5. `SPSEVKIYAT.Fatura_FID = NULL`; `PUANHAREKET`, `IHRACATEVRAK`, `IHRACATSTOK` kayıtlarını siler.
6. Faturayı siler (bu sırada `TGR_Fatura_After_Delete` ve `__J_FATURA_DELETE` çalışır).

## Dikkat

- `DELETE FROM FATURA WHERE …` birden fazla faturayı kapsarsa sadece birinin satırları işlenir (deleted'tan tek ID okunur).
- FT_Mustahsil için geri dönüş kodu tanımlı değil.
