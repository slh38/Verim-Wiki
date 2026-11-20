import { BarChart3, Building2, Check, ChevronDown, ChevronsUpDown, Loader2, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { useFirmalarim } from '../api/sorgular'
import { anaSayfa, raporlar, type Modul } from './moduller'
import { useOturum } from './oturum'
import { useTema } from './tema'

function MenuOgesi({ m, kapat }: { m: Modul; kapat: () => void }) {
  const Ikon = m.ikon
  const yer = useLocation()
  const sorgulu = m.yol.includes('?')
  const etkinMi = (a: boolean) => (sorgulu ? yer.pathname + yer.search === m.yol : a && !(m.yol === '/satis' && yer.search.includes('kirilim=plasiyer')))
  if (!m.hazir)
    return (
      <span className="menu-oge pasif" title="Yakında">
        <Ikon size={17} /> <span>{m.ad.replace(' Raporları', '')}</span> <em>yakında</em>
      </span>
    )
  return (
    <NavLink to={m.yol} end={m.yol === '/'} className={({ isActive }) => 'menu-oge' + (etkinMi(isActive) ? ' etkin' : '')} onClick={kapat}>
      <Ikon size={17} /> <span>{m.yol === '/' ? m.ad : m.ad.replace(' Raporları', '')}</span>
    </NavLink>
  )
}

/** Menünün altındaki firma kutusu: tıklanınca kullanıcının girebildiği firmalar (yıla göre). Seçim yeni token alır ve ana sayfaya döner. */
function FirmaSecici() {
  const { ben, firmaDegistir } = useOturum()
  const [acik, setAcik] = useState(false)
  const [bekle, setBekle] = useState<number | null>(null)
  const [hata, setHata] = useState<string | null>(null)
  const kap = useRef<HTMLDivElement>(null)
  const liste = useFirmalarim(acik)
  const git = useNavigate()

  useEffect(() => {
    if (!acik) return
    const dis = (e: MouseEvent) => { if (kap.current && !kap.current.contains(e.target as Node)) setAcik(false) }
    const esc = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setAcik(false) }
    document.addEventListener('mousedown', dis); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', dis); document.removeEventListener('keydown', esc) }
  }, [acik])

  const sec = async (id: number) => {
    if (id === ben?.firma.id) { setAcik(false); return }
    setBekle(id); setHata(null)
    try { await firmaDegistir(id); setAcik(false); git('/') } catch (e) { setHata(e instanceof Error ? e.message : 'Firma değiştirilemedi.') } finally { setBekle(null) }
  }
  const yillar = [...new Set((liste.data ?? []).map(f => f.yil))]

  return (
    <div className="firma-secici" ref={kap}>
      {acik && (
        <div className="firma-liste" role="listbox" aria-label="Firma ve yıl">
          {liste.isPending && <div className="soluk"><Loader2 className="donen" size={14} /> Yükleniyor…</div>}
          {yillar.map(y => (
            <div key={y}>
              <div className="firma-yil">{y}</div>
              {liste.data!.filter(f => f.yil === y).map(f => (
                <button key={f.id} role="option" aria-selected={f.id === ben?.firma.id} className={'firma-secenek' + (f.id === ben?.firma.id ? ' secili' : '')} onClick={() => sec(f.id)} disabled={bekle != null}>
                  <span>{f.ad}</span>
                  {bekle === f.id ? <Loader2 className="donen" size={14} /> : f.id === ben?.firma.id && <Check size={14} />}
                </button>
              ))}
            </div>
          ))}
          {hata && <div className="hata">{hata}</div>}
        </div>
      )}
      <button className="firma-kutu" onClick={() => setAcik(a => !a)} aria-expanded={acik} title="Firma / yıl değiştir">
        <Building2 size={16} className="soluk" />
        <span className="firma-metin">
          <span className="firma-ad">{ben?.firma.ad ?? `Firma ${ben?.firma.id ?? ''}`}</span>
          <span className="soluk">{ben?.firma.yil} mali yılı</span>
        </span>
        <ChevronsUpDown size={14} className="soluk" />
      </button>
    </div>
  )
}

export function Yerlesim() {
  const { ben, cik, yetki } = useOturum()
  const { tema, degistir } = useTema()
  const [menuAcik, setMenuAcik] = useState(false)
  const [raporAcik, setRaporAcik] = useState(true)
  const [ara, setAra] = useState('')
  const git = useNavigate()
  const yer = useLocation()
  useEffect(() => setMenuAcik(false), [yer.pathname])

  const gorunen = raporlar.filter(m => !m.yetki || yetki(m.yetki) || !m.hazir)
  const ad = ben?.kullanici.ad ?? ''
  const basHarf = ad.split(/\s+/).map(s => s[0]).join('').slice(0, 2).toLocaleUpperCase('tr-TR')

  const aramaGonder = (e: FormEvent) => {
    e.preventDefault()
    if (ara.trim()) git(`/stok?ara=${encodeURIComponent(ara.trim())}`)
  }

  return (
    <div className={'uygulama' + (menuAcik ? ' menu-acik' : '')}>
      <aside className="yan-menu">
        <div className="logo">
          <span className="logo-ikon"><BarChart3 size={18} /></span>
          <strong>Verim Rapor</strong>
          <button className="ikon-dugme mobil" onClick={() => setMenuAcik(false)} aria-label="Menüyü kapat"><X size={18} /></button>
        </div>
        <nav>
          <MenuOgesi m={anaSayfa} kapat={() => setMenuAcik(false)} />
          <button className="menu-grup" onClick={() => setRaporAcik(a => !a)} aria-expanded={raporAcik}>
            <span>Raporlar</span> <ChevronDown size={16} className={raporAcik ? '' : 'kapali'} />
          </button>
          {raporAcik && gorunen.map(m => <MenuOgesi key={m.yol} m={m} kapat={() => setMenuAcik(false)} />)}
        </nav>
        <FirmaSecici />
      </aside>
      <div className="perde" onClick={() => setMenuAcik(false)} />

      <div className="ana">
        <header className="ust-cubuk">
          <button className="ikon-dugme" onClick={() => setMenuAcik(a => !a)} aria-label="Menü"><Menu size={20} /></button>
          <form className="arama" onSubmit={aramaGonder} role="search">
            <Search size={16} className="soluk" />
            <input value={ara} onChange={e => setAra(e.target.value)} placeholder="Stok kodu, adı ya da barkod…" aria-label="Ara" />
          </form>
          <div className="ust-sag">
            <button className="ikon-dugme" onClick={degistir} aria-label={tema === 'koyu' ? 'Açık tema' : 'Koyu tema'} title={tema === 'koyu' ? 'Açık tema' : 'Koyu tema'}>
              {tema === 'koyu' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="kullanici">
              <span className="avatar">{basHarf}</span>
              <span className="kullanici-ad">{ad}</span>
            </div>
            <button className="ikon-dugme" onClick={cik} aria-label="Çıkış" title="Çıkış"><LogOut size={18} /></button>
          </div>
        </header>
        <main className="icerik">
          <div className="yalniz-yazdir yazdir-baslik">
            <strong>{ben?.firma.ad}</strong> · {ben?.firma.yil} mali yılı · Yazdıran: {ben?.kullanici.ad} · {new Date().toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}
          </div>
          <Outlet key={ben?.firma.id} />
        </main>
      </div>
    </div>
  )
}
