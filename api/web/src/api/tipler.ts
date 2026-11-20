// API yanıt tipleri (C# modellerinin karşılığı; camelCase).

export type Ben = {
  kullanici: { id: number; ad: string }
  firma: FirmaOzeti
  yetkiler: string[]
  maliyetGorur: boolean
  depolar: number[] | null
  subeler: number[] | null
}

export type Sayfali<T> = { kayitlar: T[]; toplam: number; sayfa: number; boyut: number }

export type DepoMiktari = { depoId: number | null; depo: string | null; mevcut: number }

export type StokSatiri = {
  id: number; kod: string; ad: string | null; birim: string | null; kdv: number | null; durum: string | null
  grupId: number | null; grup: string | null; markaId: number | null; marka: string | null
  kategoriId: number | null; kategori: string | null; ureticiKodu: string | null; tur: string | null; doviz: string | null
  mevcut: number; satilabilir: number; kartMevcut: number | null; sonHareket: string | null
  depolar?: DepoMiktari[] | null
}

export type Barkod = { kod: string; birim: string | null; carpan: number | null; boyut1Id: number | null; boyut1: string | null; boyut2Id: number | null; boyut2: string | null }
export type Fiyat = { grupId: number; grup: string | null; tur: string | null; kdvDahil: boolean; birim: string | null; tutar: number | null; paraBirimi: string | null }
export type Varyant = { boyut1Id: number | null; boyut1: string | null; boyut2Id: number | null; boyut2: string | null; mevcut: number }

export type StokAyrintisi = {
  kart: StokSatiri; barkodlar: Barkod[]; fiyatlar: Fiyat[]; varyantlar: Varyant[]; depolar: DepoMiktari[]
  maliyet: { alisFiyati: number | null; ortalamaMaliyet: number | null } | null
}

export type Hareket = { tarih: string | null; islemKodu: string | null; belgeNo: string | null; kaynak: string; depoId: number | null; depo: string | null; giren: number; cikan: number; bakiye: number }
export type HareketListesi = { stokId: number; devreden: number; hareketler: Hareket[]; kesildi: boolean }

export type SatisSatiri = { anahtar: string | null; ad: string | null; miktar: number; tutar: number; satir: number }
export type SatisOzeti = { kirilim: string; bas: string; bit: string; toplamMiktar: number; toplamTutar: number; toplamSatir: number; satirlar: SatisSatiri[]; not: string }

export type Tanim = { id: number; ad: string | null; ustId: number | null; tur: string | null; kdvDahil: boolean | null }
export type Tanimlar = { gruplar: Tanim[]; markalar: Tanim[]; kategoriler: Tanim[]; depolar: Tanim[]; fiyatGruplari: Tanim[] }

export type Ozellikler = {
  kartSayisi: number; aktifKart: number; varyant: boolean; depoSayisi: number; hareketliDepo: number
  doviz: boolean; uretim: boolean; kategoriliKart: number; markaliKart: number; grupluKart: number; fiyatGrubu: number
}

export type Donem = { miktar: number; tutar: number; belge: number; cari: number }
export type Karsilastirma = { bu: Donem; onceki: Donem }
export type PanelOzeti = {
  bas: string; bit: string; oncekiBas: string
  satis: Karsilastirma | null; alis: Karsilastirma | null
  stokDegeri: { deger: number; stokluKart: number; maliyetliKart: number } | null
  trend: { ay: string; satis: number; alis: number }[]
  stokDagilimi: { ad: string | null; deger: number }[]; stokDagilimiOlcu: 'deger' | 'miktar'
  enCokSatan: { id: number; kod: string | null; ad: string | null; miktar: number; tutar: number }[]
  not: string
}

