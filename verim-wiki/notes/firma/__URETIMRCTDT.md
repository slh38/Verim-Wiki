---
ozet: "🟧 Reçete satırı: hammadde (stok), masraf/hizmet ya da alt reçete; miktar, birim, fiyat, ölçü formülü. Elitra 460.038, Brango 212.837. İş emri açılınca satırlar __URETIMDT'ye kopyalanır."
durum: taslak
kolonlar:
  UretimRctDT_ID:
    genel: Birincil anahtar.
  UretimRct_FID:
    genel: Reçete başlığı.
  UretimRct_FID2:
    genel: "Satır alt reçeteyse (SATIRTURU = 'Recete') o reçete."
  SATIRTURU:
    genel: "'Stok' (hammadde), 'Recete' (alt reçete), 'Açıklama' (yalnız metin; üretimde çıkılmaz)."
  StokKart_FID:
    genel: Hammadde.
  HAMSTOKKODU:
    genel: Hammadde kodu (kopya).
  HAMSTOKADI:
    genel: Hammadde adı (kopya).
  MIKTARI:
    genel: Reçete miktarı başına tüketim.
  URETIMCARPANI:
    genel: "Bölücü: tüketim = MIKTARI ÷ URETIMCARPANI × üretilen."
  BIRIMI:
    genel: Birim.
  REFCARP:
    genel: Birim çevrim çarpanı.
  BIRIMFIYAT:
    genel: Birim fiyat.
  STOKDOVIZI:
    genel: "Hammadde dövizi ('TL', '$')."
  STOKDOVIZBIRIMFIYAT:
    genel: Döviz birim fiyatı.
  MIKTARTIPI:
    genel: "'Formül' = miktar HESAPSABLONU'ndan hesaplanır."
  HESAPSABLONU:
    genel: "Miktar formülü, ölçü adlarıyla: '([BOY]*[EN]*[Y…])', '(([Kasa_En]+…' (Brango %20, Elitra %1)."
  Deger1HS:
    genel: "Satırın kendi ölçü formülleri (Deger1-4HS): '[Kanat_En]-1', '[Kasa_En]+…'."
  Deger1:
    genel: Hesaplanan ölçü değeri (Deger1-4).
  ACIKLAMA:
    genel: "Parça açıklaması ('AYAK', 'ANA KUMAŞ', 'KASA SACI')."
  GRUP:
    genel: Hammadde grubu.
  ORAN:
    genel: Oran.
    sektor:
      mezbaha: "Karkastan çıkan parçanın yüzdesi (randıman)."
  SATIR:
    genel: "Satır no ('0-0001')."
  GosterilecekAsama:
    genel: Satırın hangi aşamada gösterileceği.
kaynaklar:
  - "__UretimIcinCikisDTInsert, __TGR_URETIMRCTDT_InsteadOf_Delete, __AsamaSureTekil/Toplu, __UretimlereAitAsamaFiltreleri"
  - "profil: Elitra, Brango, adım, V3"
---
