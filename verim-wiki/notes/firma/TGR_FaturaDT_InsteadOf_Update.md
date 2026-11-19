---
ozet: FATURADT'ye yapılan her UPDATE'i satır satır, sabit bir kolon listesiyle yeniden uygular — listede olmayan kolonlardaki değişiklikler sessizce kaybolur.
durum: taslak
tanim_hash: 6319554aa2
---

## Ne yapar

`INSTEAD OF UPDATE`: Asıl UPDATE yerine çalışır. `inserted` üzerinde cursor açar ve her satır için `UPDATE FATURADT SET <sabit liste> FROM inserted` yapar. SEVIYE değerini `1` değilse NULL'a çevirir.

Sadece **Altıntabak, V1, V2 (sürüm A)** ve **V8 (sürüm B)** kurulumlarında var; V21 ve V3'te yok — muhtemelen daha yeni bir Verim sürümüyle gelmiş.

## Güncellenemeyen kolonlar

| Sürüm | Kaynaklar | SET listesinde olmayan kolonlar |
|---|---|---|
| A | Altın, V1, V2 | IRSALIYENO, IND5, TEVKIFAT, BekleyenMiktar, DeleteDateTime, TevkifatYuzde, KimlikTmp, TevkifatEderiTL, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndirim, MFIndOrani |
| B | V8 | IRSALIYENO, BekleyenMiktar, DeleteDateTime, SiparisDT_FID2, TevkifatYuzde, KimlikTmp, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndOrani, MFIndirim |

## API için sonuç

- Bu kolonlar **INSERT sırasında** doğru verilmelidir; sonradan UPDATE ile değiştirilemez.
- UPDATE sonrası değerin gerçekten değiştiğini doğrulamak gerekir (hata dönmez).
- Kurulumda bu trigger'ın olup olmadığı ve hangi sürümünün olduğu API açılışında kontrol edilmelidir (`OBJECT_ID('TGR_FaturaDT_InsteadOf_Update')`).
