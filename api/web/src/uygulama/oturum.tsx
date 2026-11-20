// Oturum: token + /ben (kullanıcı, firma, yetkiler). Token düşerse giriş ekranına dönülür.
// Firma = şirket × mali yıl; seçilen firma token'da taşınır, değiştirmek yeni token alır.
import { useQueryClient } from '@tanstack/react-query'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, istemci, tarayiciDeposu } from '../api/istemci'
import { useBen } from '../api/sorgular'
import type { Ben } from '../api/tipler'

type OturumDegeri = {
  girisli: boolean
  ben: Ben | undefined
  yukleniyor: boolean
  gir: (kullanici: string, parola: string, firma?: number) => Promise<void>
  gelistirmeGiris: (kullaniciId: number, firma?: number) => Promise<void>
  firmaDegistir: (firma: number) => Promise<void>
  cik: () => void
  /** Dizi verilirse herhangi biri yeter. */
  yetki: (kod: string | string[]) => boolean
}

const OturumBag = createContext<OturumDegeri | null>(null)

/** Tarayıcıda hatırlanan küçük tercihler (son firma, kullanıcı adı). Depo kapalıysa sessizce geçer. */
export const tercih = {
  oku: (ad: string) => { try { return localStorage.getItem('verim.' + ad) } catch { return null } },
  yaz: (ad: string, deger: string | null) => {
    try { if (deger == null) localStorage.removeItem('verim.' + ad); else localStorage.setItem('verim.' + ad, deger) } catch { /* depo kapalı */ }
  },
}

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
    const y = await api<{ token: string; firma: { id: number } }>(yol, { method: 'POST', govde })
    istemci.tokenYaz(y.token)
    tercih.yaz('firma', String(y.firma.id))
    // Oturum açıkken (firma değişimi) açık sorgular yeni token'la yeniden çekilmeli; clear() bunu yapmaz.
    if (girisli) await qc.resetQueries()
    else qc.clear()
    setGirisli(true)
  }

  const deger: OturumDegeri = {
    girisli,
    ben: ben.data,
    yukleniyor: girisli && ben.isPending,
    gir: (kullanici, parola, firma) => tokenAl('/giris', { kullanici, parola, firma }),
    gelistirmeGiris: (id, firma) => tokenAl(`/gelistirme/token?kullaniciId=${id}${firma ? `&firma=${firma}` : ''}`),
    firmaDegistir: firma => tokenAl('/firma-degistir', { firma }),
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
