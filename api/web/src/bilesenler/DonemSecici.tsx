// Dönem seçici: Bugün / Bu hafta / Bu ay / Bu yıl + tarih aralığı. bit dahil gün; API'ye ertesi gün gönderilir.
import { CalendarDays } from 'lucide-react'
import { isoGun, tarih } from '../bicim'

export type Donem = { bas: string; bit: string; hazir?: string }

const gunEkle = (s: string, n: number) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return isoGun(d) }

/** Firma yılı dışına taşmasın: bugün yıl içindeyse bugün, değilse yıl sonu. */
export function hazirDonem(ad: string, yil: number): Donem {
  const bugun = new Date()
  const ref = bugun.getFullYear() === yil ? bugun : new Date(yil, 11, 31)
  const g = isoGun(ref)
  if (ad === 'bugun') return { bas: g, bit: g, hazir: ad }
  if (ad === 'hafta') { const d = new Date(ref); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return { bas: isoGun(d), bit: g, hazir: ad } }
  if (ad === 'ay') return { bas: isoGun(new Date(ref.getFullYear(), ref.getMonth(), 1)), bit: g, hazir: ad }
  return { bas: `${yil}-01-01`, bit: g, hazir: 'yil' }
}

export const apiDonem = (d: Donem) => ({ bas: d.bas, bit: gunEkle(d.bit, 1) })

const secenekler = [['bugun', 'Bugün'], ['hafta', 'Bu Hafta'], ['ay', 'Bu Ay'], ['yil', 'Bu Yıl']] as const

export function DonemSecici({ donem, yil, degisti }: { donem: Donem; yil: number; degisti: (d: Donem) => void }) {
  return (
    <div className="donem">
      <CalendarDays size={18} className="soluk" />
      {secenekler.map(([k, ad]) => (
        <button key={k} className={'secim' + (donem.hazir === k ? ' etkin' : '')} onClick={() => degisti(hazirDonem(k, yil))}>{ad}</button>
      ))}
      <span className="yalniz-yazdir">Dönem: {tarih(donem.bas)} – {tarih(donem.bit)}</span>
      <div className="tarih-araligi">
        <input type="date" value={donem.bas} min={`${yil}-01-01`} max={`${yil}-12-31`} onChange={e => e.target.value && degisti({ bas: e.target.value, bit: donem.bit })} aria-label="Başlangıç" />
        <span className="soluk">–</span>
        <input type="date" value={donem.bit} min={`${yil}-01-01`} max={`${yil}-12-31`} onChange={e => e.target.value && degisti({ bas: donem.bas, bit: e.target.value })} aria-label="Bitiş" />
      </div>
    </div>
  )
}
