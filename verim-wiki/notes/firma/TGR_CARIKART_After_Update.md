---
ozet: Cari güncellenince masraf carisi bakiye kuralını uygular, cari türü masraftan çıkınca bakiyeyi yeniden hesaplar ve web carisi durum değişimini kaydeder.
durum: taslak
tanim_hash: a5bb377da7
---

`Context_Info = 0x55555` ise çalışmaz. Tek satır varsayar.

1. `SECENEK.MASRAFCARILERI = 0` (masraf carilerinin bakiyesi tutulmasın) ve cari eski ya da yeni hali `CRK_Masraf` ise ve bakiyesi varsa → `BORC = NULL, ALACAK = NULL`.
2. Cari türü `CRK_Masraf`'tan başka bir türe geçtiyse → `SP$BakimCariKartToplamlariTEK` (bakiyeyi hareketlerden yeniden hesapla).
3. `WebCarisi` değiştiyse → `WEBAKTIFPASIF` tablosuna kayıt (B2B senkronu).
