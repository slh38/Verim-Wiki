import type { ColDef } from 'ag-grid-community'
import { AlertTriangle, CheckCircle2, Clock, Factory, Hourglass, Layers, Package, Search, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useAsamaRaporu, usePartiRaporu, useTuketimRaporu, useUretimEmirleri, useUretimOzet } from '../api/sorgular'
import type { AsamaRaporu, AsamaYuku, UretimEmri, UretimPartisi, UretimStokCikisi } from '../api/tipler'
import { ayEtiketi, kisa, para, sayi, tarih, oran, uretimDurumu } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const gorunumler = [['ozet', 'Özet'], ['emir', 'İş emirleri'], ['asama', 'Aşamalar'], ['parti', 'Partiler'], ['tuketim', 'Hammadde tüketimi']] as const
type Gorunum = (typeof gorunumler)[number][0]
const renkler = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899', '#84cc16', '#64748b', '#14b8a6', '#f97316', '#0ea5e9']

export const DurumRozeti = ({ d }: { d: string }) => (
  <span className={'rozet ' + (d === 'tamam' ? 'yesil' : d === 'devam' ? '' : 'gri')}>{uretimDurumu[d] ?? d}</span>
)

/** Aşama ilerlemesi: okutulan / toplam (biten varsa ayrıca). */
const ilerleme = (e: UretimEmri) => (e.asama ? `${e.okutulan}/${e.asama}${e.biten ? ` · ${e.biten} bitti` : ''}` : 'aşamasız')

