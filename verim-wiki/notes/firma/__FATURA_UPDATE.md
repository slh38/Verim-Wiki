---
ozet: ACIKLAMA3'ü siparişe kopyalamak için yazılmış ama koşul hatası yüzünden HİÇ ÇALIŞMAYAN güncelleme trigger'ı.
durum: taslak
tanim_hash: b9ff4c7dbe
---

Koşulu `@ACIKLAMA3 != '' AND @ACIKLAMA3 IS NULL` — bir değer aynı anda hem boş olmayan hem NULL olamaz, bu yüzden gövde **asla çalışmaz**. Ölü kod; davranışa etkisi yok.
