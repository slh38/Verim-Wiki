import type { ColDef } from 'ag-grid-community'
import { Banknote, Hash, Receipt } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useSatis, useTanimlar } from '../api/sorgular'
import type { SatisSatiri } from '../api/tipler'
import { ayEtiketi, isoGun, kisa, para, sayi, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const kirilimlar = [['ay', 'Ay'], ['gun', 'Gün'], ['stok', 'Stok'], ['grup', 'Grup'], ['marka', 'Marka'], ['kategori', 'Kategori'], ['depo', 'Depo'], ['sube', 'Şube'], ['cari', 'Müşteri'], ['carigrubu', 'Cari grubu'], ['plasiyer', 'Plasiyer']] as const

export function SatisRaporu() {
  const { ben } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const tanim = useTanimlar()
  useEffect(() => sonRaporEkle('Satış Raporu', '/satis'), [])

  // ?ay=2026-03 → o ayın günleri (paneldeki grafikten gelir)
  const ay = url.get('ay')
  const varsayilan = ay
    ? { bas: `${ay}-01`, bit: isoGun(new Date(+ay.slice(0, 4), +ay.slice(5, 7), 0)) }
    : hazirDonem('yil', yil)
  const donem: Donem = { bas: url.get('bas') ?? varsayilan.bas, bit: url.get('bit') ?? varsayilan.bit, hazir: url.get('bas') ? undefined : ay ? undefined : 'yil' }
  const kirilim = url.get('kirilim') ?? (ay ? 'gun' : 'ay')
  const olcu = url.get('olcu') === 'miktar' ? 'miktar' : 'tutar'
  const zaman = kirilim === 'ay' || kirilim === 'gun'
  const s = { ...apiDonem(donem), kirilim, grup: url.get('grup') ?? '', marka: url.get('marka') ?? '', kategori: url.get('kategori') ?? '', cari: url.get('cari') ?? '', ilk: zaman ? 5000 : +(url.get('ilk') ?? 20), siralama: olcu }
  const q = useSatis(s)

  const ayarla = (d: Record<string, string>) => {
    const y = new URLSearchParams(url)
    for (const [k, v] of Object.entries(d)) if (v) y.set(k, v); else y.delete(k)
    setUrl(y, { replace: true })
  }
  const donemDegisti = (d: Donem) => ayarla({ bas: d.bas, bit: d.bit, ay: '' })

  const ad = (r: SatisSatiri) => (kirilim === 'ay' ? ayEtiketi(r.anahtar ?? '') : kirilim === 'gun' ? tarih(r.anahtar) : r.ad ?? '(tanımsız)')
  const satirlar = q.data?.satirlar ?? []
  const toplam = olcu === 'tutar' ? q.data?.toplamTutar ?? 0 : q.data?.toplamMiktar ?? 0

  const sutunlar = useMemo<ColDef<SatisSatiri>[]>(() => [
    { headerName: kirilimlar.find(k => k[0] === kirilim)?.[1] ?? '', flex: 2, minWidth: 220, valueGetter: p => (p.data ? ad(p.data) : '') },
    sayiSutun<SatisSatiri>('miktar', 'Miktar', sayi, { width: 120 }),
    sayiSutun<SatisSatiri>('tutar', 'Tutar (KDV hariç)', para, { width: 170 }),
    sayiSutun<SatisSatiri>('', 'Pay', n => '%' + sayi(+n.toFixed(1)), { colId: 'pay', field: undefined, width: 100, valueGetter: p => (p.data && toplam ? (100 * p.data[olcu]) / toplam : null) }),
    sayiSutun<SatisSatiri>('satir', 'Satır', sayi, { width: 100 }),
  ], [kirilim, olcu, toplam]) // eslint-disable-line

  const tikla = (i: number) => {
    const r = satirlar[i]
    if (!r?.anahtar) return
    if (kirilim === 'stok') git(`/stok/${r.anahtar}`)
    else if (kirilim === 'cari') git(`/cari/${r.anahtar}`)
    else if (kirilim === 'ay') ayarla({ ay: r.anahtar, kirilim: 'gun', bas: '', bit: '' })
    else if (kirilim === 'grup' || kirilim === 'marka' || kirilim === 'kategori') ayarla({ [kirilim]: r.anahtar, kirilim: 'stok' })
  }

  const secim = (k: 'grup' | 'marka' | 'kategori', liste: { id: number; ad: string | null }[] | undefined, tum: string) =>
    (liste?.length ?? 0) > 0 && (
      <select value={url.get(k) ?? ''} onChange={e => ayarla({ [k]: e.target.value })} aria-label={tum}>
        <option value="">{tum}</option>
        {liste!.map(t => <option key={t.id} value={t.id}>{t.ad ?? '#' + t.id}</option>)}
      </select>
    )

  const gorunen = zaman ? satirlar : satirlar.slice(0, 25)
  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Satış Raporları" aciklama="Grafikte bir aya tıklayınca günlerine, gruba tıklayınca stoklarına, stoka tıklayınca kartına inilir." />
      <DonemSecici donem={donem} yil={yil} degisti={donemDegisti} />

      <div className="kart suzgec">
        <div className="segment" role="tablist" aria-label="Kırılım">
          {kirilimlar.map(([k, a]) => <button key={k} className={kirilim === k ? 'etkin' : ''} onClick={() => ayarla({ kirilim: k })}>{a}</button>)}
        </div>
        {secim('grup', tanim.data?.gruplar, 'Bütün gruplar')}
        {secim('marka', tanim.data?.markalar, 'Bütün markalar')}
        {secim('kategori', tanim.data?.kategoriler, 'Bütün kategoriler')}
        <div className="segment">
          <button className={olcu === 'tutar' ? 'etkin' : ''} onClick={() => ayarla({ olcu: 'tutar' })}>Tutar</button>
          <button className={olcu === 'miktar' ? 'etkin' : ''} onClick={() => ayarla({ olcu: 'miktar' })}>Miktar</button>
        </div>
        {!zaman && (
          <select value={String(s.ilk)} onChange={e => ayarla({ ilk: e.target.value })} aria-label="Kaç kayıt">
            {[10, 20, 50, 100, 500].map(n => <option key={n} value={n}>İlk {n}</option>)}
          </select>
        )}
      </div>

      {url.get('cari') && <p className="uyari">Tek cari süzülüyor. <button className="baglanti" onClick={() => ayarla({ cari: '' })}>Süzgeci kaldır</button></p>}
      {q.isError && <Hata hata={q.error} />}
      <div className="gostergeler uclu">
        <Gosterge baslik="Satış Tutarı (KDV hariç)" ikon={Banknote} renk="yesil" deger={q.data ? para(q.data.toplamTutar) : '–'} alt={q.data ? `${tarih(q.data.bas)} – ${tarih(new Date(Date.parse(q.data.bit) - 864e5))}` : ''} />
        <Gosterge baslik="Satış Miktarı" ikon={Hash} renk="mavi" deger={q.data ? sayi(q.data.toplamMiktar) : '–'} alt="Satış − iade" />
        <Gosterge baslik="Fatura Satırı" ikon={Receipt} renk="mor" deger={q.data ? sayi(q.data.toplamSatir) : '–'} alt="İptal faturalar hariç" />
      </div>

      <Kart baslik={zaman ? (kirilim === 'ay' ? 'Aylara göre satış' : 'Günlere göre satış') : `En çok satan ${gorunen.length} (${olcu})`}>
        {q.isPending ? <Yukleniyor /> : gorunen.length ? (
          <Grafik
            yukseklik={zaman ? 300 : Math.max(240, gorunen.length * 28)}
            onTikla={e => tikla(e.dataIndex)}
            secenek={r => zaman ? {
              grid: { left: 8, right: 8, top: 16, bottom: 4, containLabel: true },
              tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => (olcu === 'tutar' ? para(v as number) : sayi(v as number)) },
              xAxis: { type: 'category', data: gorunen.map(ad), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
              yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
              series: [{ type: 'bar', barMaxWidth: 34, itemStyle: { borderRadius: [6, 6, 0, 0] }, data: gorunen.map(x => x[olcu]) }],
            } : {
              grid: { left: 8, right: 60, top: 8, bottom: 8, containLabel: true },
              tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => (olcu === 'tutar' ? para(v as number) : sayi(v as number)) },
              xAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
              yAxis: { type: 'category', inverse: true, data: gorunen.map(x => { const a = ad(x); return a.length > 38 ? a.slice(0, 37) + '…' : a }), axisLabel: { color: r.metin }, axisTick: { show: false }, axisLine: { show: false } },
              series: [{ type: 'bar', barMaxWidth: 18, itemStyle: { borderRadius: [0, 6, 6, 0] }, label: { show: true, position: 'right', color: r.soluk, formatter: (p: { value: number }) => kisa(p.value) }, data: gorunen.map(x => x[olcu]) }],
            }}
          />
        ) : <Bos metin="Bu dönemde satış yok." />}
      </Kart>

      <Tablo satirlar={satirlar} sutunlar={sutunlar} yukleniyor={q.isFetching} yukseklik={480}
        onSatir={kirilim === 'stok' ? r => r.anahtar && git(`/stok/${r.anahtar}`) : kirilim === 'cari' ? r => r.anahtar && git(`/cari/${r.anahtar}`) : undefined} />
      {q.data && <p className="not soluk">{q.data.not} Hizmet satırları stok satışı olmadığı için dahil değil.</p>}
    </div>
  )
}