// ---------- Cari ----------
export type CariSatiri = {
  id: number; kod: string | null; ad: string | null; tur: string | null; durum: string | null
  grupId: number | null; grup: string | null; il: string | null; plasiyer: string | null; doviz: string
  borc: number; alacak: number; bakiye: number; sonIslem: string | null; riskLimiti: number | null; vadeGunu: number | null
}
export type Yaslandirma = {
  cariId: number; kod: string | null; ad: string | null; doviz: string; bakiye: number
  vadesiz: number; g0_30: number; g31_60: number; g61_90: number; g90: number; geciken: number; enEskiGun: number
}
export type YaslandirmaRaporu = { tarih: string; toplamlar: Yaslandirma[]; cariler: Yaslandirma[]; toplam: number; sayfa: number; boyut: number; not: string }
export type EkstreSatiri = {
  tarih: string | null; vade: string | null; kaynak: string; belgeId: number; belgeNo: string | null
  islemKodu: string | null; islem: string | null; aciklama: string | null; borc: number; alacak: number; bakiye: number
}
export type Ekstre = { cariId: number; doviz: string; devreden: number; toplamBorc: number; toplamAlacak: number; bakiye: number; satirlar: EkstreSatiri[]; kesildi: boolean }
export type CariAyrintisi = {
  kart: CariSatiri; aylik: { ay: string; borc: number; alacak: number }[]; vade: Yaslandirma | null
  satisTutari: number | null; satisMiktari: number | null
  enCokAldigi: { id: number; kod: string | null; ad: string | null; miktar: number; tutar: number }[]
}
export type CariOzeti = {
  dovizler: { doviz: string; borcluSayisi: number; borcluToplam: number; alacakliSayisi: number; alacakliToplam: number }[]
  enCokBorclu: CariSatiri[]; enCokAlacakli: CariSatiri[]; gruplar: { grup: string | null; bakiye: number; cari: number }[]
  vadeToplami: Yaslandirma; not: string
}

// ---------- Fatura ----------
export type FaturaSatiri = {
  id: number; tarih: string | null; vade: string | null; no: string | null; belgeNo: string | null; tur: string | null
  cariId: number | null; cariKod: string | null; cariAd: string | null; kanal: string | null; odeme: string | null
  sube: string | null; plasiyer: string | null; doviz: string
  araToplam: number; iskonto: number; kdv: number; genelToplam: number; genelToplamTL: number
  iptal: boolean; eBelge: boolean; senaryo: string | null; eDurum: string | null
}
export type FaturaToplamlari = { adet: number; araToplamTL: number; kdvTL: number; genelToplamTL: number }
export type FaturaListesi = { kayitlar: FaturaSatiri[]; toplam: number; sayfa: number; boyut: number; ozet: FaturaToplamlari; turler: string[]; not: string }
export type FaturaKalemi = {
  sira: string | null; stokId: number | null; kod: string | null; ad: string | null; varyant: string | null; miktar: number; birim: string | null
  birimFiyat: number | null; iskontoYuzde: number | null; iskonto: number; kdvOrani: number | null; kdv: number; tutar: number; depo: string | null; hizmet: boolean
}
export type FaturaAyrintisi = {
  baslik: FaturaSatiri; kalemler: FaturaKalemi[]; aciklama: string | null; satirToplami: number; satirKdv: number
  eBelge: { uuid: string | null; senaryo: string | null; tipi: string | null; profil: string | null; durum: string | null; mesaj: string | null } | null
}
export type Dagilim = { ad: string | null; adet: number; tutar: number }
export type FaturaOzeti = {
  bas: string; bit: string
  turler: { tur: string; adet: number; araToplamTL: number; kdvTL: number; genelToplamTL: number }[]
  aylik: { ay: string; satis: number; alis: number; satisIade: number; alisIade: number }[]
  kanallar: Dagilim[]; odemeler: Dagilim[]; subeler: Dagilim[]; eBelge: Dagilim[]; iptaller: Dagilim; not: string
}
export type KdvRaporu = {
  bas: string; bit: string; satirlar: { yon: 'satis' | 'alis'; oran: number | null; matrah: number; kdv: number; satir: number }[]
  hesaplananKdv: number; indirilecekKdv: number; fark: number; baslikSatisKdv: number; baslikAlisKdv: number; not: string
}
export type EBelgeRaporu = {
  bas: string; bit: string; durumlar: { senaryo: string | null; durum: string | null; adet: number; tutar: number }[]
  sorunlu: FaturaSatiri[]; eBelgesizSeriler: { seri: string | null; adet: number; tutar: number }[]; not: string
}
export type TutarsizlikRaporu = {
  bas: string; bit: string; adet: number; toplamFark: number; not: string
  faturalar: { id: number; tarih: string | null; no: string | null; tur: string | null; cariAd: string | null; doviz: string; baslikAraToplamTL: number; satirToplamiTL: number; fark: number; satir: number }[]
}

