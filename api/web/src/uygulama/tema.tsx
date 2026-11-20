// Açık / koyu tema: <html data-tema="acik|koyu">. Seçim tarayıcıda saklanır; ilk açılışta sistem ayarı.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type TemaAdi = 'acik' | 'koyu'

const TemaBag = createContext<{ tema: TemaAdi; degistir: () => void }>({ tema: 'acik', degistir: () => {} })

function baslangic(): TemaAdi {
  try {
    const s = localStorage.getItem('tema')
    if (s === 'acik' || s === 'koyu') return s
  } catch { /* yok say */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'koyu' : 'acik'
}

export function TemaSaglayici({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<TemaAdi>(baslangic)
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try { localStorage.setItem('tema', tema) } catch { /* yok say */ }
  }, [tema])
  return <TemaBag.Provider value={{ tema, degistir: () => setTema(t => (t === 'acik' ? 'koyu' : 'acik')) }}>{children}</TemaBag.Provider>
}

export const useTema = () => useContext(TemaBag)

/** Grafik ve tablolar için tema renkleri (CSS değişkenleriyle aynı). */
export const renkler = (t: TemaAdi) =>
  t === 'koyu'
    ? { metin: '#e6eaf2', soluk: '#8b96ab', cizgi: '#24304a', yuzey: '#121a2b', seri: ['#4f8bff', '#a78bfa', '#f59e0b', '#22c55e', '#ef4444', '#64748b'], ...anlam(true) }
    : { metin: '#1b2333', soluk: '#6b7486', cizgi: '#e6e9f0', yuzey: '#ffffff', seri: ['#2563eb', '#8b5cf6', '#f59e0b', '#16a34a', '#ef4444', '#94a3b8'], ...anlam(false) }

/** Anlamlı renkler: işlem rozetleriyle aynı (satış mavi, alış/giriş yeşil, iade/çıkış kırmızı, üretim turuncu, sayım mor, diğer gri). */
function anlam(koyu: boolean) {
  return koyu
    ? { satis: '#4f8bff', alis: '#22c55e', iade: '#f87171', giris: '#22c55e', cikis: '#f87171', uretim: '#f59e0b', sayim: '#a78bfa', gri: '#64748b' }
    : { satis: '#2563eb', alis: '#16a34a', iade: '#dc2626', giris: '#16a34a', cikis: '#dc2626', uretim: '#ea8a0c', sayim: '#7c3aed', gri: '#94a3b8' }
}
