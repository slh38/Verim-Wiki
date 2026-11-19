// Oturum: token + /ben (kullanıcı, firma, yetkiler). Token düşerse giriş ekranına dönülür.
import { useQueryClient } from '@tanstack/react-query'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, istemci, tarayiciDeposu } from '../api/istemci'
import { useBen } from '../api/sorgular'
import type { Ben } from '../api/tipler'

type OturumDegeri = {
  girisli: boolean
  ben: Ben | undefined
  yukleniyor: boolean
  gir: (kullanici: string, parola: string) => Promise<void>
  gelistirmeGiris: (kullaniciId: number) => Promise<void>
  cik: () => void
  /** Dizi verilirse herhangi biri yeter. */
  yetki: (kod: string | string[]) => boolean
}

const OturumBag = createContext<OturumDegeri | null>(null)

export function OturumSaglayici({ children }: { children: ReactNode }) {
  const qc = useQueryClient()
  const [girisli, setGirisli] = useState(() => !!istemci.token)

  const cik = useCallback(() => {
    istemci.tokenYaz(null)
    setGirisli(false)
    qc.clear()
  }, [qc])

  useEffect(() => istemci.ayarla(tarayiciDeposu, () => { setGirisli(false); qc.clear() }), [qc])

  const ben = useBen(girisli)

  const tokenAl = async (yol: string, govde?: unknown) => {
    const y = await api<{ token: string }>(yol, { method: 'POST', govde })
    istemci.tokenYaz(y.token)
    qc.clear()
    setGirisli(true)
  }

  const deger: OturumDegeri = {
    girisli,
    ben: ben.data,
    yukleniyor: girisli && ben.isPending,
    gir: (kullanici, parola) => tokenAl('/giris', { kullanici, parola }),
    gelistirmeGiris: id => tokenAl(`/gelistirme/token?kullaniciId=${id}`),
    cik,
    yetki: kod => (Array.isArray(kod) ? kod : [kod]).some(k => !!ben.data?.yetkiler.includes(k)),
  }
  return <OturumBag.Provider value={deger}>{children}</OturumBag.Provider>
}

export function useOturum() {
  const o = useContext(OturumBag)
  if (!o) throw new Error('OturumSaglayici yok')
  return o
}
