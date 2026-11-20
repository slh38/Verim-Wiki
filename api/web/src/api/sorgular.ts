// Veri hook'ları (TanStack Query). Her ekran veriyi buradan alır; önbellek, yükleniyor ve hata durumu otomatik.
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { api, type Sorgu } from './istemci'
import type { BirimKontrolu, StokMaliyeti, FirmaOzeti, GirisBilgisi, AsamaRaporu, PartiRaporu, TuketimRaporu, UretimEmirAyrintisi, UretimEmirListesi, UretimOzeti, CariFinansRaporu, CekRaporu, FinansOzeti, HesapEkstresi, HesapListesi, NakitAkisi, AlisOzeti, FiyatGecmisi, GiderRaporu, IrsaliyeRaporu, Tedarikci, UrunAlisi, AcikRaporu, SiparisAyrintisi, SiparisListesi, SiparisOzeti, Ben, CariAyrintisi, CariOzeti, CariSatiri, EBelgeRaporu, Ekstre, FaturaAyrintisi, FaturaListesi, FaturaOzeti, KdvRaporu, TutarsizlikRaporu, HareketListesi, Ozellikler, PanelOzeti, Sayfali, SatisOzeti, StokAyrintisi, StokSatiri, Tanimlar, YaslandirmaRaporu } from './tipler'

const dk = 60_000

export const useGirisBilgisi = () =>
  useQuery({ queryKey: ['giris-bilgi'], queryFn: ({ signal }) => api<GirisBilgisi>('/giris/bilgi', { signal }), staleTime: 5 * dk, retry: 1 })
export const useFirmalarim = (acik: boolean) =>
  useQuery({ queryKey: ['ben-firmalar'], queryFn: ({ signal }) => api<FirmaOzeti[]>('/ben/firmalar', { signal }), enabled: acik, staleTime: 5 * dk })
export const useBen = (acik: boolean) =>
  useQuery({ queryKey: ['ben'], queryFn: ({ signal }) => api<Ben>('/ben', { signal }), enabled: acik, staleTime: 5 * dk })

export const useOzellikler = () =>
  useQuery({ queryKey: ['stok', 'ozellikler'], queryFn: ({ signal }) => api<Ozellikler>('/rapor/stok/ozellikler', { signal }), staleTime: 10 * dk })

export const useTanimlar = () =>
  useQuery({ queryKey: ['stok', 'tanimlar'], queryFn: ({ signal }) => api<Tanimlar>('/rapor/stok/tanimlar', { signal }), staleTime: 10 * dk })

export const usePanel = (s: Sorgu) =>
  useQuery({ queryKey: ['panel', s], queryFn: ({ signal }) => api<PanelOzeti>('/rapor/panel', { sorgu: s, signal }), placeholderData: keepPreviousData })

export const useStokListesi = (s: Sorgu) =>
  useQuery({ queryKey: ['stok', 'liste', s], queryFn: ({ signal }) => api<Sayfali<StokSatiri>>('/rapor/stok/miktar', { sorgu: s, signal }), placeholderData: keepPreviousData })

export const useStok = (id: number) =>
  useQuery({ queryKey: ['stok', id], queryFn: ({ signal }) => api<StokAyrintisi>(`/rapor/stok/${id}`, { signal }) })

export const useBirimKontrolu = (s: Sorgu) =>
  useQuery({ queryKey: ['stok', 'kontrol', 'birim', s], queryFn: ({ signal }) => api<BirimKontrolu>('/rapor/stok/kontrol/birim', { sorgu: s, signal }), placeholderData: keepPreviousData })
export const useMaliyet = (id: number, acik: boolean) =>
  useQuery({ queryKey: ['stok', id, 'maliyet'], queryFn: ({ signal }) => api<StokMaliyeti>(`/rapor/stok/${id}/maliyet`, { signal }), enabled: acik })
export const useHareketler = (id: number, acik: boolean) =>
  useQuery({ queryKey: ['stok', id, 'hareket'], queryFn: ({ signal }) => api<HareketListesi>(`/rapor/stok/${id}/hareketler`, { signal }), enabled: acik })

export const useSatis = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['satis', s], queryFn: ({ signal }) => api<SatisOzeti>('/rapor/stok/satis', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })

// ---------- Cari ----------
export const useCariListesi = (s: Sorgu) =>
  useQuery({ queryKey: ['cari', 'liste', s], queryFn: ({ signal }) => api<Sayfali<CariSatiri>>('/rapor/cari', { sorgu: s, signal }), placeholderData: keepPreviousData })

export const useCariOzet = (acik = true) =>
  useQuery({ queryKey: ['cari', 'ozet'], queryFn: ({ signal }) => api<CariOzeti>('/rapor/cari/ozet', { signal }), enabled: acik, staleTime: 2 * dk })

export const useYaslandirma = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['cari', 'yas', s], queryFn: ({ signal }) => api<YaslandirmaRaporu>('/rapor/cari/yaslandirma', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })

export const useCari = (id: number) =>
  useQuery({ queryKey: ['cari', id], queryFn: ({ signal }) => api<CariAyrintisi>(`/rapor/cari/${id}`, { signal }) })

