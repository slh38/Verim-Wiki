import { BarChart3, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useOturum } from '../uygulama/oturum'

const yerel = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)

export function Giris() {
  const { gir, gelistirmeGiris } = useOturum()
  const [kullanici, setKullanici] = useState('')
  const [parola, setParola] = useState('')
  const [hata, setHata] = useState<string | null>(null)
  const [bekle, setBekle] = useState(false)
  const [gid, setGid] = useState(1)

  const calistir = async (is: () => Promise<void>) => {
    setHata(null); setBekle(true)
    try { await is() } catch (e) { setHata(String(e)) } finally { setBekle(false); setParola('') }
  }
  const gonder = (e: FormEvent) => { e.preventDefault(); calistir(() => gir(kullanici, parola)) }

  return (
    <div className="giris">
      <form className="kart giris-kart" onSubmit={gonder}>
        <div className="logo buyuk"><span className="logo-ikon"><BarChart3 size={20} /></span><strong>Verim Rapor</strong></div>
        <p className="soluk">Verim kullanıcı adınız ve parolanızla girin.</p>
        <label>Kullanıcı adı<input value={kullanici} onChange={e => setKullanici(e.target.value)} autoComplete="username" required autoFocus /></label>
        <label>Parola<input type="password" value={parola} onChange={e => setParola(e.target.value)} autoComplete="current-password" required /></label>
        <button className="dugme birincil" disabled={bekle}>{bekle && <Loader2 className="donen" size={16} />} Giriş</button>
        {hata && <p className="hata" role="alert">{hata}</p>}
        {yerel && (
          <details className="gelistirme">
            <summary>Geliştirme girişi (yalnız bu bilgisayar)</summary>
            <div className="satir">
              <label>Kullanıcı ID<input type="number" min={1} value={gid} onChange={e => setGid(+e.target.value)} /></label>
              <button type="button" className="dugme" onClick={() => calistir(() => gelistirmeGiris(gid))}>Parolasız gir</button>
            </div>
          </details>
        )}
      </form>
    </div>
  )
}
