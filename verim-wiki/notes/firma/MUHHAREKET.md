---
ozet: "Muhasebeye aktarılmayı bekleyen belge hareketleri: her finans/fatura belgesi için yevmiye karşılığı borç/alacak satırları (Kasa, Banka, Cari, Stok, Kdv tarafları). Masaüstü uygulama yazar; veritabanında yazan nesne yok, yalnız fatura ve çek silme trigger'ları siler. MuhasebeKodu ve MuhFisiDT_FID boş, hiçbiri fişe dönüşmemiş. Altın 16 (2021 deneme kayıtları), V1 131, V8 10."
durum: taslak
kolonlar:
  MuhHareket_ID:
    genel: Birincil anahtar.
  Turu:
    genel: "Hareketin tarafı: 'Kasa', 'Banka', 'Cari', 'Stok', 'Kdv', 'BankaIslem', 'CekSenetler'. Kart_FID'in hangi tabloya ait olduğunu belirler."
  MuhasebeKodu:
    genel: "Eşleşen muhasebe hesap kodu. Veride hep boş, çünkü hesap eşlemesi (MUHBAGLANTISI) tanımlı değil."
  Aciklama:
    genel: "Belge açıklaması. V1'de fatura seri/no ('KYS…/00065-…'), V8'de 'TRF…', Altın'da tarih ve not."
  Borc:
    genel: Hareket borcu (TL).
  Alacak:
    genel: Hareket alacağı (TL).
  IslemKodu:
    genel: "Kaynak belge işlem kodu. Altın: KS_TaksitTahsilat, KS_BankayaYatan, BN_GonderilenHavale, CK_…; V1: FT_Satis, FT_Alis; V8: FT_Satis."
  MuhasebeIslemKodu:
    genel: "Oluşacak muhasebe fişi türü; veride hep 'MH_MahsupFisi'."
  Belge_FID:
    genel: "Kaynak belge ID'si; IslemKodu'na göre KASAISLEM, BANKAISLEM, FATURA, CEKBORDRO…"
  Kart_FID:
    genel: "Taraf kartı (Turu'na göre KASAKART, BANKAKART, CARIKART, STOKKART); 0 = karttan bağımsız satır."
  Tarih:
    genel: Belge tarihi.
  BelgeDT_FID:
    genel: "Kaynak belge satırı (faturada FATURADT_ID; kasa virmanında karşı kayıt ID'si); 0 = başlık düzeyi."
  MuhFisiDT_FID:
    genel: "Aktarıldığı muhasebe fişi satırı. Veride hep boş."
  KimlikKodu:
    genel: "Benzersiz hareket kimliği: '<önek>_<belge id>.<sıra>' ('KS_16.1', 'FT_….3'). Önek = işlem kodunun ilk iki harfi."
  Muhasebe:
    genel: Aktarım durumu işareti (boş).
  EvrakNo:
    genel: Evrak no (yalnız Altın deneme kaydında dolu).
  EvrakSeriNo:
    genel: Evrak seri no.
  BelgeParaBirimi:
    genel: "Belge dövizi ('TL', '$')."
  BelgeIslemKuru:
    genel: İşlem kuru.
  DovizBorc:
    genel: Belge dövizinde borç.
  DovizAlacak:
    genel: Belge dövizinde alacak.
kaynaklar:
  - TGR_FATURA_After_Delete, TGR_FATURADT_InsteadOf_Delete, TGR_CEKBORDRODT_After_Delete (silenler)
  - "profil: Altın 16, V1 131, V8 10; Altın'da salt okuma sorgusu (tüm satırlar 2021-02/03, MuhFisiDT_FID ve MuhasebeKodu boş)"
---

## Not

Her belge çift taraflı yazılır. Kasadan tahsilatta `Kasa` borç + `Cari` alacak; kasadan bankaya yatırmada `Kasa` alacak + `Banka` borç; satış faturasında `Cari`, `Stok`, `Kdv`. Yazan nesne veritabanında yok; kayıtlar masaüstü uygulamanın muhasebe entegrasyonundan geliyor.

Kayıt sayısı çok az (V1 131, V21 0), yani "muhasebeleştir" adımı müşterilerde rutin kullanılmıyor. Satırların hiçbiri fişe dönüşmemiş (`MuhFisiDT_FID` boş). Altın'daki 16 kayıt 2021 tarihli deneme kayıtları (evrak no 'eqwe1').
