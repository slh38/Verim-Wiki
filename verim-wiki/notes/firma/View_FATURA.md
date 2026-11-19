---
ozet: Fatura listesi ekranının view'ı — FATURA başlığını özel kod, plasiyer kısa adı ve işlem kodu açıklamasıyla birleştirir; iptal/aktarım/kapatma alanlarını gösterim için biçimler.
durum: taslak
tanim_hash: e39c8cbdb6
---

## Birleştirmeler

- `OZELLIST` (FATURA.OzelKod_FID) → `OZELKOD`
- `PLASIYER` (Plasiyer_FID) → `SATICI` = PLASIYER.KISAADI
- **`VerimSQL.dbo.ISLEMKODU`** (ReferansAdi = FATURA.ISLEMKODU) → `ISLEMTIPI` = ISLEMKODU.Aciklama

## Hesaplanan alanlar

- `Iptal`, `Aktarim`: 1 ise `'+'`, değilse `''`
- `KAPATMA`: NULL ise `'-'`
- `ONAY`, `Muhasebe`: NULL ise `''`

## Sürümler

A: V21, V1, V2, V3, V8 · B: Altın (ek olarak `SevkEdilebilir` kolonu).

## Dikkat

View, sistem veritabanına **`VerimSQL` adıyla** sabit referans verir; firma DB'si ile VerimSQL aynı sunucuda olmalı ve sistem DB'si tam olarak `VerimSQL` adını taşımalıdır.
