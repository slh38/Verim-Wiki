---
ozet: "Banka hareketleri — POS tahsilatı, gelen/gönderilen havale, kasadan yatan/kasaya aktarılan, bankalar arası virman, açılış. BORC = bankaya giriş, ALACAK = çıkış. Insert trigger'ı banka kartını, cariyi (ters yönde) ve virmanda karşı banka kaydını yazar."
durum: taslak
kolonlar:
  BankaIslem_ID:
    genel: Birincil anahtar.
  BankaKart_FID:
    genel: "Banka hesabı → BANKAKART (restoranda ödeme tipi: kredi kartı, yemek kartı)."
  IslemKodu:
    genel: "İşlem türü. Veride: BN_PosKartTahsil, BN_GelenHavale, BN_KasadanYatan, BN_KasayaAktarilan, BN_AcilisKarti, BN_PosKartOdeme; BN_VirmanAlacak/Borc, BN_GonderilenHavale, BN_BankaIslemi (cari olmadan yatırılan/çekilen)."
  ISLEMTIPI:
    genel: "Tür metni ('Pos Kart Tahsil', 'Gelen Havale'…); 'Pos Kart Odeme'/'Ödeme' karışık."
  BORC:
    genel: Bankaya giriş — cari tarafında ALACAK.
  ALACAK:
    genel: Bankadan çıkış — cari tarafında BORC.
  TLALACAK:
    genel: "Çıkışın TL karşılığı. BN_CekOdemeBanka (kendi çekimizin ödenmesi) satırlarında 0: çek bordrosu trigger'ı yanlış kolonu yazıyor; tutar ALACAK'ta."
  MASRAF:
    genel: "İşlem masrafı — BANKAKART.ALACAK'a eklenir (veride 0)."
  POSORANI:
    genel: POS komisyon oranı.
  TaksitliToplam:
    genel: "Taksitli toplam (POS tahsil/ödemede taksitsizken program tutarın aynısını yazar; ERP izi, yazma-banka.md)."
  VADESI:
    genel: Vade (V1 %2.5).
  CariKart_FID:
    genel: Cari.
  CARIHESAPNO:
    genel: Cari kodu (kopya).
  CARIHESAPADI:
    genel: Cari adı (maskeli).
  BANKAHESAPNO:
    genel: Banka hesap no (kopya, maskeli).
  BANKAHESAPADI:
    genel: Banka hesap adı (kopya).
  Fatura_FID:
    genel: Bağlı fatura.
    sektor:
      restoran: "%100 — her kartlı/yemek kartlı adisyon ödemesi faturaya bağlı (🟧 __BankaIslemAl)."
      eticaret: "%85 — POS tahsilatları."
  KasaKart_FID:
    genel: Kasa↔banka işleminde kasa.
  KasaIslem_FID:
    genel: Karşılık kasa kaydı (KASAISLEM trigger'ının açtığı).
  KarsiBankaIslem_FID:
    genel: Virmanda karşılık banka kaydı.
  KarsiBankaKart_FID:
    genel: Virmanda karşı banka.
  SERINO:
    genel: "Belge seri no (faturadan alınanda fatura no). Virman karşılık kaydında NULL — seri no üretimi kodda yorum satırı."
  BELGENO:
    genel: Belge no.
  ACIKLAMA:
    genel: "Açıklama ('<fatura no> nolu fatura…')."
  Rota:
    genel: "Faturanın Rota kopyası (restoranda vardiya)."
  PARABIRIMI:
    genel: İşlem dövizi (V8'de €, £, $ da var).
  DONEMNO:
    genel: Dönem.
  Plasiyer_FID:
    genel: Plasiyer / kasiyer.
  Sube_FID:
    genel: Şube.
kaynaklar:
  - TGR_BANKAISLEM_After_Insert/Update/Delete, TGR_KASAISLEM_After_Insert
  - __BankaIslemAl, __BankaIslemInsert
  - "V21 sorgusu: BANKAKART BORC/ALACAK = hareket toplamları (tutarlı)"
---

## Yan etkiler (`TGR_BANKAISLEM_After_Insert`)

| Koşul | Etki |
|---|---|
| `BN_VirmanBorc/Alacak`, karşı kayıt yok | Karşı bankaya ters kayıt (dövizler farklıysa döviz tutarlarıyla), `KarsiBankaIslem_FID` ile bağlar |
| ALACAK > 0 | `BANKAKART.ALACAK += ALACAK + MASRAF` |
| BORC > 0 | `BANKAKART.BORC += BORC`, `ALACAK += MASRAF` |
| BANKAKART borç/alacak negatife düşerse | Karşı tarafa aktarıp sıfırlar |
| `KrediCariKart_FID` | KREDIALACAK/KREDIBORC + taksit satırı + `SP$BakimTaksitToplamlariWithID` |
| `CariKart_FID` (taksitsiz) | CARIKART: `ALACAK += DOVIZBORC`, `BORC += DOVIZALACAK` |
| `IndMasHiz_FID` | INDMASHIZ |

## Veri (V21)

`BN_PosKartTahsil` 14.165 (35,2 milyon), `BN_KasadanYatan` 650, `BN_KasayaAktarilan` 47, `BN_GelenHavale` 32, `BN_AcilisKarti` 24. BANKAKART toplamları hareketlerle birebir tutuyor.

## Bilinen sorunlar

1. Virman karşılık kaydında `SERINO` NULL kalır (seri no kodu yorum satırına alınmış).
2. Tek satır varsayan trigger'lar.

## Yazma (ERP izi, 2026-12-19)

Programın yazdığı kolonlar, virman ve silme sırası: [Banka yazma reçeteleri](../../../api/yazma-banka.md). Banka ekranından silmede `SILINEN.IslemKodu` yanlış yazılıyor; silinen işlemin gerçek kodu `BANKAISLEM_DEL`'dedir.