export function UretimRaporu() {
  const { ben, yetki } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const g = (gorunumler.find(x => x[0] === url.get('gorunum'))?.[0] ?? 'ozet') as Gorunum
  const ayarla = (d: Record<string, string>) => {
    const y = new URLSearchParams(url)
    for (const [k, v] of Object.entries(d)) if (v) y.set(k, v); else y.delete(k)
    setUrl(y, { replace: true })
  }
  const vars = hazirDonem('yil', yil)
  const donem: Donem = { bas: url.get('bas') ?? vars.bas, bit: url.get('bit') ?? vars.bit, hazir: url.get('bas') ? undefined : 'yil' }
  const dd = apiDonem(donem)
  const [aramaMetni, setAramaMetni] = useState(url.get('ara') ?? '')
  useEffect(() => sonRaporEkle('Üretim', '/uretim'), [])
  const maliyet = yetki('MaliyetIzleme')

  const durum = url.get('durum') ?? 'acik'
  // Açık / geciken emirler bugünkü durumdur: kullanıcı dönem seçmediyse dönem gönderilmez.
  const emirDonem = (durum === 'acik' || durum === 'geciken') && !url.get('bas') ? {} : dd
  const ozet = useUretimOzet(dd, g === 'ozet')
  const emir = useUretimEmirleri({ ...emirDonem, durum, parti: url.get('parti') ?? '', grup: url.get('grup') ?? '', ara: url.get('ara') ?? '', ilk: 2000 }, g === 'emir')
  const asama = useAsamaRaporu({ ...dd, kirilim: url.get('kirilim') ?? 'ay' }, g === 'asama')
  const parti = usePartiRaporu(dd, g === 'parti')
  const tuketim = useTuketimRaporu({ ...dd, ara: url.get('ara') ?? '', ilk: 2000 }, g === 'tuketim')

  const emirSutun = useMemo<ColDef<UretimEmri>[]>(() => [
    { field: 'id', headerName: 'Emir', width: 90, pinned: 'left' },
    { field: 'durum', headerName: 'Durum', width: 125, cellRenderer: (p: { value: string }) => <DurumRozeti d={p.value} /> },
    { ...ikincil, field: 'parti', headerName: 'Parti', width: 100 },
    { field: 'tarih', headerName: 'Tarih', width: 100, valueFormatter: p => tarih(p.value) },
    { ...ikincil, field: 'mamulKodu', headerName: 'Mamul kodu', width: 120 },
    { field: 'mamulAdi', headerName: 'Mamul', flex: 2, minWidth: 220 },
    { ...ikincil, field: 'grup', headerName: 'Grup', width: 130 },
    sayiSutun<UretimEmri>('plan', 'Plan', sayi, { width: 80 }),
    sayiSutun<UretimEmri>('gerceklesen', 'Gerçekleşen', n => (n ? sayi(n) : ''), { width: 105 }),
    { headerName: 'Aşama', width: 120, valueGetter: p => (p.data ? ilerleme(p.data) : '') },
    { ...ikincil, field: 'sonAsama', headerName: 'Son okutma', width: 130, valueFormatter: p => (p.value === 'GCFIS' ? 'Stok bildirimi' : p.value ?? '') },
    { ...ikincil, field: 'sonHareket', headerName: 'Son okutma tarihi', width: 120, valueFormatter: p => tarih(p.value) },
    { field: 'teslim', headerName: 'Teslim', width: 100, valueFormatter: p => tarih(p.value) },
    sayiSutun<UretimEmri>('gecikme', 'Gecikme (gün)', n => (n > 0 ? sayi(n) : ''), { width: 110, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) > 0 } }),
    { ...ikincil, field: 'siparisNo', headerName: 'Sipariş', width: 150 },
    { ...ikincil, field: 'cari', headerName: 'Cari', flex: 1, minWidth: 180 },
    { ...ikincil, field: 'etiket', headerName: 'Etiket', width: 130 },
    { field: 'depo', headerName: 'Depo', width: 130 },
    ...(maliyet ? [sayiSutun<UretimEmri>('maliyet', 'Plan maliyet', para, { width: 120 })] : []),
  ], [maliyet])
  const partiSutun = useMemo<ColDef<UretimPartisi>[]>(() => [
    { field: 'ad', headerName: 'Parti', width: 130, pinned: 'left', valueFormatter: p => p.value ?? '(partisiz)' },
    sayiSutun<UretimPartisi>('emir', 'Emir', sayi, { width: 80 }),
    sayiSutun<UretimPartisi>('plan', 'Plan miktar', sayi, { width: 110 }),
    sayiSutun<UretimPartisi>('gerceklesen', 'Gerçekleşen', sayi, { width: 110 }),
    { headerName: 'Tamamlanan', width: 130, type: 'rightAligned', valueGetter: p => (p.data ? p.data.tamam / Math.max(p.data.emir, 1) : 0), valueFormatter: p => (p.data ? `${sayi(p.data.tamam)} · ${oran((p.value ?? 0) * 100)}` : '') },
    sayiSutun<UretimPartisi>('okutulan', 'Okutulan emir', sayi, { width: 115 }),
    { field: 'ilk', headerName: 'İlk emir', width: 100, valueFormatter: p => tarih(p.value) },
    { field: 'son', headerName: 'Son emir', width: 100, valueFormatter: p => tarih(p.value) },
    { field: 'sonUretim', headerName: 'Son bitiş', width: 100, valueFormatter: p => tarih(p.value) },
    ...(maliyet ? [sayiSutun<UretimPartisi>('maliyet', 'Plan maliyet', para, { width: 130 })] : []),
  ], [maliyet])
  const tuketimSutun = useMemo<ColDef<UretimStokCikisi>[]>(() => [
    { field: 'kod', headerName: 'Stok kodu', width: 130, pinned: 'left' },
    { field: 'ad', headerName: 'Hammadde / yarı mamul', flex: 2, minWidth: 240 },
    { field: 'birim', headerName: 'Birim', width: 80 },
    sayiSutun<UretimStokCikisi>('miktar', 'Miktar', sayi, { width: 120 }),
    ...(maliyet ? [sayiSutun<UretimStokCikisi>('tutar', 'Tutar', para, { width: 130, cellClass: 'kalin' })] : []),
    sayiSutun<UretimStokCikisi>('satir', 'Emir', sayi, { width: 90 }),
    { field: 'son', headerName: 'Son', width: 100, valueFormatter: p => tarih(p.value) },
  ], [maliyet])

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Üretim" aciklama="İş emirleri, aşama okutmaları, partiler ve üretime çıkan hammadde." />
      {(g !== 'emir' || url.get('bas') || (durum !== 'acik' && durum !== 'geciken')) && <DonemSecici donem={donem} yil={yil} degisti={d => ayarla({ bas: d.bas, bit: d.bit })} />}
      <div className="kart suzgec">
        <div className="segment" role="tablist">
          {gorunumler.map(([k, a]) => <button key={k} className={g === k ? 'etkin' : ''} onClick={() => ayarla({ gorunum: k === 'ozet' ? '' : k, ara: '' })}>{a}</button>)}
        </div>
        {g === 'emir' && (
          <>
            <select value={durum} onChange={e => ayarla({ durum: e.target.value })} aria-label="Durum">
              <option value="acik">Açık (bugün)</option><option value="geciken">Teslimi geçmiş açık</option><option value="devam">Devam eden</option>
              <option value="bekliyor">Bekleyen</option><option value="tamam">Tamamlanan</option><option value="tumu">Tümü</option>
            </select>
            {url.get('parti') && <button className="rozet" onClick={() => ayarla({ parti: '' })} title="Parti süzgecini kaldır">Parti: {url.get('parti')} ✕</button>}
            {url.get('grup') && <button className="rozet" onClick={() => ayarla({ grup: '' })} title="Grup süzgecini kaldır">Grup: {url.get('grup')} ✕</button>}
          </>
        )}
        {(g === 'emir' || g === 'tuketim') && (
          <form className="arama genis" onSubmit={(e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }}>
            <Search size={16} className="soluk" />
            <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder={g === 'emir' ? 'Emir no, mamul, sipariş no, parti, cari' : 'Stok kodu ya da adı'} aria-label="Ara" />
          </form>
        )}
        {g === 'asama' && (
          <select value={url.get('kirilim') ?? 'ay'} onChange={e => ayarla({ kirilim: e.target.value })} aria-label="Kırılım">
            <option value="ay">Aylık</option><option value="hafta">Haftalık</option><option value="gun">Günlük</option>
          </select>
        )}
      </div>

      {g === 'ozet' && (ozet.isPending ? <Yukleniyor /> : ozet.isError ? <Hata hata={ozet.error} /> : ozet.data && (!ozet.data.kullaniliyor || !ozet.data.gostergeler
        ? <Bos metin="Bu firmada üretim kaydı yok." />
        : (() => {
          const o = ozet.data, s = o.gostergeler!
          const emirAc = (d: Record<string, string>) => ayarla({ gorunum: 'emir', ...d })
          return (
            <>
              <div className="gostergeler">
                <Gosterge baslik="İş emri" ikon={Factory} renk="mavi" deger={sayi(s.emir)} alt={`plan ${sayi(s.plan)} · gerçekleşen ${sayi(s.gerceklesen)}`} />
                <Gosterge baslik="Tamamlanan" ikon={CheckCircle2} renk="yesil" deger={s.emir ? oran((s.tamam / s.emir) * 100) : '–'} alt={`${sayi(s.tamam)} emir · devam ${sayi(s.devam)} · bekleyen ${sayi(s.bekliyor)}`} />
                <Gosterge baslik="Açık emir (bugün)" ikon={Hourglass} renk="turuncu" deger={sayi(s.acikEmir)} alt={`${sayi(s.acikMiktar)} adet kaldı · 30 günden eski ${sayi(s.acik30)}`} />
                <Gosterge baslik="Teslimi geçmiş" ikon={AlertTriangle} renk="kirmizi" deger={sayi(s.geciken)} alt={s.gecTamamlanan ? `dönemde geç biten ${sayi(s.gecTamamlanan)}` : 'teslim tarihi girilen açık emirler'} />
              </div>
              <div className="gostergeler">
                <Gosterge baslik="Aşama okutması" ikon={Layers} renk="mor" deger={sayi(s.okutma)} alt="seçili dönem" />
                <Gosterge baslik="Ortalama üretim süresi" ikon={Clock} renk="mavi" deger={s.ortalamaGun == null ? '–' : `${sayi(Math.round(s.ortalamaGun * 10) / 10)} gün`} alt="emirden son okutmaya (okutması olan emirler)" />
                <Gosterge baslik="Stoğa giren mamul" ikon={Package} renk="yesil" deger={sayi(s.uretilen)} alt="üretim giriş fişi" />
                {s.maliyet != null && <Gosterge baslik="Planlanan maliyet" ikon={Wallet} renk="turuncu" deger={para(s.maliyet)} alt="dönemde açılan emirler (reçete)" />}
              </div>
              {s.emir > 0 && s.gerceklesen < s.plan * 0.05 && (
                <p className="uyari"><AlertTriangle size={16} /> Emirlerin çok azında stok bildirimi var: üretim yalnız aşama okutmasıyla izleniyor, mamul girişi Verim'e işlenmiyor. Tamamlanma oranı bu yüzden düşük görünür.</p>
              )}
              <div className="izgara uc">
                <Kart baslik={`Aylık seyir · ${yil}`} className="genis-2">
                  {o.aylik.length ? <Grafik yukseklik={300} secenek={r => ({
                    legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
                    grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
                    tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => sayi(v as number) },
                    xAxis: { type: 'category', data: o.aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
                    yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                    series: [
                      { name: 'Plan (açılan emir)', type: 'bar', barMaxWidth: 22, itemStyle: { color: '#94a3b8', borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.planMiktar) },
                      { name: 'Stoğa giren', type: 'bar', barMaxWidth: 22, itemStyle: { color: r.uretim, borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.uretilen) },
                      { name: 'Aşama okutma (miktar)', type: 'line', smooth: true, itemStyle: { color: '#6366f1' }, data: o.aylik.map(a => a.okutulan) },
                    ],
                  })} /> : <Bos metin="Seçili dönemde emir yok." />}
                </Kart>
                <Kart baslik="Aşamada bekleyen iş">
                  <AsamaTablosu asamalar={o.asamalar} />
                  <div className="kart-alt"><button className="baglanti" onClick={() => ayarla({ gorunum: 'asama' })}>Aşama raporu →</button></div>
                </Kart>
              </div>
              <Kart baslik="Grup">
                <table className="basit-tablo">
                  <thead><tr><th>Grup</th><th className="sag">Emir</th><th className="sag">Plan</th><th className="sag">Gerçekleşen</th><th className="sag">Tamamlanan</th></tr></thead>
                  <tbody>{o.gruplar.map(x => (
                    <tr key={x.grup ?? '-'} className="tiklanir" onClick={() => emirAc({ durum: 'tumu', grup: x.grup ?? '-' })}>
                      <td>{x.grup ?? '(grupsuz)'}</td><td className="sag">{sayi(x.emir)}</td><td className="sag">{sayi(x.plan)}</td><td className="sag">{sayi(x.gerceklesen)}</td>
                      <td className="sag">{oran((x.tamam / Math.max(x.emir, 1)) * 100)}</td>
                    </tr>))}</tbody>
                </table>
              </Kart>
              <p className="not soluk">{o.not}</p>
            </>
          )
        })()))}

      {g === 'emir' && (emir.isError ? <Hata hata={emir.error} /> : (
        <>
          <Tablo satirlar={emir.data?.emirler} sutunlar={emirSutun} yukleniyor={emir.isFetching} yukseklik="calc(100vh - 330px)" onSatir={e => git(`/uretim/emir/${e.id}`)} />
          {emir.data && <p className="not soluk">{sayi(emir.data.toplam)} emir{emir.data.toplam > emir.data.emirler.length ? ` (en yeni ${sayi(emir.data.emirler.length)} gösteriliyor)` : ''}. {emir.data.not} Satıra tıklayınca emir ayrıntısı açılır.</p>}
        </>
      ))}

      {g === 'asama' && (asama.isPending ? <Yukleniyor /> : asama.isError ? <Hata hata={asama.error} /> : asama.data && <AsamaGorunumu a={asama.data} />)}

      {g === 'parti' && (parti.isError ? <Hata hata={parti.error} /> : (
        <>
          <Tablo satirlar={parti.data?.partiler} sutunlar={partiSutun} yukleniyor={parti.isFetching} yukseklik="calc(100vh - 330px)"
            onSatir={p => ayarla({ gorunum: 'emir', durum: 'tumu', parti: p.ad ?? '' })} />
          {parti.data && <p className="not soluk">{parti.data.not} Satıra tıklayınca partinin emirleri açılır.</p>}
        </>
      ))}

      {g === 'tuketim' && (tuketim.isError ? <Hata hata={tuketim.error} /> : (
        <>
          <div className="gostergeler">
            {maliyet && <Gosterge baslik="Üretime çıkan" ikon={Wallet} renk="kirmizi" deger={tuketim.data ? para(tuketim.data.cikanTutar) : '–'} alt="hammadde ve yarı mamul" />}
            <Gosterge baslik="Çıkış satırı" ikon={Layers} renk="mavi" deger={tuketim.data ? sayi(tuketim.data.cikanSatir) : '–'} alt={tuketim.data ? `${sayi(tuketim.data.emir)} emir` : undefined} />
            <Gosterge baslik="Stoğa giren mamul" ikon={Package} renk="yesil" deger={tuketim.data ? sayi(tuketim.data.girenMiktar) : '–'} alt={tuketim.data?.girenTutar != null ? para(tuketim.data.girenTutar) : undefined} />
          </div>
          {tuketim.data && !tuketim.data.hammaddeler.length && !url.get('ara') ? <Bos metin="Seçili dönemde üretim çıkış fişi yok." /> : (
            <Tablo satirlar={tuketim.data?.hammaddeler} sutunlar={tuketimSutun} yukleniyor={tuketim.isFetching} yukseklik="calc(100vh - 420px)"
              onSatir={x => x.stokId && git(`/stok/${x.stokId}`)} />
          )}
          {tuketim.data && <p className="not soluk">{tuketim.data.not}</p>}
        </>
      ))}
    </div>
  )
}

