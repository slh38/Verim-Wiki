import { BarChart3, ChevronDown, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router'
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
        <div className="firma-kutu">
          <div className="firma-ad">Firma {ben?.firma.id}</div>
          <div className="soluk">{ben?.firma.yil} mali yılı</div>
        </div>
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
          <Outlet />
        </main>
      </div>
    </div>
  )
}