// ---------- Sipariş ----------
export type SiparisSatiri = {
  id: number; tarih: string | null; no: string | null; tur: string | null; cariId: number | null; cariKod: string | null; cariAd: string | null
  kanal: string | null; pazarYeriNo: string | null; kargo: string | null; kargoTakip: string | null; durum: string | null; teslim: string | null
  doviz: string; araToplam: number; kdv: number; genelToplam: number; genelToplamTL: number
  satir: number; miktar: number; karsilanan: number; kalan: number; ilkFatura: string | null
}
export type SiparisListesi = { kayitlar: SiparisSatiri[]; toplam: number; sayfa: number; boyut: number; ozet: FaturaToplamlari; turler: string[]; not: string }
export type SiparisKalemi = {
  id: number; stokId: number | null; kod: string | null; ad: string | null; varyant: string | null; birim: string | null
  miktar: number; karsilanan: number; kalan: number; birimFiyat: number | null; tutar: number; kdvOrani: number | null; durum: string | null; teslim: string | null
}
export type SiparisAyrintisi = {
  baslik: SiparisSatiri; kalemler: SiparisKalemi[]; faturalar: { id: number; no: string | null; tarih: string | null; tur: string | null; miktar: number }[]; aciklama: string | null
}
export type SiparisOzeti = {
  bas: string; bit: string; durumlar: { tur: string | null; durum: string | null; adet: number; tutar: number }[]
  aylik: { ay: string; adet: number; tutar: number; iptal: number; karsilanan: number }[]
  kanallar: { kanal: string | null; adet: number; tutar: number; iptal: number; iptalOrani: number; ortGun: number | null }[]
  kargolar: { kargo: string | null; adet: number }[]; ortFaturalamaGun: number | null; not: string
}
export type AcikRaporu = {
  tur: string; satirSayisi: number; kalanTutar: number; geciken: number; not: string
  satirlar: { siparisId: number; no: string | null; tur: string | null; tarih: string | null; teslim: string | null; gecikme: number | null; cariAd: string | null
    stokId: number | null; kod: string | null; ad: string | null; varyant: string | null; durum: string | null; miktar: number; kalan: number; birim: string | null; kalanTutar: number }[]
  stoklar: { stokId: number; kod: string | null; ad: string | null; kalan: number; siparis: number; enErkenTeslim: string | null; mevcut: number | null; eksik: number | null }[]
}

// ---------- Alış ----------
export type AlisAyi = { ay: string; stokAlisi: number; gider: number; gelir?: number; iade: number }
export type Tedarikci = {
  cariId: number | null; kod: string | null; ad: string | null; tur: string | null; fatura: number; stokAlisi: number; gider: number; gelir: number
  iade: number; net: number; pay: number; urun: number; sonAlis: string | null; bakiye: number | null; doviz: string | null
}
export type AlisOzeti = {
  bas: string; bit: string; toplam: { stokAlisi: number; gider: number; gelir: number; iade: number; net: number; fatura: number; tedarikci: number }
  aylik: AlisAyi[]; ilk5Pay: number; enBuyukTedarikciler: Tedarikci[]; faturasizIrsaliye: number; faturasizIrsaliyeTutar: number; not: string
}
export type UrunAlisi = {
  stokId: number; kod: string | null; ad: string | null; birim: string | null; grup: string | null; miktar: number; tutar: number; alim: number
  ortFiyat: number | null; ilkFiyat: number | null; sonFiyat: number | null; enDusuk: number | null; enYuksek: number | null; degisim: number | null
  sonAlis: string | null; sonTedarikci: string | null; tedarikciSayisi: number; supheli: boolean
}
export type FiyatGecmisi = {
  stokId: number; kod: string | null; ad: string | null; birim: string | null; sonFiyatVerim: number | null; not: string
  alislar: { tarih: string | null; faturaId: number; faturaNo: string | null; tedarikci: string | null; miktar: number; tutar: number; birimFiyat: number; doviz: string | null }[]
}
export type GiderRaporu = { bas: string; bit: string; toplam: number; gelirToplam: number; kalemler: { kartId: number | null; ad: string | null; satir: number; fatura: number; tutar: number; pay: number; gelir: boolean }[]; aylik: AlisAyi[]; not: string }
export type IrsaliyeRaporu = { adet: number; tutar: number; not: string; irsaliyeler: { irsaliyeId: number | null; no: string | null; tarih: string | null; cariId: number | null; tedarikci: string | null; satir: number; miktar: number; tutar: number; gun: number }[] }

