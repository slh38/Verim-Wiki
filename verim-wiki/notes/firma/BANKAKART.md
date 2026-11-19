---
ozet: "Banka hesabı / POS kartı — hesap no, IBAN, döviz, POS bilgisi, borç/alacak (BANKAISLEM trigger'ı) ve bakiye. Restoranda banka hesabı değil ödeme tipi olarak kullanılıyor (kredi kartı, yemek kartı)."
durum: taslak
kolonlar:
  BankaKart_ID:
    genel: Birincil anahtar.
  BANKA:
    genel: Banka / hesap tanımı.
    sektor:
      restoran: "**Ödeme tipi**: 'KREDİ KARTI', 'YEMEK KARTI', 'SEYYAR POS' — adisyon ödemesi bu kartlara BANKAISLEM olarak yazılır."
      eticaret: "POS cihazları ('PAVO MERKEZ', 'PAVO YAKUT') ve banka hesapları ('İŞ BANKASI TL')."
  HESAPNO:
    genel: Hesap no (maskeli).
  HESAPADI:
    genel: Hesap adı.
  IBANNO:
    genel: IBAN (maskeli).
  SUBESI:
    genel: Şube ('SANAL POS', semt adı).
  PARABIRIMI:
    genel: Hesap dövizi (V1, V8'de döviz hesapları).
  IslemKodu:
    genel: "Hesap türü: BN_VadesizMevduat, BN_PosHesabi, BN_SanalPosHesabi, BN_KrediKartiHesabi."
  POSVAR:
    genel: POS hesabı.
  POSAKTARIM:
    genel: POS tahsilatları bu hesaba aktarılır.
  POSORANI:
    genel: POS komisyon oranı.
  CALISMASEKLI:
    genel: "POS çalışma şekli: 'Taksit' / 'Blokeli' (blokeli = tahsilat X gün sonra hesaba geçer)."
  HesabaGecmeGunu:
    genel: Blokeli POS'ta hesaba geçme günü (V1).
  KrediLimiti:
    genel: Kredi kartı / KMH limiti (V1).
  KesimGunu:
    genel: Kredi kartı hesap kesim günü (V1).
  OdemeGunu:
    genel: Kredi kartı son ödeme günü (V1).
  BORC:
    genel: Toplam giriş (BANKAISLEM.BORC, trigger).
  ALACAK:
    genel: Toplam çıkış + masraf (trigger).
  BAKIYE:
    genel: "HESAPLANAN: BORC − ALACAK."
  KullanilabilirBakiye:
    genel: "HESAPLANAN: bakiye + kredi limiti."
  OzelKod_FID:
    genel: Özel kod.
  DurumKodu:
    genel: Aktif / Pasif.
kaynaklar:
  - TGR_BANKAISLEM_After_Insert, POSPLAN, View_BANKAKART
  - "V21 sorgusu: BORC/ALACAK hareket toplamlarıyla birebir"
---

## Not

POS taksit/blokaj planı `POSPLAN` (V1: taksit no → gün) ve `POSTAHSILDT` (taksit başına hesaba geçme tarihi) ile tutulur. Bkz. [Finans](../../../akislar/finans.md).
