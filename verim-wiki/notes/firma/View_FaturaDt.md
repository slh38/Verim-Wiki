---
ozet: FATURADT'nin bütün kolonlarını, işlem kodunun açıklamasıyla (VerimSQL.ISLEMKODU) birlikte döndüren satır listesi view'ı.
durum: taslak
tanim_hash: 1aa9236244
---

`FATURADT LEFT JOIN VerimSQL.dbo.ISLEMKODU ON ReferansAdi = FATURADT.ISLEMKODU`. `ISLEMTIPI` kolonu ISLEMKODU.Aciklama'dan gelir; FATURADT'deki kendi ISLEMTIPI kolonunun yerine geçer. Ek hesaplama yok.
