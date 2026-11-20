import type { ColDef } from 'ag-grid-community'
import { AlarmClock, ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight, Scale, Search } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useCariListesi, useCariOzet, useCariTanimlar, useYaslandirma } from '../api/sorgular'
import type { CariSatiri, Yaslandirma } from '../api/tipler'
import { cariTurleri, dovizli, kisa, para, sayi, tarih } from '../bicim'
import { Grafik } from '../bilesenler/Grafik'
import { Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const BOYUT = 100
export const kovalar = [['vadesiz', 'Vadesi gelmemiş'], ['g0_30', '0–30 gün'], ['g31_60', '31–60 gün'], ['g61_90', '61–90 gün'], ['g90', '90+ gün']] as const
export const kovaRenk = ['#94a3b8', '#f59e0b', '#f97316', '#ef4444', '#b91c1c']

export function CariRaporu() {
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const gorunum = url.get('gorunum') === 'vade' ? 'vade' : 'bakiye'
  const ozet = useCariOzet()
  const tanim = useCariTanimlar()
  const [aramaMetni, setAramaMetni] = useState(url.get('ara') ?? '')
  useEffect(() => sonRaporEkle(gorunum === 'vade' ? 'Cari Vade Analizi' : 'Cari Bakiye Raporu', gorunum === 'vade' ? '/cari?gorunum=vade' : '/cari'), [gorunum])

  const ayarla = (d: Record<string, string>) => {
    const y = new URLSearchParams(url)
    for (const [k, v] of Object.entries(d)) if (v) y.set(k, v); else y.delete(k)
    if (!('sayfa' in d)) y.delete('sayfa')
    setUrl(y, { replace: true })
  }
  const ortak = { tur: url.get('tur') ?? '', grup: url.get('grup') ?? '', ara: url.get('ara') ?? '', sayfa: +(url.get('sayfa') ?? 1), boyut: BOYUT }
  const bakiyeSecim = url.get('bakiye') ?? 'bakiyeli'
  const liste = useCariListesi({ ...ortak, durum: url.get('durum') ?? '', bakiye: bakiyeSecim === 'tum' ? '' : bakiyeSecim, siralama: url.get('siralama') ?? 'bakiye' })
  const yas = useYaslandirma({ ...ortak, siralama: 'geciken' }, gorunum === 'vade')
  const aktif = gorunum === 'vade' ? yas : liste
  const toplam = aktif.data?.toplam ?? 0
  const sayfaSayisi = Math.max(1, Math.ceil(toplam / BOYUT))

  const tl = ozet.data?.dovizler.find(d => d.doviz === 'TL')
  const vt = ozet.data?.vadeToplami

  const bakiyeSutun = useMemo<ColDef<CariSatiri>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 150, pinned: 'left' },
    { field: 'ad', headerName: 'Ünvan', flex: 2, minWidth: 220 },
    { ...ikincil, field: 'tur', headerName: 'Tür', width: 120, valueFormatter: p => cariTurleri[p.value] ?? p.value ?? '' },
    { ...ikincil, field: 'grup', headerName: 'Grup', flex: 1 },
    { ...ikincil, field: 'il', headerName: 'İl', width: 110 },
    sayiSutun<CariSatiri>('borc', 'Borç', n => sayi(n), { width: 140 }),
    sayiSutun<CariSatiri>('alacak', 'Alacak', n => sayi(n), { width: 140 }),
    sayiSutun<CariSatiri>('bakiye', 'Bakiye', n => sayi(n), { width: 150, cellClass: 'kalin', valueFormatter: p => (p.data ? dovizli(p.data.bakiye, p.data.doviz) : '') }),
    { ...ikincil, headerName: 'B/A', width: 70, valueGetter: p => (!p.data ? '' : p.data.bakiye > 0.005 ? 'B' : p.data.bakiye < -0.005 ? 'A' : '') },
    { ...ikincil, field: 'sonIslem', headerName: 'Son işlem', width: 115, valueFormatter: p => tarih(p.value) },
  ], [])

  const vadeSutun = useMemo<ColDef<Yaslandirma>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 150, pinned: 'left' },
    { field: 'ad', headerName: 'Ünvan', flex: 2, minWidth: 220 },
    sayiSutun<Yaslandirma>('bakiye', 'Bakiye', sayi, { width: 140, cellClass: 'kalin' }),
    ...kovalar.map(([k, ad]) => sayiSutun<Yaslandirma>(k, ad, n => (n ? sayi(n) : ''), { width: 125 })),
    sayiSutun<Yaslandirma>('geciken', 'Gecikmiş', sayi, { width: 140, cellClass: 'kalin eksi-renk' }),
    sayiSutun<Yaslandirma>('enEskiGun', 'En eski (gün)', sayi, { width: 120 }),
    { field: 'doviz', headerName: 'Döviz', width: 80 },
  ], [])

  const ara = (e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }
  const vadeToplam = yas.data?.toplamlar.find(t => t.doviz === 'TL')

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Cari Raporları" aciklama="Bakiye cari dövizinde (Verim kartı = hareket toplamı). Satıra tıklayınca cari kartı ve ekstre açılır." />

      <div className="gostergeler">
        <Gosterge baslik="Alacaklarımız (borçlu cariler)" ikon={ArrowUpRight} renk="yesil" deger={tl ? para(tl.borcluToplam) : '–'} alt={tl ? `${sayi(tl.borcluSayisi)} cari` : ''} />
        <Gosterge baslik="Borçlarımız (alacaklı cariler)" ikon={ArrowDownLeft} renk="kirmizi" deger={tl ? para(tl.alacakliToplam) : '–'} alt={tl ? `${sayi(tl.alacakliSayisi)} cari` : ''} />
        <Gosterge baslik="Net" ikon={Scale} renk="mavi" deger={tl ? para(tl.borcluToplam - tl.alacakliToplam) : '–'} alt="TL cariler" />
        <Gosterge baslik="Vadesi Geçmiş Alacak" ikon={AlarmClock} renk="turuncu" deger={vt ? para(vt.geciken) : '–'}
          alt={vt && tl?.borcluToplam ? `alacağın %${sayi(+(100 * vt.geciken / tl.borcluToplam).toFixed(1))}'i · en eski ${sayi(vt.enEskiGun)} gün` : ''} />
      </div>
      {ozet.data && ozet.data.dovizler.length > 1 && (
        <p className="not soluk">Dövizli cariler: {ozet.data.dovizler.filter(d => d.doviz !== 'TL').map(d => `${d.doviz} alacak ${dovizli(d.borcluToplam, d.doviz)} / borç ${dovizli(d.alacakliToplam, d.doviz)}`).join(' · ')}</p>
      )}

      <div className="kart suzgec">
        <div className="segment" role="tablist">
          <button className={gorunum === 'bakiye' ? 'etkin' : ''} onClick={() => ayarla({ gorunum: '' })}>Bakiye listesi</button>
          <button className={gorunum === 'vade' ? 'etkin' : ''} onClick={() => ayarla({ gorunum: 'vade' })}>Vade analizi</button>
        </div>
        <form onSubmit={ara} className="arama genis">
          <Search size={16} className="soluk" />
          <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder="Cari kodu ya da ünvanı" aria-label="Ara" />
        </form>
        {gorunum === 'bakiye' && (
          <select value={url.get('bakiye') ?? 'bakiyeli'} onChange={e => ayarla({ bakiye: e.target.value === 'bakiyeli' ? '' : e.target.value || 'tum' })} aria-label="Bakiye">
            <option value="bakiyeli">Bakiyeli</option><option value="borclu">Borçlu (alacağımız)</option><option value="alacakli">Alacaklı (borcumuz)</option><option value="sifir">Bakiyesi sıfır</option><option value="tum">Tümü</option>
          </select>
        )}
        <select value={ortak.tur} onChange={e => ayarla({ tur: e.target.value })} aria-label="Tür">
          <option value="">Bütün türler</option>
          {Object.entries(cariTurleri).map(([k, a]) => <option key={k} value={k}>{a}</option>)}
        </select>
        {(tanim.data?.gruplar.length ?? 0) > 0 && (
          <select value={ortak.grup} onChange={e => ayarla({ grup: e.target.value })} aria-label="Grup">
            <option value="">Bütün gruplar</option>
            {tanim.data!.gruplar.map(g => <option key={g.id} value={g.id}>{g.ad ?? '#' + g.id} ({sayi(g.cari)})</option>)}
          </select>
        )}
      </div>

      {gorunum === 'vade' && (
        <Kart baslik="Vade dağılımı (TL)">
          {yas.isPending ? <Yukleniyor /> : vadeToplam ? (
            <Grafik yukseklik={220} secenek={r => ({
              grid: { left: 8, right: 16, top: 8, bottom: 8, containLabel: true },
              tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => para(v as number) },
              xAxis: { type: 'category', data: kovalar.map(k => k[1]), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
              yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
              series: [{ type: 'bar', barMaxWidth: 60, label: { show: true, position: 'top', color: r.metin, formatter: (p: { value: number }) => '₺' + kisa(p.value) },
                data: kovalar.map(([k], i) => ({ value: vadeToplam[k], itemStyle: { color: kovaRenk[i], borderRadius: [6, 6, 0, 0] } })) }],
            })} />
          ) : <p className="soluk">Açık borç yok.</p>}
        </Kart>
      )}

      {aktif.isError && <Hata hata={aktif.error} />}
      {gorunum === 'bakiye'
        ? <Tablo satirlar={liste.data?.kayitlar} sutunlar={bakiyeSutun} yukleniyor={liste.isFetching} yukseklik="calc(100vh - 360px)" onSatir={r => git(`/cari/${r.id}`)} />
        : <Tablo satirlar={yas.data?.cariler} sutunlar={vadeSutun} yukleniyor={yas.isFetching} yukseklik={520} onSatir={r => git(`/cari/${r.cariId}`)} />}
      <div className="sayfalama">
        <span className="soluk">{sayi(toplam)} cari</span>
        <button className="ikon-dugme" disabled={ortak.sayfa <= 1} onClick={() => ayarla({ sayfa: String(ortak.sayfa - 1) })} aria-label="Önceki"><ChevronLeft size={18} /></button>
        <span>{ortak.sayfa} / {sayfaSayisi}</span>
        <button className="ikon-dugme" disabled={ortak.sayfa >= sayfaSayisi} onClick={() => ayarla({ sayfa: String(ortak.sayfa + 1) })} aria-label="Sonraki"><ChevronRight size={18} /></button>
      </div>
      {gorunum === 'vade' && yas.data && <p className="not soluk">{yas.data.not}</p>}
    </div>
  )
}
