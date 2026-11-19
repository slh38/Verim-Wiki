# Cari hesap, bakiye ve ekstre

> Durum: ✏️ taslak

## Veri modeli

```mermaid
graph TD
  C[CARIKART] --> A[ADRES<br/>sevk / fatura adresleri]
  C --> CB[CARIBANKA]
  C --> CU[CARIUYARI]
  C --> T[TEMINAT]
  C --> P[PLASIYER]
  C --> O[OZELLIST<br/>cari grubu, özel kodlar]
  C --> FG[FIYATGRUBU<br/>varsayılan fiyat listesi]
  C --> F[FIYAT<br/>cariye özel fiyatlar]
```

## Cari türleri (CARIKART.IslemKodu)

`CRK_Perakende`, `CRK_Alici`, `CRK_Satici`, `CRK_AliciSatici`, `CRK_Personel`, `CRK_Masraf`, `CRK_Ortak`, `CRK_Ozel` (VerimSQL.ISLEMKODU).

## Bakiye

```mermaid
graph LR
  FA[FATURA] & KS[KASAISLEM] & BN[BANKAISLEM] & DK[DEKONTISL] & CK[CEKBORDRO] & PT[POSTAHSIL] & TP[TAKSITPLANI] -- INSERT/UPDATE/DELETE trigger --> C[CARIKART<br/>BORC, ALACAK, TLBORC, TLALACAK]
  C -- hesaplanan --> B[BAKIYEBORC / BAKIYEALACAK]
```

- Bakiye alanları **7 hareket tablosunun trigger'larıyla** artımlı tutulur.
- Ekstre aynı 7 kaynaktan: `CARIEXTR` (tüm cariler), `FN$CariHesapExtresi(@cari)` (tek cari).
- Uyuşmazlıkta: `SP$BakimCariKartToplamlari` (hepsi) / `SP$BakimCariKartToplamlariTEK` (tek cari). GeraPOSWeb cari okurken her seferinde TEK sürümü çağırıyor.
- Masraf carileri (`CRK_Masraf`) için `SECENEK.MASRAFCARILERI = 0` ise bakiye tutulmaz.

## Risk

`View_CariRiskToplamlari`: teminatlar (`TEMINAT`, vadesi gelmemiş), tahsil edilecek/ödenecek çek ve senetler (`CEKKART`), faturalanmamış irsaliyeler (`IRSALIYE`). `__CARIKART` view'ı risk toplamını risk limitiyle (`CARIKART.RISKLIMITI`) yan yana verir.

## Vade analizi

`FN$CariValor(@cari)` — geciken bakiye, geciken gün, ortalama gecikme. Varyantları: `…Alacak`, `…Ozel`, `…Tarih(@cari, @vadeTarihi)`.

## Sektörlere göre farklar

| Konu | E-ticaret | Restoran | Sipariş/Toptan | Mezbaha |
|---|---|---|---|---|
| Cari sayısı | 165 bin (her pazar yeri müşterisi bir cari) | tek perakende cari + birkaç kurumsal | binlerce bayi/müşteri | üretici/çiftçiler |
| HESAPKODU | 'PR…' (müşteri), kanal carileri ('TRENDYOL00001') | '00001' | bölge kodlu | 'AS…' |
| Adres | 592 bin (sipariş başına sevk + fatura adresi) | paket servis telefonu | az | az |
| Özel kodlar | OZELKOD='GERAPOS' | OZELKOD='GERAPOS' | OZELKOD = sevk bölgesi, OZELKOD2 = rota | – |
| Fiyat | fiyat grubu | fiyat grubu | **cariye özel fiyat** (V8) | – |
| Mobil | – | – | MobilCari (plasiyer uygulaması) | MobilCari |

## API için kurallar

1. Bakiye alanlarını yazmayın.
2. Silme: `__CariSil`; kod/ad değişikliği: `SP$CariKoduVeyaAdiDegistir`.
3. Ekstre: `FN$CariHesapExtresi` (tek cari) — tüm cariler için `CARIEXTR` ağır bir view'dır, mutlaka `CariKart_FID` ile filtreleyin.
4. Kişisel veri (TCNo, telefon, adres, doğum tarihi) — alan bazlı yetki ve maskeleme.
5. `WebPass` kolonunu hiçbir uçta döndürmeyin.

## Açık sorular

- [ ] 🔍 `CARIKART.CiltNo` (e-ticarette %82 dolu, değer '4') — bilinmiyor; veri karşılaştırmasıyla çıkarılacak.
- [ ] Sipariş firmasında `OZELKOD` / `OZELKOD2` sevk bölgesi / rota mı?