export const useEkstre = (id: number, s: Sorgu, acik: boolean) =>
  useQuery({ queryKey: ['cari', id, 'ekstre', s], queryFn: ({ signal }) => api<Ekstre>(`/rapor/cari/${id}/ekstre`, { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })

export const useCariTanimlar = () =>
  useQuery({ queryKey: ['cari', 'tanimlar'], queryFn: ({ signal }) => api<{ gruplar: { id: number; ad: string | null; cari: number }[] }>('/rapor/cari/tanimlar', { signal }), staleTime: 10 * dk })

// ---------- Fatura ----------
export const useFaturaListesi = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['fatura', 'liste', s], queryFn: ({ signal }) => api<FaturaListesi>('/rapor/fatura', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useFatura = (id: number) =>
  useQuery({ queryKey: ['fatura', id], queryFn: ({ signal }) => api<FaturaAyrintisi>(`/rapor/fatura/${id}`, { signal }) })
export const useFaturaOzet = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['fatura', 'ozet', s], queryFn: ({ signal }) => api<FaturaOzeti>('/rapor/fatura/ozet', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useKdv = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['fatura', 'kdv', s], queryFn: ({ signal }) => api<KdvRaporu>('/rapor/fatura/kdv', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useEBelge = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['fatura', 'ebelge', s], queryFn: ({ signal }) => api<EBelgeRaporu>('/rapor/fatura/ebelge', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useTutarsiz = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['fatura', 'tutarsiz', s], queryFn: ({ signal }) => api<TutarsizlikRaporu>('/rapor/fatura/tutarsiz', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })

// ---------- Sipariş ----------
export const useSiparisListesi = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['siparis', 'liste', s], queryFn: ({ signal }) => api<SiparisListesi>('/rapor/siparis', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useSiparis = (id: number) =>
  useQuery({ queryKey: ['siparis', id], queryFn: ({ signal }) => api<SiparisAyrintisi>(`/rapor/siparis/${id}`, { signal }) })
export const useSiparisOzet = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['siparis', 'ozet', s], queryFn: ({ signal }) => api<SiparisOzeti>('/rapor/siparis/ozet', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useAcikSiparis = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['siparis', 'acik', s], queryFn: ({ signal }) => api<AcikRaporu>('/rapor/siparis/acik', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })

// ---------- Alış ----------
export const useAlisOzet = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['alis', 'ozet', s], queryFn: ({ signal }) => api<AlisOzeti>('/rapor/alis/ozet', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useTedarikciler = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['alis', 'tedarikci', s], queryFn: ({ signal }) => api<{ toplam: number; tedarikciler: Tedarikci[]; not: string }>('/rapor/alis/tedarikci', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useAlisUrun = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['alis', 'urun', s], queryFn: ({ signal }) => api<{ toplam: number; urunler: UrunAlisi[]; not: string }>('/rapor/alis/urun', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useAlisFiyat = (id: number, acik = true) =>
  useQuery({ queryKey: ['alis', 'fiyat', id], queryFn: ({ signal }) => api<FiyatGecmisi>(`/rapor/alis/fiyat/${id}`, { signal }), enabled: acik })
export const useGider = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['alis', 'gider', s], queryFn: ({ signal }) => api<GiderRaporu>('/rapor/alis/gider', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useAlisIrsaliye = (acik = true) =>
  useQuery({ queryKey: ['alis', 'irsaliye'], queryFn: ({ signal }) => api<IrsaliyeRaporu>('/rapor/alis/irsaliye', { signal }), enabled: acik })

// ---------- finans ----------
export const useFinansOzet = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['finans', 'ozet', s], queryFn: ({ signal }) => api<FinansOzeti>('/rapor/finans/ozet', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useHesaplar = (acik = true) =>
  useQuery({ queryKey: ['finans', 'hesap'], queryFn: ({ signal }) => api<HesapListesi>('/rapor/finans/hesap', { signal }), enabled: acik })
export const useHesapEkstresi = (tur: string, id: number, s: Sorgu) =>
  useQuery({ queryKey: ['finans', 'ekstre', tur, id, s], queryFn: ({ signal }) => api<HesapEkstresi>(`/rapor/finans/hesap/${tur}/${id}`, { sorgu: s, signal }), placeholderData: keepPreviousData })
export const useNakitAkisi = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['finans', 'nakit', s], queryFn: ({ signal }) => api<NakitAkisi>('/rapor/finans/nakit', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useCariFinans = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['finans', 'cari', s], queryFn: ({ signal }) => api<CariFinansRaporu>('/rapor/finans/cari', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useCekler = (durum: string, acik = true) =>
  useQuery({ queryKey: ['finans', 'cek', durum], queryFn: ({ signal }) => api<CekRaporu>('/rapor/finans/cek', { sorgu: { durum }, signal }), enabled: acik })

// Üretim
export const useUretimOzet = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['uretim', 'ozet', s], queryFn: ({ signal }) => api<UretimOzeti>('/rapor/uretim/ozet', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useUretimEmirleri = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['uretim', 'emir', s], queryFn: ({ signal }) => api<UretimEmirListesi>('/rapor/uretim/emir', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useUretimEmri = (id: number) =>
  useQuery({ queryKey: ['uretim', 'emir', id], queryFn: ({ signal }) => api<UretimEmirAyrintisi>(`/rapor/uretim/emir/${id}`, { signal }) })
export const useAsamaRaporu = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['uretim', 'asama', s], queryFn: ({ signal }) => api<AsamaRaporu>('/rapor/uretim/asama', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const usePartiRaporu = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['uretim', 'parti', s], queryFn: ({ signal }) => api<PartiRaporu>('/rapor/uretim/parti', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
export const useTuketimRaporu = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['uretim', 'tuketim', s], queryFn: ({ signal }) => api<TuketimRaporu>('/rapor/uretim/tuketim', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
