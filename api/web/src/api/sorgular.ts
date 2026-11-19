// Veri hook'ları (TanStack Query). Her ekran veriyi buradan alır; önbellek, yükleniyor ve hata durumu otomatik.
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { api, type Sorgu } from './istemci'
import type { Ben, HareketListesi, Ozellikler, PanelOzeti, Sayfali, SatisOzeti, StokAyrintisi, StokSatiri, Tanimlar } from './tipler'

const dk = 60_000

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

export const useHareketler = (id: number, acik: boolean) =>
  useQuery({ queryKey: ['stok', id, 'hareket'], queryFn: ({ signal }) => api<HareketListesi>(`/rapor/stok/${id}/hareketler`, { signal }), enabled: acik })

export const useSatis = (s: Sorgu, acik = true) =>
  useQuery({ queryKey: ['satis', s], queryFn: ({ signal }) => api<SatisOzeti>('/rapor/stok/satis', { sorgu: s, signal }), enabled: acik, placeholderData: keepPreviousData })
