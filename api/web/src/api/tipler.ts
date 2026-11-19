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