// ---------- finans (kasa / banka / çek) ----------
export type Hesap = {
  tur: 'kasa' | 'banka'; id: number; kod: string | null; ad: string | null; banka: string | null; sube: string | null; hesapNo: string | null
  doviz: string; pos: boolean; durum: string | null; giris: number; cikis: number; bakiye: number; bakiyeIslemTL: number; bakiyeTL: number
  kur: number | null; kartGiris: number; kartCikis: number; tutarli: boolean; hareket: number; farkliDoviz: number; sonHareket: string | null
}
export type HesapListesi = { kurTarihi: string; hesaplar: Hesap[]; not: string }
export type CekToplami = { adet: number; tutar: number; vadesiGecmis: number; vadesiGecmisTutar: number; gun30: number }
export type FinansKategori = 'Tahsilat' | 'Odeme' | 'BankaIslemi' | 'IcTransfer' | 'Acilis' | 'Diger'
export type FinansOzeti = {
  bas: string; bit: string
  yetki: { kasa: boolean; kasaHareket: boolean; banka: boolean; bankaHareket: boolean; cek: boolean }
  kasaTL: number; bankaTL: number
  dovizler: { tur: string; doviz: string; bakiye: number; bakiyeTL: number }[]
  enBuyukHesaplar: Hesap[]
  musteriCeki: CekToplami | null; kendiCeki: CekToplami | null
  kategoriler: { kategori: FinansKategori; giris: number; cikis: number; adet: number }[]
  aylik: { ay: string; tahsilat: number; odeme: number; bankaIslemi: number; diger: number; giris: number; cikis: number }[]
  tutarsizHesap: number; not: string
}
export type HesapSatiri = {
  id: number; tarih: string | null; islemKodu: string | null; kategori: FinansKategori; belgeNo: string | null; aciklama: string | null
  cariId: number | null; cari: string | null; doviz: string | null; giris: number; cikis: number; girisTL: number; cikisTL: number
  bakiye: number | null; faturaId: number | null
}
export type HesapEkstresi = { hesap: Hesap; bas: string; bit: string; devreden: number; giris: number; cikis: number; bakiye: number; satirlar: HesapSatiri[]; not: string }
export type NakitAkisi = {
  bas: string; bit: string; kirilim: string
  satirlar: { donem: string; kategori: FinansKategori; giris: number; cikis: number; adet: number }[]
  kodlar: { kaynak: string; islemKodu: string | null; kategori: FinansKategori; giris: number; cikis: number; adet: number }[]
  not: string
}
export type CariFinans = {
  cariId: number; kod: string | null; ad: string | null; tahsilatNakit: number; tahsilatBanka: number; tahsilatCek: number; tahsilat: number
  odemeNakit: number; odemeBanka: number; odemeCek: number; odeme: number; net: number; adet: number; son: string | null
}
export type CariFinansRaporu = { bas: string; bit: string; toplam: number; tahsilat: number; odeme: number; cariler: CariFinans[]; not: string }
export type Cek = {
  id: number; yon: 'musteri' | 'kendi' | 'diger'; turKodu: string | null; durum: string | null; cekNo: string | null; vade: string | null
  duzenleme: string | null; tutar: number; doviz: string | null; dovizTutar: number; banka: string | null; cariId: number | null
  cari: string | null; devirHesap: string | null; gun: number
}
export type CekRaporu = { durum: string; musteri: CekToplami; kendi: CekToplami; takvim: { ay: string; musteri: number; kendi: number }[]; cekler: Cek[]; not: string }

