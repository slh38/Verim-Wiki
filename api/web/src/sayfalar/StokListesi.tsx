import type { ColDef } from 'ag-grid-community'
import { ChevronLeft, ChevronRight, Scale, Search } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useOzellikler, useStokListesi, useTanimlar } from '../api/sorgular'
import type { StokSatiri } from '../api/tipler'
import { sayi } from '../bicim'
import { Hata, SayfaBasligi } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const BOYUT = 200

export function StokListesi() {
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const { ben } = useOturum()
  const tanim = useTanimlar()
  const oz = useOzellikler()
  const [aramaMetni, setAramaMetni] = useState(url.get('ara') ?? '')
  useEffect(() => setAramaMetni(url.get('ara') ?? ''), [url])
  useEffect(() => sonRaporEkle('Stok Durum Raporu', '/stok'), [])

  const s = {
    ara: url.get('ara') ?? '', durum: url.get('durum') ?? 'Aktif', grup: url.get('grup') ?? '', marka: url.get('marka') ?? '',
    kategori: url.get('kategori') ?? '', stoklu: url.get('stoklu') ?? '', sayfa: +(url.get('sayfa') ?? 1), boyut: BOYUT,
  }
  const q = useStokListesi(s)
  const ayarla = (k: string, v: string) => {
    const y = new URLSearchParams(url)
    if (v) y.set(k, v); else y.delete(k)
    if (k !== 'sayfa') y.delete('sayfa')
    if (k === 'durum' && !v) y.set('durum', '')
    setUrl(y, { replace: true })
  }
  const ara = (e: FormEvent) => { e.preventDefault(); ayarla('ara', aramaMetni.trim()) }

  // Yalnız bu sayfada miktarı olan depoların sütunu gösterilir.
  const depolar = (tanim.data?.depolar ?? []).filter(d => q.data?.kayitlar.some(k => k.depolar?.some(x => x.depoId === d.id)))
  const cokDepo = (oz.data?.hareketliDepo ?? 0) > 1
  const sutunlar = useMemo<ColDef<StokSatiri>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 110, pinned: 'left' },
    { field: 'ad', headerName: 'Ad', flex: 2, minWidth: 260 },
    { ...ikincil, field: 'grup', headerName: 'Grup', flex: 1 },
    { ...ikincil, field: 'marka', headerName: 'Marka', flex: 1 },
    { ...ikincil, field: 'kategori', headerName: 'Kategori', flex: 1, hide: (oz.data?.kategoriliKart ?? 0) === 0 },
    { ...ikincil, field: 'durum', headerName: 'Durum', width: 100, cellRenderer: (p: { value: string }) => <span className={'rozet ' + (p.value === 'Pasif' ? 'gri' : 'yesil')}>{p.value}</span> },
    ...(cokDepo ? depolar.map(d => sayiSutun<StokSatiri>('', d.ad ?? `Depo ${d.id}`, sayi, {
      colId: 'depo' + d.id, field: undefined, width: 110,
      valueGetter: p => p.data?.depolar?.find(x => x.depoId === d.id)?.mevcut ?? null,
    })) : []),
    sayiSutun<StokSatiri>('mevcut', 'Mevcut', sayi, { width: 110, cellClass: 'kalin' }),
    sayiSutun<StokSatiri>('satilabilir', 'Satılabilir', sayi, { width: 115 }),
    { ...ikincil, field: 'birim', headerName: 'Birim', width: 90 },
  ], [depolar.map(d => d.id).join(), cokDepo, oz.data]) // eslint-disable-line

  const toplamSayfa = Math.max(1, Math.ceil((q.data?.toplam ?? 0) / BOYUT))
  const secim = (ad: string, k: string, liste: { id: number; ad: string | null }[] | undefined, tum: string) =>
    (liste?.length ?? 0) > 0 && (
      <select value={s[k as keyof typeof s] as string} onChange={e => ayarla(k, e.target.value)} aria-label={ad}>
        <option value="">{tum}</option>
        {liste!.map(t => <option key={t.id} value={t.id}>{t.ad ?? '#' + t.id}</option>)}
      </select>
    )

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Stok Raporları" aciklama="Stok durumu, depo bazlı miktar ve satılabilir miktar. Satıra tıklayınca stok kartı açılır."
        sag={ben?.maliyetGorur && <button className="dugme" onClick={() => git('/stok/kontrol')}><Scale size={16} /> Birim kontrolü</button>} />
      <div className="kart suzgec">
        <form onSubmit={ara} className="arama genis">
          <Search size={16} className="soluk" />
          <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder="Kod, ad ya da barkod" aria-label="Ara" />
        </form>
        <select value={s.durum} onChange={e => ayarla('durum', e.target.value)} aria-label="Durum">
          <option value="Aktif">Aktif</option><option value="Pasif">Pasif</option><option value="">Tümü</option>
        </select>
        {secim('Grup', 'grup', tanim.data?.gruplar, 'Bütün gruplar')}
        {secim('Marka', 'marka', tanim.data?.markalar, 'Bütün markalar')}
        {secim('Kategori', 'kategori', tanim.data?.kategoriler, 'Bütün kategoriler')}
        <select value={s.stoklu} onChange={e => ayarla('stoklu', e.target.value)} aria-label="Stok durumu">
          <option value="">Stoklu + stoksuz</option><option value="true">Yalnız stoklu</option><option value="false">Stoksuz / eksi</option>
        </select>
      </div>
      {q.isError && <Hata hata={q.error} />}
      <Tablo satirlar={q.data?.kayitlar} sutunlar={sutunlar} yukleniyor={q.isFetching} yukseklik="calc(100vh - 300px)" onSatir={r => git(`/stok/${r.id}`)} />
      <div className="sayfalama">
        <span className="soluk">{sayi(q.data?.toplam ?? 0)} stok</span>
        <button className="ikon-dugme" disabled={s.sayfa <= 1} onClick={() => ayarla('sayfa', String(s.sayfa - 1))} aria-label="Önceki"><ChevronLeft size={18} /></button>
        <span>{s.sayfa} / {toplamSayfa}</span>
        <button className="ikon-dugme" disabled={s.sayfa >= toplamSayfa} onClick={() => ayarla('sayfa', String(s.sayfa + 1))} aria-label="Sonraki"><ChevronRight size={18} /></button>
      </div>
    </div>
  )
}
