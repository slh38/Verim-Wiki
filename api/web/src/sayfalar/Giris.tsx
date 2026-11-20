import { BarChart3, Building2, CalendarDays, Eye, EyeOff, Factory, FileText, Loader2, LockKeyhole, ShieldCheck, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent, type KeyboardEvent } from 'react'
import { ApiHatasi } from '../api/istemci'
import { useGirisBilgisi } from '../api/sorgular'
import { tercih, useOturum } from '../uygulama/oturum'

/** Giriş: önce mali yıl ve firma, sonra Verim kullanıcı adı ve parolası. */
export function Giris() {
  const { gir, gelistirmeGiris } = useOturum()
  const bilgi = useGirisBilgisi()
  const firmalar = useMemo(() => bilgi.data?.firmalar ?? [], [bilgi.data])
  const yillar = useMemo(() => [...new Set(firmalar.map(f => f.yil))].sort((a, b) => b - a), [firmalar])

  const [yil, setYil] = useState<number | null>(null)
  const [firma, setFirma] = useState<number | null>(null)
  const [kullanici, setKullanici] = useState(() => tercih.oku('kullanici') ?? '')
  const [hatirla, setHatirla] = useState(() => !!tercih.oku('kullanici'))
  const [parola, setParola] = useState('')
  const [goster, setGoster] = useState(false)
  const [buyukHarf, setBuyukHarf] = useState(false)
  const [hata, setHata] = useState<string | null>(null)
  const [bekle, setBekle] = useState(false)
  const [gid, setGid] = useState(1)

  // Liste gelince son seçilen firmayı (yoksa en yeni yılın ilk firmasını) seç.
  useEffect(() => {
    if (!firmalar.length || firma != null) return
    const son = Number(tercih.oku('firma'))
    const f = firmalar.find(x => x.id === son) ?? firmalar[0]
    setYil(f.yil); setFirma(f.id)
  }, [firmalar, firma])

  const yilFirmalari = firmalar.filter(f => f.yil === yil)
  const yilSec = (y: number) => { setYil(y); setFirma(firmalar.find(f => f.yil === y)?.id ?? null) }

  const calistir = async (is: () => Promise<void>) => {
    setHata(null); setBekle(true)
    try { await is() } catch (e) {
      setHata(e instanceof ApiHatasi ? (e.durum === 429 ? 'Çok fazla deneme. Bir dakika sonra tekrar deneyin.' : e.message) : 'Sunucuya ulaşılamadı.')
    } finally { setBekle(false); setParola('') }
  }
  const gonder = (e: FormEvent) => {
    e.preventDefault()
    tercih.yaz('kullanici', hatirla ? kullanici.trim() : null)
    calistir(() => gir(kullanici, parola, firma ?? undefined))
  }
  const capsKontrol = (e: KeyboardEvent) => setBuyukHarf(e.getModifierState?.('CapsLock') ?? false)

  return (
    <div className="giris">
      <div className="giris-kap">
        <section className="giris-tanitim">
          <div className="logo buyuk acik"><span className="logo-ikon"><BarChart3 size={20} /></span><strong>Verim Rapor</strong></div>
          <h1>İşletmenizin raporları tek ekranda</h1>
          <p>Verim ERP verileriniz üzerinde anlık stok, satış, cari, kasa ve üretim raporları.</p>
          <ul>
            <li><FileText size={16} /> Fatura, sipariş ve stok hareketleri</li>
            <li><Wallet size={16} /> Kasa, banka ve çek takibi</li>
            <li><Factory size={16} /> Üretim emirleri ve aşamalar</li>
            <li><ShieldCheck size={16} /> Verim kullanıcı yetkileriyle</li>
          </ul>
        </section>

        <form className="kart giris-kart" onSubmit={gonder}>
          <div className="logo buyuk mobil-logo"><span className="logo-ikon"><BarChart3 size={20} /></span><strong>Verim Rapor</strong></div>
          <div>
            <h2>Giriş</h2>
            <p className="soluk">Verim kullanıcı adınız ve parolanızla girin.</p>
          </div>

          {bilgi.isPending ? <p className="soluk"><Loader2 className="donen" size={14} /> Firmalar yükleniyor…</p>
            : firmalar.length > 0 && (
              <>
                <div className="alan">
                  <span className="alan-baslik"><CalendarDays size={14} /> Mali yıl</span>
                  <div className="yil-secici" role="radiogroup" aria-label="Mali yıl">
                    {yillar.map(y => (
                      <button type="button" key={y} role="radio" aria-checked={y === yil} className={y === yil ? 'secili' : ''} onClick={() => yilSec(y)}>{y}</button>
                    ))}
                  </div>
                </div>
                <label className="alan">
                  <span className="alan-baslik"><Building2 size={14} /> Firma</span>
                  <select value={firma ?? ''} onChange={e => setFirma(Number(e.target.value))} required>
                    {yilFirmalari.map(f => <option key={f.id} value={f.id}>{f.ad}</option>)}
                  </select>
                </label>
              </>
            )}

          <label className="alan">
            <span className="alan-baslik">Kullanıcı adı</span>
            <input value={kullanici} onChange={e => setKullanici(e.target.value)} autoComplete="username" required autoFocus={!kullanici} />
          </label>
          <label className="alan">
            <span className="alan-baslik"><LockKeyhole size={14} /> Parola</span>
            <span className="parola-kutu">
              <input type={goster ? 'text' : 'password'} value={parola} onChange={e => setParola(e.target.value)} onKeyUp={capsKontrol} onKeyDown={capsKontrol}
                autoComplete="current-password" required autoFocus={!!kullanici} />
              <button type="button" className="ikon-dugme" onClick={() => setGoster(g => !g)} aria-label={goster ? 'Parolayı gizle' : 'Parolayı göster'} title={goster ? 'Gizle' : 'Göster'}>
                {goster ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </span>
            {buyukHarf && <span className="uyari-yazi">Büyük harf kilidi açık.</span>}
          </label>
          <label className="onay"><input type="checkbox" checked={hatirla} onChange={e => setHatirla(e.target.checked)} /> Kullanıcı adımı hatırla</label>

          <button className="dugme birincil genis" disabled={bekle}>{bekle && <Loader2 className="donen" size={16} />} Giriş yap</button>
          {hata && <p className="hata" role="alert">{hata}</p>}
          {bilgi.isError && <p className="hata" role="alert">Sunucuya ulaşılamıyor. Bağlantıyı kontrol edin.</p>}

          {bilgi.data?.gelistirme && (
            <details className="gelistirme">
              <summary>Geliştirme girişi (yalnız bu bilgisayar)</summary>
              <div className="satir">
                <label>Kullanıcı ID<input type="number" min={1} value={gid} onChange={e => setGid(+e.target.value)} /></label>
                <button type="button" className="dugme" onClick={() => calistir(() => gelistirmeGiris(gid, firma ?? undefined))}>Parolasız gir</button>
              </div>
            </details>
          )}
        </form>
      </div>
    </div>
  )
}
