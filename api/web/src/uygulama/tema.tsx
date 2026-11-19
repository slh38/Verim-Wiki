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
    ? { metin: '#e6eaf2', soluk: '#8b96ab', cizgi: '#24304a', yuzey: '#121a2b', seri: ['#4f8bff', '#a78bfa', '#f59e0b', '#22c55e', '#ef4444', '#64748b'] }
    : { metin: '#1b2333', soluk: '#6b7486', cizgi: '#e6e9f0', yuzey: '#ffffff', seri: ['#2563eb', '#8b5cf6', '#f59e0b', '#16a34a', '#ef4444', '#94a3b8'] }
