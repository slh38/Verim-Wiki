---
ozet: Fatura/irsaliye satırlarını TVP (__GeraFaturaDT) ile toplu ekler veya günceller; stok kartı giren/çıkan toplamlarını ve alt stok toplamlarını yeniden hesaplar.
durum: taslak
tanim_hash: 38277f01eb
---

## Parametreler

`@FDT` (`__GeraFaturaDT`), `@KullaniciID`, `@FaturaID`, `@IrsaliyeID`.

## Akış

Satırları `@Satirlar` tablo değişkenine alır ve her satır için:

- `FaturaDT_ID ≤ 0` → FATURADT INSERT + TABLODEGKISI (ekleyen); aksi halde UPDATE + TABLODEGKISI (değiştiren).
- Konsinye satırları için ayrı bir dal var (aynı işlemler).
- **STOKKART.GIREN / CIKAN'ı doğrudan hesaplanmış değerlerle yazar** (trigger da çalıştığı için toplamlar sonradan bakım SP'leriyle doğrulanmalı).
- Alt stoklu üründe `SP$AltStokToplamlariniHesapla`.

## Sürümler

A: V21, V1, V2, V8 · B: Altın, V3. Fark: `tools/show_def.py __FaturaDTIslemleri --diff`.
