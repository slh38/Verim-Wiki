// API yanıt tipleri (C# modellerinin karşılığı; camelCase).

export type Ben = {
  kullanici: { id: number; ad: string }
  firma: { id: number; yil: number }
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
