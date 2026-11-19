---
ozet: Tüm carilerin hesap hareketlerini (fatura, kasa, banka, dekont, çek/senet bordrosu, POS tahsilat, taksit) tek listede birleştiren cari ekstre view'ı.
durum: taslak
tanim_hash: cac8d71b49
---

## Kaynaklar (UNION)

| TabloAdi | Kaynak | Not |
|---|---|---|
| FATURA | FATURA (NETBORC/NETALACAK) | İşlem tipi VerimSQL.ISLEMKODU'ndan |
| KASAISLEM | Kasa tahsilat/ödemeleri | |
| BANKAISLEM | Banka hareketleri (havale, POS…) | |
| DEKONTISL | Dekont (mahsup) satırları | |
| CEKBORDRO | Çek/senet bordroları | |
| POSTAHSIL | POS tahsilatları | |
| TAKSITPLANI | Taksit planları | |

Ortak kolonlar: `Belge_ID`, `Kart_ID`, `TabloAdi`, `IDAlanAdi`, `ISLEMTIPI`, `TARIH`, `SAAT`, `SERINO`, `CariKart_FID`, `BELGENO`, `ACIKLAMA`, `BORC`, `ALACAK`, `DOVIZBORC`, `DOVIZALACAK`, `TLBORC`, `TLALACAK`, `PARABIRIMI`, `ISLEMKODU`, `OzelKod_FID`, plasiyer, şube.

## Kullanım

```sql
SELECT * FROM CARIEXTR WHERE CariKart_FID = @cari ORDER BY TARIH, SAAT;
```

Tek cari için parametreli sürüm: `FN$CariHesapExtresi(@cariid)` (GeraPOSWeb `CariHesapExtresiController` bunu kullanıyor). Web için: `View_CariEkstre_Web`. Özet: `FN$CariHesapExtreOzeti`, aylık: `FN$CariHesapOzeti(@id, @yil)`. Vade/valör analizi: `FN$CariValor*`.

**Bu 7 kaynak**, CARIKART bakiyesini trigger'la güncelleyen tabloların aynısıdır; ekstre toplamı ile `CARIKART.BAKIYE*` eşit olmalıdır (değilse `SP$BakimCariKartToplamlari`).