function AsamaTablosu({ asamalar }: { asamalar: AsamaYuku[] }) {
  if (!asamalar.length) return <Bos metin="Emirlerde aşama tanımlı değil." />
  return (
    <table className="basit-tablo">
      <thead><tr><th>Aşama</th><th className="sag">Bekleyen emir</th><th className="sag">Miktar</th><th className="sag">Dönemde işlenen</th></tr></thead>
      <tbody>{asamalar.map(a => (
        <tr key={a.asamaId} className={a.bekleyenEmir || a.hareket ? '' : 'soluk'}>
          <td>{a.ad}</td><td className="sag">{sayi(a.bekleyenEmir)}</td><td className="sag">{sayi(a.bekleyenMiktar)}</td><td className="sag">{sayi(a.islenen)}</td>
        </tr>))}</tbody>
    </table>
  )
}

function AsamaGorunumu({ a }: { a: AsamaRaporu }) {
  const donemler = [...new Set(a.satirlar.map(s => s.donem))].sort()
  const adlar = [...new Map(a.satirlar.map(s => [s.asamaId, s.asama])).entries()]
  const deger = (d: string, id: number) => a.satirlar.find(x => x.donem === d && x.asamaId === id)?.miktar ?? 0
  const etiket = (d: string) => (a.kirilim === 'ay' ? ayEtiketi(d) : tarih(d))
  return (
    <>
      {donemler.length ? (
        <Kart baslik="Aşama okutmaları (miktar)">
          <Grafik yukseklik={320} secenek={r => ({
            legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
            grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
            tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => sayi(v as number) },
            xAxis: { type: 'category', data: donemler.map(etiket), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
            yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
            series: adlar.map(([id, ad], i) => ({ name: ad, type: 'bar', stack: id === -1 ? 'b' : 'a', barMaxWidth: 26, itemStyle: { color: id === -1 ? '#94a3b8' : renkler[i % renkler.length] }, data: donemler.map(d => deger(d, id)) })),
          })} />
        </Kart>
      ) : <Bos metin="Seçili dönemde aşama okutması yok." />}
      <div className="izgara iki">
        <Kart baslik="Aşamada bekleyen iş (bugün)"><AsamaTablosu asamalar={a.asamalar} /></Kart>
        {donemler.length > 0 && (
          <Kart baslik="Dönem tablosu">
            <div className="yatay-kaydir">
              <table className="basit-tablo">
                <thead><tr><th>Dönem</th>{adlar.map(([id, ad]) => <th key={id} className="sag">{ad}</th>)}</tr></thead>
                <tbody>{donemler.map(d => (
                  <tr key={d}><td>{etiket(d)}</td>{adlar.map(([id]) => <td key={id} className="sag">{sayi(deger(d, id)) || ''}</td>)}</tr>))}</tbody>
              </table>
            </div>
          </Kart>
        )}
      </div>
      <p className="not soluk">{a.not} Gri seri (GCFIS) stok fişinin yazıldığı bildirimdir.</p>
    </>
  )
}
