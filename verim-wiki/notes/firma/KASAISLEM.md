---
ozet: "Kasa hareketleri — tahsilat, ödeme, bankaya yatan/bankadan çekilen, kasalar arası virman, döviz alış/satış, açılış (devir). BORC = kasaya giriş, ALACAK = kasadan çıkış. Insert trigger'ı kasa kartını, cariyi (ters yönde) ve gerekiyorsa karşı kasa/banka kaydını yazar."
durum: taslak
kolonlar:
  KasaIslem_ID:
    genel: Birincil anahtar.
  KasaKart_FID:
    genel: Kasa → KASAKART.
  IslemKodu:
    genel: "İşlem türü — API'de bunu kullanın. Veride: KS_Tahsil, KS_Odeme, KS_BankayaYatan, KS_BankadanCekilen, KS_AcilisKarti (devir/açılış). Kodda ayrıca: KS_VirmanBorc/Alacak (kasalar arası), KS_DovizAlis/Satis (+ karşılık kayıtları KS_DovizAlisE / KS_DovizSatisA), KS_TaksitTahsilat/KS_TaksitOdeme."
  ISLEMTIPI:
    genel: "Tür metni — tutarsız: çekirdek 'Ödeme', 🟧 GeraPOS 'Odeme' yazıyor (V21 ve V8'de ikisi birden). Filtrelemede kullanmayın."
  BORC:
    genel: "Kasaya giriş (tahsilat, bankadan çekilen). Cari tarafında ALACAK'a yazılır."
  ALACAK:
    genel: "Kasadan çıkış (ödeme, bankaya yatan). Cari tarafında BORC'a yazılır."
  TLBORC:
    genel: TL karşılığı giriş.
  TLALACAK:
    genel: TL karşılığı çıkış.
  DOVIZBORC:
    genel: "Cari dövizi cinsinden giriş — CARIKART.ALACAK bu değerle artar."
  DOVIZALACAK:
    genel: Cari dövizi cinsinden çıkış — CARIKART.BORC bu değerle artar.
  PARABIRIMI:
    genel: "İşlem dövizi. Kasanın dövizinden farklıysa KASAKART.GIREN/CIKAN **güncellenmez** (trigger yalnız eşit dövizde yazar)."
  CariKart_FID:
    genel: "Cari. Doluysa ve TaksitPlani_FID boşsa CARIKART borç/alacak trigger'la güncellenir."
  HESAPKODU:
    genel: "Karşı hesabın kodu (cari kodu, banka hesap no ya da karşı kasa kodu)."
  HESAPADI:
    genel: Karşı hesabın adı (kişisel veri; maskeli).
  Fatura_FID:
    genel: "Bağlı fatura — faturadan alınan tahsilat."
    sektor:
      restoran: "%100 dolu: her adisyon tahsilatı faturaya bağlı (🟧 __KasaIslemAl)."
      eticaret: "%53 — hızlı satış tahsilatları."
  BankaKart_FID:
    genel: Bankaya yatan / bankadan çekilen işlemde banka.
  BankaIslem_FID:
    genel: "Karşılık banka kaydı (trigger'ın açtığı BANKAISLEM)."
  KarsiKasaIslem_FID:
    genel: Virman ve döviz alış/satışta karşılık kasa kaydı.
  KarsiKasaKart_FID:
    genel: Virmanda karşı kasa.
  TaksitPlani_FID:
    genel: Taksit planı (doluysa cari bakiye bu trigger'la değil taksit yoluyla işlenir).
  TaksitPlaniDT_FID:
    genel: Taksit satırı (KS_TaksitTahsilat/Odeme'de KALAN güncellenir).
  KrediCariKart_FID:
    genel: Taksit/kredi carisi (KREDIALACAK/KREDIBORC).
  IndMasHiz_FID:
    genel: Masraf/hizmet kartı → INDMASHIZ borç/alacak.
  SERINO:
    genel: "Belge seri no. Faturadan alınan tahsilatta faturanın numarası ('TS…', 'FTS000000/…')."
  BELGENO:
    genel: Belge no.
    sektor:
      restoran: Faturanın BELGENO'su (mutfak sıra no).
  ACIKLAMA:
    genel: "Açıklama; faturadan alınan tahsilatta '<fatura no> nolu fatura…'."
  Rota:
    genel: "Faturanın Rota değerinin kopyası (🟧 __KasaIslemAl)."
    sektor:
      restoran: "Vardiya numarası (FATURA.Rota ile aynı)."
      eticaret: "Sayısal değer ('294'); FATURA.Rota'dan kopya."
  Plasiyer_FID:
    genel: Plasiyer / kasiyer.
  Sube_FID:
    genel: Şube.
  MASRAFCARIADI:
    genel: "🟧 GeraPOS'ta ödeme tipi/ek bilgi (V21 %5)."
  KasaFisi_FID:
    genel: "Toplu kasa fişi → KASAFISI (yalnız V1)."
  DONEMNO:
    genel: "Dönem ('2026_10')."
  TARIH:
    genel: İşlem tarihi.
  SAAT:
    genel: İşlem saati.
  Upt_Flg:
    genel: Güncelleme bayrağı (1).
sorular:
  - "V21 kasa 2'de 1 Ocak'ta 37,3 milyon TL'lik KS_AcilisKarti ALACAK (çıkış) olarak girilmiş; kasa bakiyesi bu yüzden −42,7 milyon. Ters işaretli açılış mı, yoksa kasa 2 teknik/devir hesabı mı?"
kaynaklar:
  - TGR_KASAISLEM_After_Insert/Update/Delete, TGR_KASAISLEM_InsteadOf_Delete
  - __KasaIslemAl, __KasaIslemInsert, __KasadanBankaya
  - "V21 sorgusu: kasa kartı GIREN/CIKAN = View_KasaBakiyeleri (tutarlı); IslemKodu dağılımı"
---

## Yan etkiler (`TGR_KASAISLEM_After_Insert`)

| Koşul | Etki |
|---|---|
| Her kayıt (döviz = kasa dövizi) | `KASAKART.GIREN += BORC`, `CIKAN += ALACAK` |
| `KS_VirmanBorc/Alacak`, karşı kayıt yok | Karşı kasaya ters kayıt (seri no `SP$GetLastSeriNo`), iki kayıt `KarsiKasaIslem_FID` ile bağlanır |
| `KS_BankayaYatan/BankadanCekilen`, banka kaydı yok | **BANKAISLEM** açar (`BN_KasadanYatan` / `BN_KasayaAktarilan`), `BankaIslem_FID` doldurur |
| `KS_DovizAlis/Satis` | Aynı kasaya sistem dövizinde karşılık kaydı |
| `KrediCariKart_FID` + taksit kodu | CARIKART.KREDIALACAK/KREDIBORC, TAKSITPLANIDT kalan, `SP$BakimTaksitToplamlariWithID` |
| `CariKart_FID` (taksitsiz) | CARIKART: `ALACAK += DOVIZBORC`, `BORC += DOVIZALACAK` (TL'leri de), SONISLEMTRH |
| `IndMasHiz_FID` | INDMASHIZ borç/alacak |

Silme: `TGR_KASAISLEM_InsteadOf_Delete` imleçle tek tek siler (çok satır güvenli); After_Delete toplamları geri alır.

## Veri (V21)

| IslemKodu | Adet | Not |
|---|---|---|
| `KS_Tahsil` | 2.664 | 2.246'sı faturaya bağlı |
| `KS_Odeme` | 883 | |
| `KS_BankayaYatan` | 650 | karşılığı BANKAISLEM `BN_KasadanYatan` (650) |
| `KS_BankadanCekilen` | 47 | ↔ `BN_KasayaAktarilan` (47) |
| `KS_AcilisKarti` | 22 | yıl açılışı |

KASAKART toplamları View_KasaBakiyeleri ile birebir tutuyor (V21).

## Bilinen sorunlar

1. Kasa dövizinden farklı dövizli işlem kasa toplamına hiç yazılmaz (sessiz).
2. `ISLEMTIPI` metni 'Odeme' / 'Ödeme' karışık — `IslemKodu` kullanın.
3. Tek satır varsayan insert/update trigger'ları; satırları tek tek yazın.