// Üretim (docs/api/uretim.md)
export type UretimEmri = {
  id: number; parti: string | null; tarih: string | null; teslim: string | null; stokId: number | null; mamulKodu: string | null; mamulAdi: string | null
  grup: string | null; etiket: string | null; siparisId: number | null; siparisNo: string | null; cari: string | null; depoId: number | null; depo: string | null
  birim: string | null; plan: number; gerceklesen: number; asama: number; biten: number; okutulan: number; sonAsama: string | null; sonHareket: string | null
  bitis: string | null; durum: 'tamam' | 'devam' | 'bekliyor'; gecikme: number | null; maliyet: number | null
}
export type UretimEmirListesi = { toplam: number; emirler: UretimEmri[]; not: string }
export type AsamaYuku = { asamaId: number; ad: string; sira: number | null; bekleyenEmir: number; bekleyenMiktar: number; hareket: number; islenen: number }
export type UretimOzeti = {
  kullaniliyor: boolean; bas: string; bit: string
  gostergeler: {
    emir: number; plan: number; gerceklesen: number; tamam: number; devam: number; bekliyor: number; ortalamaGun: number | null; gecTamamlanan: number
    maliyet: number | null; acikEmir: number; acikMiktar: number; geciken: number; acik30: number; uretilen: number; okutma: number
  } | null
  aylik: { ay: string; acilan: number; planMiktar: number; uretilen: number; okutulan: number }[]
  asamalar: AsamaYuku[]; gruplar: { grup: string | null; emir: number; plan: number; gerceklesen: number; tamam: number }[]; not: string
}
export type UretimHareketi = { id: number; tarih: string | null; zaman: string | null; islem: string | null; miktar: number; miktar2: number | null; miktar3: number | null }
export type UretimStokCikisi = { stokId: number | null; kod: string | null; ad: string | null; birim: string | null; miktar: number; tutar: number | null; satir: number; son: string | null }
export type UretimEmirAyrintisi = {
  emir: UretimEmri
  baslik: {
    receteKodu: string | null; receteAdi: string | null; siparisSatirId: number | null; siparisUrunu: string | null; aciklama: string | null
    en: number | null; boy: number | null; yukseklik: number | null; enAdi: string | null; boyAdi: string | null; yukseklikAdi: string | null
    birimMaliyet: number | null; girisFisi: number | null; cikisFisi: number | null
  }
  asamalar: { asamaId: number; ad: string | null; sira: number | null; islenen: number; hareket: number; son: string | null; bitti: boolean }[]
  hareketler: UretimHareketi[]
  hammadde: { satir: string | null; tur: string | null; stokId: number | null; kod: string | null; ad: string | null; birim: string | null; birimMiktar: number; miktar: number; birimFiyat: number | null; tutar: number | null }[]
  cikislar: UretimStokCikisi[]; girisler: UretimHareketi[]; not: string
}
export type AsamaRaporu = { bas: string; bit: string; kirilim: string; satirlar: { donem: string; asamaId: number; asama: string; hareket: number; miktar: number }[]; asamalar: AsamaYuku[]; not: string }
export type UretimPartisi = { ad: string | null; emir: number; plan: number; gerceklesen: number; tamam: number; okutulan: number; ilk: string | null; son: string | null; sonUretim: string | null; maliyet: number | null }
export type PartiRaporu = { bas: string; bit: string; partiler: UretimPartisi[]; not: string }
export type TuketimRaporu = { bas: string; bit: string; cikanTutar: number; cikanSatir: number; emir: number; girenMiktar: number; girenTutar: number | null; hammaddeler: UretimStokCikisi[]; not: string }

/** Firma = şirket × mali yıl (Verim_<id>). */
export type FirmaOzeti = { id: number; yil: number; ad: string }
export type GirisBilgisi = { gelistirme: boolean; firmalar: FirmaOzeti[] | null }

// ---------- stok maliyet ve kâr ----------
export type MaliyetYontemi = { kod: 'ortalama' | 'fifo' | 'lifo' | 'son'; ad: string; siradaki: number | null; stokDegeri: number; stokBirim: number | null; smm: number; brutKar: number; brutKarOrani: number | null }
export type MaliyetFiyati = { grup: string; birim: string | null; fiyat: number; kdvDahil: boolean; kdvHaric: number; anaBirim: boolean }
export type MaliyetPartisi = { tarih: string | null; islem: string | null; miktar: number; birimMaliyet: number; tahmini: boolean }
export type StokMaliyeti = {
  stokId: number; kod: string | null; ad: string | null; birim: string | null; kdv: number
  mevcut: number; yontemler: MaliyetYontemi[]
  satisMiktari: number; satisTutari: number; ortalamaSatisFiyati: number | null; sonSatisFiyati: number | null; sonSatisTarihi: string | null
  sonAlisMaliyeti: number | null; sonAlisTarihi: string | null; sonUretimMaliyeti: number | null; sonUretimTarihi: string | null
  fiyatlar: MaliyetFiyati[]; fifoPartileri: MaliyetPartisi[]
  tahminiMiktar: number; eksiyeDusen: number; verimOrtalamaMaliyet: number | null; alisMinimum: number | null; alisMaksimum: number | null; not: string
}

// ---------- birim tutarsızlığı kontrolü ----------
export type SupheliAlisSatiri = { faturaId: number; faturaNo: string | null; tarih: string | null; tedarikci: string | null; birim: string | null; carpan: number; miktar: number; anaBirimMiktari: number; belgeBirimFiyati: number; doviz: string; birimMaliyet: number; sapma: number; supheli: boolean }
export type FiyatSapmasi = { stokId: number; kod: string | null; ad: string | null; anaBirim: string | null; satir: number; enDusuk: number; enYuksek: number; oran: number; ortanca: number; satirlar: SupheliAlisSatiri[] }
export type CarpanEksigi = { faturaId: number; faturaNo: string | null; tarih: string | null; tur: string | null; stokId: number; kod: string | null; ad: string | null; anaBirim: string | null; satirBirimi: string | null; carpan: number; miktar: number }
export type BirimKontrolu = { esik: number; alisliStok: number; fiyatSapmalari: FiyatSapmasi[]; carpanEksikleri: CarpanEksigi[]; not: string }
