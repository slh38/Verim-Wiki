// Küçük ortak parçalar: kart, gösterge kartı, durum kutuları, sayfa başlığı.
import type { LucideIcon } from 'lucide-react'
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Loader2, Printer } from 'lucide-react'
import type { ReactNode } from 'react'
import { ApiHatasi } from '../api/istemci'
import { islemAdi, islemRengi, yuzde } from '../bicim'

export function Kart({ baslik, sag, children, className = '' }: { baslik?: ReactNode; sag?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={'kart ' + className}>
      {(baslik || sag) && (
        <header className="kart-baslik">
          <h3>{baslik}</h3>
          {sag}
        </header>
      )}
      {children}
    </section>
  )
}

export function SayfaBasligi({ baslik, aciklama, sag }: { baslik: string; aciklama?: string; sag?: ReactNode }) {
  return (
    <div className="sayfa-baslik">
      <div>
        <h1>{baslik}</h1>
        {aciklama && <p className="soluk">{aciklama}</p>}
      </div>
      {sag}
    </div>
  )
}

type GostergeProps = {
  baslik: string
  deger: string
  ikon: LucideIcon
  renk: 'mavi' | 'mor' | 'yesil' | 'turuncu' | 'kirmizi'
  degisim?: number | null
  alt?: string
  /** true: artış kötü (ör. maliyet). */
  ters?: boolean
}

export function Gosterge({ baslik, deger, ikon: Ikon, renk, degisim, alt, ters }: GostergeProps) {
  const iyi = degisim == null ? null : (degisim >= 0) !== !!ters
  return (
    <div className="kart gosterge">
      <div className={'gosterge-ikon ' + renk}><Ikon size={20} /></div>
      <div className="gosterge-icerik">
        <div className="gosterge-baslik">{baslik}</div>
        <div className="gosterge-deger">{deger}</div>
        {degisim != null ? (
          <div className={'gosterge-degisim ' + (iyi ? 'iyi' : 'kotu')}>
            {degisim >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {yuzde(degisim)} <span className="soluk">{alt ?? 'önceki döneme göre'}</span>
          </div>
        ) : (
          alt && <div className="gosterge-degisim soluk">{alt}</div>
        )}
      </div>
    </div>
  )
}

export function Yukleniyor({ metin = 'Yükleniyor…' }: { metin?: string }) {
  return <div className="durum"><Loader2 className="donen" size={18} /> {metin}</div>
}

export function Hata({ hata }: { hata: unknown }) {
  const h = hata instanceof ApiHatasi ? hata : null
  if (h?.durum === 403) return <div className="durum soluk">Bu bölüm için yetkiniz yok.</div>
  return (
    <div className="durum hata">
      <AlertTriangle size={18} /> {h ? h.message : 'Beklenmeyen hata.'}
      {h?.kayitNo && <span className="soluk"> Kayıt no: {h.kayitNo}</span>}
    </div>
  )
}

export function Bos({ metin }: { metin: string }) {
  return <div className="durum soluk">{metin}</div>
}

/** İşlem türü rozeti: kodun rengi `islemRengi` ile, metin verilmezse `islemAdi`'ndan. */
export function IslemRozeti({ kod, metin }: { kod: string | null | undefined; metin?: string | null }) {
  const yazi = metin ?? islemAdi[kod ?? ''] ?? kod ?? ''
  if (!yazi) return null
  return <span className={'rozet ' + islemRengi(kod)} title={yazi}>{yazi}</span>
}

/** A4 yazdırma: menü, düğmeler ve süzgeçler gizlenir; tablolar bütün satırlarıyla basılır (Tablo, yazdırma anında sayfalamayı kapatır). */
export function YazdirDugmesi() {
  return <button type="button" className="dugme kucuk" onClick={() => window.print()} title="A4 yazdır ya da PDF olarak kaydet"><Printer size={14} /> Yazdır</button>
}
