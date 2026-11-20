import type { ColDef } from 'ag-grid-community'
import { ArrowLeft, Banknote, Boxes, PackageCheck, ShoppingCart } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { useAlisFiyat, useHareketler, useSatis, useStok } from '../api/sorgular'
import type { Barkod, Fiyat, Hareket, Varyant } from '../api/tipler'
import { ayEtiketi, islemAdi, kisa, para, sayi, tarih } from '../bicim'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, IslemRozeti, Kart, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { MaliyetSekmesi } from './StokMaliyet'

const sekmeler = [['genel', 'Miktar'], ['satis', 'Satış'], ['alis', 'Alış fiyatları'], ['maliyet', 'Maliyet ve kâr'], ['fiyat', 'Fiyatlar'], ['barkod', 'Barkodlar'], ['hareket', 'Hareketler']] as const
type Sekme = (typeof sekmeler)[number][0]

export function StokKarti() {
  const id = Number(useParams().id)
  const { yetki, ben } = useOturum()
  const q = useStok(id)
  const [url] = useSearchParams()
  const git = useNavigate()
  const [sekme, setSekme] = useState<Sekme>(() => (sekmeler.find(s => s[0] === url.get('sekme'))?.[0] ?? 'genel') as Sekme)
  const alis = useAlisFiyat(id, sekme === 'alis' && yetki('FT_AlisIzleme'))
  const satis = useSatis({ stok: id, kirilim: 'ay' }, yetki('GenelRaporlar'))
  const hareket = useHareketler(id, sekme === 'hareket')

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const { kart: k, depolar, varyantlar, fiyatlar, barkodlar, maliyet } = q.data
  const boyutlu = varyantlar.filter(v => v.boyut1Id || v.boyut2Id)

  return (
    <div className="sayfa">
      <div className="sayfa-baslik">
        <div>
          <Link to="/stok" className="geri"><ArrowLeft size={16} /> Stok listesi</Link>
          <h1>{k.ad}</h1>
          <div className="etiketler">
            <span className="rozet">{k.kod}</span>
            <span className={'rozet ' + (k.durum === 'Pasif' ? 'gri' : 'yesil')}>{k.durum}</span>
            {k.grup && <span className="rozet gri">{k.grup}</span>}
            {k.marka && <span className="rozet gri">{k.marka}</span>}
            {k.kategori && <span className="rozet gri">{k.kategori}</span>}
          </div>
        </div>
      </div>

      <div className="gostergeler">
        <Gosterge baslik="Mevcut" ikon={Boxes} renk={k.mevcut < 0 ? 'kirmizi' : 'mavi'} deger={`${sayi(k.mevcut)} ${k.birim ?? ''}`}
          alt={k.kartMevcut != null && Math.abs(k.kartMevcut - k.mevcut) > 0.001 ? `Kart toplamı ${sayi(k.kartMevcut)} (farklı)` : 'Hareket toplamı'} />
        <Gosterge baslik="Satılabilir" ikon={PackageCheck} renk="yesil" deger={sayi(k.satilabilir)} alt="Mevcut − açık sipariş" />
        <Gosterge baslik={`Satış Miktarı · ${ben?.firma.yil ?? ''}`} ikon={ShoppingCart} renk="mor" deger={satis.data ? sayi(satis.data.toplamMiktar) : '–'} alt={satis.data ? `${sayi(satis.data.toplamSatir)} satır` : 'Yetki yok'} />
        <Gosterge baslik="Satış Tutarı (KDV hariç)" ikon={Banknote} renk="turuncu" deger={satis.data ? para(satis.data.toplamTutar) : '–'}
          alt={maliyet ? `Ort. maliyet ${para(maliyet.ortalamaMaliyet)} · alış ${para(maliyet.alisFiyati)}` : `KDV %${sayi(k.kdv)}`} />
      </div>

      <nav className="sekmeler" role="tablist">
        {sekmeler.filter(([kod]) => kod !== 'maliyet' || ben?.maliyetGorur).map(([kod, ad]) => (
          <button key={kod} role="tab" aria-selected={sekme === kod} className={'sekme' + (sekme === kod ? ' etkin' : '')} onClick={() => setSekme(kod)}>{ad}</button>
        ))}
      </nav>

      {sekme === 'genel' && (
        <div className="izgara iki">
          <Kart baslik="Depolara göre mevcut">
            {depolar.length ? (
              <Grafik yukseklik={Math.max(160, depolar.length * 56)} secenek={r => ({
                grid: { left: 8, right: 40, top: 8, bottom: 8, containLabel: true },
                tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                xAxis: { type: 'value', axisLabel: { color: r.soluk }, splitLine: { lineStyle: { color: r.cizgi } } },
                yAxis: { type: 'category', data: depolar.map(d => d.depo ?? `Depo ${d.depoId}`), axisLabel: { color: r.metin }, axisLine: { show: false }, axisTick: { show: false } },
                series: [{ type: 'bar', barMaxWidth: 26, data: depolar.map(d => ({ value: d.mevcut, itemStyle: { color: d.mevcut < 0 ? '#ef4444' : r.seri[0], borderRadius: 6 } })), label: { show: true, position: 'right', color: r.metin } }],
              })} />
            ) : <Bos metin="Bu stokta hareket yok." />}
          </Kart>
          <Kart baslik="Varyantlar (renk / beden)">
            {boyutlu.length ? <VaryantMatrisi v={boyutlu} /> : <Bos metin="Bu stokta varyant yok." />}
          </Kart>
        </div>
      )}

      {sekme === 'satis' && (
        <Kart baslik="Aylara göre satış">
          {!yetki('GenelRaporlar') ? <Bos metin="Satış raporu yetkiniz yok." /> : satis.isPending ? <Yukleniyor /> : satis.data?.satirlar.length ? (
            <Grafik yukseklik={320} secenek={r => ({
              legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
              grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
              tooltip: { trigger: 'axis' },
              xAxis: { type: 'category', data: satis.data!.satirlar.map(s => ayEtiketi(s.anahtar ?? '')), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
              yAxis: [
                { type: 'value', name: 'Miktar', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                { type: 'value', name: 'Tutar', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { show: false } },
              ],
              series: [
                { name: 'Miktar', type: 'bar', barMaxWidth: 28, itemStyle: { borderRadius: [6, 6, 0, 0] }, data: satis.data!.satirlar.map(s => s.miktar) },
                { name: 'Tutar (₺)', type: 'line', smooth: true, yAxisIndex: 1, symbolSize: 6, lineStyle: { width: 3 }, data: satis.data!.satirlar.map(s => s.tutar) },
              ],
            })} />
          ) : <Bos metin="Bu yıl satış yok." />}
        </Kart>
      )}

      {sekme === 'alis' && (
        !yetki('FT_AlisIzleme') ? <Bos metin="Alış faturası izleme yetkiniz yok." /> : alis.isPending ? <Yukleniyor /> : alis.isError ? <Hata hata={alis.error} /> : alis.data!.alislar.length ? (
          <>
            <Kart baslik={`Alış fiyatı geçmişi (${alis.data!.birim ?? 'ana birim'} başına, KDV hariç, iskontolu)`}>
              <Grafik yukseklik={280} secenek={r => ({
                grid: { left: 8, right: 16, top: 16, bottom: 4, containLabel: true },
                tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
                xAxis: { type: 'category', data: alis.data!.alislar.map(a => tarih(a.tarih)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
                yAxis: { type: 'value', scale: true, axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                series: [{ name: 'Birim fiyat', type: 'line', step: 'end', symbolSize: 7, lineStyle: { width: 3 }, data: alis.data!.alislar.map(a => +a.birimFiyat.toFixed(2)) }],
              })} />
            </Kart>
            <Kart baslik="Alışlar">
              <div className="yatay-kaydir"><table className="basit-tablo genis-tablo">
                <thead><tr><th>Tarih</th><th>Fatura</th><th>Tedarikçi</th><th className="sag">Miktar</th><th className="sag">Birim fiyat</th><th className="sag">Tutar</th></tr></thead>
                <tbody>{[...alis.data!.alislar].reverse().map((a, i) => (
                  <tr key={i} className="tiklanir" onClick={() => git(`/fatura/${a.faturaId}`)}>
                    <td>{tarih(a.tarih)}</td><td>{a.faturaNo}</td><td>{a.tedarikci}</td><td className="sag">{sayi(a.miktar)}</td>
                    <td className="sag">{para(a.birimFiyat)}</td><td className="sag">{para(a.tutar)}</td></tr>))}</tbody>
              </table></div>
            </Kart>
          </>
        ) : <Bos metin="Bu stokun alış faturası yok." />
      )}

      {sekme === 'maliyet' && ben?.maliyetGorur && <MaliyetSekmesi id={id} birim={k.birim} />}
      {sekme === 'fiyat' && <FiyatTablosu f={fiyatlar} />}
      {sekme === 'barkod' && <BarkodTablosu b={barkodlar} />}
      {sekme === 'hareket' && (hareket.isError ? <Hata hata={hareket.error} /> : <HareketTablosu h={hareket.data?.hareketler} yukleniyor={hareket.isPending} />)}
    </div>
  )
}

function VaryantMatrisi({ v }: { v: Varyant[] }) {
  const satir = [...new Set(v.map(x => x.boyut1 ?? '–'))]
  const sutun = [...new Set(v.map(x => x.boyut2 ?? '–'))]
  const deger = new Map(v.map(x => [`${x.boyut1 ?? '–'}|${x.boyut2 ?? '–'}`, x.mevcut]))
  const enb = Math.max(1, ...v.map(x => x.mevcut))
  return (
    <div className="yatay-kaydir">
      <table className="matris">
        <thead><tr><th />{sutun.map(s => <th key={s}>{s}</th>)}</tr></thead>
        <tbody>
          {satir.map(r => (
            <tr key={r}>
              <th>{r}</th>
              {sutun.map(s => {
                const n = deger.get(`${r}|${s}`)
                return <td key={s} className={n == null ? 'bos' : n < 0 ? 'eksi' : ''} style={n && n > 0 ? { ['--yogunluk' as string]: String(0.12 + 0.5 * (n / enb)) } : undefined}>{n == null ? '' : sayi(n)}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function FiyatTablosu({ f }: { f: Fiyat[] }) {
  const s = useMemo<ColDef<Fiyat>[]>(() => [
    { field: 'grup', headerName: 'Fiyat listesi', flex: 2 },
    { field: 'birim', headerName: 'Birim', width: 100 },
    sayiSutun<Fiyat>('tutar', 'Fiyat', n => para(n), { width: 140 }),
    { field: 'paraBirimi', headerName: 'Para', width: 90 },
    { field: 'kdvDahil', headerName: 'KDV', width: 100, valueFormatter: p => (p.value ? 'Dahil' : 'Hariç') },
  ], [])
  return <Tablo satirlar={f} sutunlar={s} yukseklik={Math.min(560, 56 + f.length * 42)} />
}

function BarkodTablosu({ b }: { b: Barkod[] }) {
  const s = useMemo<ColDef<Barkod>[]>(() => [
    { field: 'kod', headerName: 'Barkod', flex: 1 },
    { field: 'birim', headerName: 'Birim', width: 110 },
    { headerName: 'Varyant', flex: 1, valueGetter: p => [p.data?.boyut1, p.data?.boyut2].filter(Boolean).join(' / ') },
  ], [])
  return <Tablo satirlar={b} sutunlar={s} yukseklik={Math.min(560, 56 + b.length * 42)} />
}

function HareketTablosu({ h, yukleniyor }: { h: Hareket[] | undefined; yukleniyor: boolean }) {
  const satirlar = useMemo(() => (h ? [...h].reverse() : undefined), [h])
  const s = useMemo<ColDef<Hareket>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 120, valueFormatter: p => tarih(p.value), filter: 'agDateColumnFilter' },
    { field: 'islemKodu', headerName: 'İşlem', flex: 1, minWidth: 160, valueFormatter: p => islemAdi[p.value] ?? p.value ?? '', cellRenderer: (p: { value: string | null }) => <IslemRozeti kod={p.value} /> },
    { ...ikincil, field: 'belgeNo', headerName: 'Belge', flex: 1, minWidth: 160, tooltipField: 'belgeNo' },
    { ...ikincil, field: 'depo', headerName: 'Depo', width: 130, tooltipField: 'depo' },
    sayiSutun<Hareket>('giren', 'Giren', n => (n ? sayi(n) : ''), { width: 100, cellClass: 'iyi-renk' }),
    sayiSutun<Hareket>('cikan', 'Çıkan', n => (n ? sayi(n) : ''), { width: 100, cellClass: 'eksi-renk' }),
    sayiSutun<Hareket>('bakiye', 'Bakiye', sayi, { width: 110, cellClass: 'kalin' }),
  ], [])
  return <Tablo satirlar={satirlar} sutunlar={s} yukleniyor={yukleniyor} yukseklik={560} sayfali />
}
