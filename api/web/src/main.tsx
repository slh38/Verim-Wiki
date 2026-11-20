import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { ApiHatasi } from './api/istemci'
import { Yukleniyor } from './bilesenler/Ortak'
import { AlisRaporu } from './sayfalar/AlisRaporu'
import { CariKarti } from './sayfalar/CariKarti'
import { CariRaporu } from './sayfalar/CariRaporu'
import { FaturaDetay } from './sayfalar/FaturaDetay'
import { FaturaRaporu } from './sayfalar/FaturaRaporu'
import { FinansRaporu } from './sayfalar/FinansRaporu'
import { HesapEkstresi } from './sayfalar/HesapEkstresi'
import { Giris } from './sayfalar/Giris'
import { SiparisDetay } from './sayfalar/SiparisDetay'
import { SiparisRaporu } from './sayfalar/SiparisRaporu'
import { Panel } from './sayfalar/Panel'
import { SatisRaporu } from './sayfalar/SatisRaporu'
import { StokKarti } from './sayfalar/StokKarti'
import { StokKontrol } from './sayfalar/StokKontrol'
import { StokListesi } from './sayfalar/StokListesi'
import { UretimEmri } from './sayfalar/UretimEmri'
import { UretimRaporu } from './sayfalar/UretimRaporu'
import { Yakinda } from './sayfalar/Yakinda'
import { OturumSaglayici, useOturum } from './uygulama/oturum'
import { TemaSaglayici } from './uygulama/tema'
import { Yerlesim } from './uygulama/Yerlesim'
import './stil.css'

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      // Yetki ve "bulunamadı" hataları yeniden denenmez; ağ hataları 2 kez.
      retry: (n, e) => !(e instanceof ApiHatasi && e.durum >= 400 && e.durum < 500) && n < 2,
    },
  },
})

/** Giriş yoksa giriş ekranı, varsa uygulama. */
function Kapi() {
  const { girisli, yukleniyor } = useOturum()
  if (!girisli) return <Giris />
  if (yukleniyor) return <div className="giris"><Yukleniyor /></div>
  return <Yerlesim />
}

const yonlendirici = createBrowserRouter([
  {
    element: <Kapi />,
    children: [
      { index: true, element: <Panel /> },
      { path: 'stok', element: <StokListesi /> },
      { path: 'stok/kontrol', element: <StokKontrol /> },
      { path: 'stok/:id', element: <StokKarti /> },
      { path: 'satis', element: <SatisRaporu /> },
      { path: 'cari', element: <CariRaporu /> },
      { path: 'cari/:id', element: <CariKarti /> },
      { path: 'fatura', element: <FaturaRaporu /> },
      { path: 'fatura/:id', element: <FaturaDetay /> },
      { path: 'siparis', element: <SiparisRaporu /> },
      { path: 'alis', element: <AlisRaporu /> },
      { path: 'finans', element: <FinansRaporu /> },
      { path: 'finans/:tur/:id', element: <HesapEkstresi /> },
      { path: 'uretim', element: <UretimRaporu /> },
      { path: 'uretim/emir/:id', element: <UretimEmri /> },
      { path: 'siparis/:id', element: <SiparisDetay /> },
      { path: 'giris', element: <Navigate to="/" replace /> },
      { path: '*', element: <Yakinda /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={qc}>
      <TemaSaglayici>
        <OturumSaglayici>
          <RouterProvider router={yonlendirici} />
        </OturumSaglayici>
      </TemaSaglayici>
    </QueryClientProvider>
  </StrictMode>,
)
