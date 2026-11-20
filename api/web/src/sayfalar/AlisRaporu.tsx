import type { ColDef } from 'ag-grid-community'
import { ArrowDownLeft, FileWarning, Package, Search, TrendingUp, Truck, Users, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useAlisIrsaliye, useAlisOzet, useAlisUrun, useGider, useTedarikciler } from '../api/sorgular'
import type { IrsaliyeRaporu, Tedarikci, UrunAlisi } from '../api/tipler'
import { ayEtiketi, cariTurleri, dovizli, kisa, para, sayi, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const gorunumler = [['ozet', 'Özet'], ['tedarikci', 'Tedarikçiler'], ['urun', 'Ürünler ve fiyat'], ['gider', 'Giderler'], ['irsaliye', 'Faturasız irsaliye']] as const
type Gorunum = (typeof gorunumler)[number][0]
type Irs = IrsaliyeRaporu['irsaliyeler'][number]
const yuzdeB = (n: number | null) => (n == null ? '' : (n > 0 ? '+' : '') + sayi(n) + '%')

export function AlisRaporu() {
  const { ben } = useOturum()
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
  useEffect(() => sonRaporEkle('Alış Raporu', '/alis'), [])
  const ara = url.get('ara') ?? ''

  const ozet = useAlisOzet(dd, g === 'ozet')
  const ted = useTedarikciler({ ...dd, ara }, g === 'tedarikci')
  const urun = useAlisUrun({ ...dd, ara, siralama: url.get('siralama') ?? 'tutar', supheliHaric: url.get('supheli') === 'haric' ? 'true' : '', ilk: 1000 }, g === 'urun')
  const gider = useGider(dd, g === 'gider')
  const irs = useAlisIrsaliye(g === 'irsaliye' || g === 'ozet')

  const tedSutun = useMemo<ColDef<Tedarikci>[]>(() => [
    { field: 'ad', headerName: 'Tedarikçi', flex: 2, minWidth: 220, pinned: 'left' },
    { field: 'tur', headerName: 'Tür', width: 115, valueFormatter: p => cariTurleri[p.value] ?? p.value ?? '' },
    sayiSutun<Tedarikci>('fatura', 'Fatura', sayi, { width: 85 }),
    sayiSutun<Tedarikci>('stokAlisi', 'Stok alışı', sayi, { width: 130 }),
    sayiSutun<Tedarikci>('gider', 'Gider', sayi, { width: 115 }),
    sayiSutun<Tedarikci>('gelir', 'Gelir', n => (n ? sayi(n) : ''), { width: 105 }),
    sayiSutun<Tedarikci>('iade', 'İade', n => (n ? sayi(n) : ''), { width: 105 }),
    sayiSutun<Tedarikci>('net', 'Net', sayi, { width: 135, cellClass: 'kalin' }),
    sayiSutun<Tedarikci>('pay', 'Pay', n => '%' + sayi(n), { width: 80 }),
    sayiSutun<Tedarikci>('urun', 'Ürün', sayi, { width: 80 }),
    { field: 'sonAlis', headerName: 'Son alış', width: 105, valueFormatter: p => tarih(p.value) },
    sayiSutun<Tedarikci>('bakiye', 'Güncel bakiye', n => sayi(n), { width: 135, valueFormatter: p => (p.data && p.data.bakiye != null ? dovizli(p.data.bakiye, p.data.doviz ?? 'TL') : '') }),
  ], [])
  const urunSutun = useMemo<ColDef<UrunAlisi>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 105, pinned: 'left' },
    { field: 'ad', headerName: 'Ürün', flex: 2, minWidth: 200 },
    sayiSutun<UrunAlisi>('miktar', 'Miktar', sayi, { width: 95 }),
    sayiSutun<UrunAlisi>('tutar', 'Tutar', sayi, { width: 125 }),
    sayiSutun<UrunAlisi>('ortFiyat', 'Ort. fiyat', sayi, { width: 105 }),
    sayiSutun<UrunAlisi>('ilkFiyat', 'İlk', sayi, { width: 95 }),
    sayiSutun<UrunAlisi>('sonFiyat', 'Son', sayi, { width: 95, cellClass: 'kalin' }),
    sayiSutun<UrunAlisi>('degisim', 'Değişim', yuzdeB, { width: 100, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) > 0, 'iyi-renk': p => (p.value ?? 0) < 0 } }),
    sayiSutun<UrunAlisi>('enDusuk', 'En düşük', sayi, { width: 100 }),
    sayiSutun<UrunAlisi>('enYuksek', 'En yüksek', sayi, { width: 100 }),
    sayiSutun<UrunAlisi>('tedarikciSayisi', 'Tedarikçi', sayi, { width: 95 }),
    { field: 'sonTedarikci', headerName: 'Son tedarikçi', flex: 1, minWidth: 150 },
    { field: 'supheli', headerName: '', width: 90, valueFormatter: p => (p.value ? 'şüpheli' : ''), cellClassRules: { 'eksi-renk': p => !!p.value } },
  ], [])
  const irsSutun = useMemo<ColDef<Irs>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 105, valueFormatter: p => tarih(p.value) },
    { field: 'no', headerName: 'İrsaliye no', width: 150 },
    { field: 'tedarikci', headerName: 'Tedarikçi', flex: 2, minWidth: 200 },
    sayiSutun<Irs>('satir', 'Satır', sayi, { width: 80 }),
    sayiSutun<Irs>('miktar', 'Miktar', sayi, { width: 95 }),
    sayiSutun<Irs>('tutar', 'Tutar', sayi, { width: 125, cellClass: 'kalin' }),
    sayiSutun<Irs>('gun', 'Bekleyen gün', sayi, { width: 115, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) > 30 } }),
  ], [])

  const aylikGrafik = (aylik: { ay: string; stokAlisi: number; gider: number; iade: number }[], sadeceGider = false) => (
    <Grafik yukseklik={290} secenek={r => ({
      legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
      grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
      tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
      xAxis: { type: 'category', data: aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
      yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
      series: sadeceGider
        ? [{ name: 'Gider', type: 'bar', barMaxWidth: 28, itemStyle: { borderRadius: [5, 5, 0, 0], color: '#f59e0b' }, data: aylik.map(a => a.gider) }]
        : [
          { name: 'Stok alışı', type: 'bar', stack: 'a', barMaxWidth: 28, itemStyle: { color: r.alis }, data: aylik.map(a => a.stokAlisi) },
          { name: 'Gider', type: 'bar', stack: 'a', barMaxWidth: 28, itemStyle: { color: '#f59e0b', borderRadius: [5, 5, 0, 0] }, data: aylik.map(a => a.gider) },
          { name: 'İade', type: 'line', smooth: true, itemStyle: { color: r.iade }, data: aylik.map(a => a.iade) },
        ],
    })} />
  )

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Alış Raporları" aciklama="Tutarlar fatura satırlarından, KDV hariç, iskonto sonrası TL. Stok alışı ile gider (hizmet/masraf) ayrı." />
      {g !== 'irsaliye' && <DonemSecici donem={donem} yil={yil} degisti={d => ayarla({ bas: d.bas, bit: d.bit })} />}
      <div className="kart suzgec">
        <div className="segment" role="tablist">
          {gorunumler.map(([k, a]) => <button key={k} className={g === k ? 'etkin' : ''} onClick={() => ayarla({ gorunum: k === 'ozet' ? '' : k })}>{a}</button>)}
        </div>
        {(g === 'tedarikci' || g === 'urun') && (
          <form className="arama genis" onSubmit={(e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }}>
            <Search size={16} className="soluk" />
            <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder={g === 'urun' ? 'Ürün kodu ya da adı' : 'Tedarikçi kodu ya da adı'} aria-label="Ara" />
          </form>
        )}
        {g === 'urun' && (
          <>
            <select value={url.get('siralama') ?? 'tutar'} onChange={e => ayarla({ siralama: e.target.value })} aria-label="Sıralama">
              <option value="tutar">En çok alınan (tutar)</option><option value="miktar">En çok alınan (miktar)</option>
              <option value="artis">Fiyatı en çok artan</option><option value="dusus">Fiyatı en çok düşen</option><option value="son">Son alınan</option>
            </select>
            <select value={url.get('supheli') ?? ''} onChange={e => ayarla({ supheli: e.target.value })} aria-label="Şüpheli">
              <option value="">Şüpheliler dahil</option><option value="haric">Şüphelileri gizle</option>
            </select>
          </>
        )}
      </div>

      {g === 'ozet' && (ozet.isPending ? <Yukleniyor /> : ozet.isError ? <Hata hata={ozet.error} /> : ozet.data && (
        <>
          <div className="gostergeler">
            <Gosterge baslik="Stok alışı" ikon={Package} renk="mavi" deger={para(ozet.data.toplam.stokAlisi)} alt={`${sayi(ozet.data.toplam.fatura)} fatura`} />
            <Gosterge baslik="Gider / hizmet" ikon={Wallet} renk="turuncu" deger={para(ozet.data.toplam.gider)} alt="kargo, komisyon, maaş, kira…" />
            <Gosterge baslik="Alış iadesi" ikon={ArrowDownLeft} renk="kirmizi" deger={para(ozet.data.toplam.iade)} />
            <Gosterge baslik="Net alış" ikon={Truck} renk="mor" deger={para(ozet.data.toplam.net)} alt={`${sayi(ozet.data.toplam.tedarikci)} tedarikçi · ilk 5'in payı %${sayi(ozet.data.ilk5Pay)}`} />
          </div>
          {ozet.data.toplam.gelir !== 0 && (
            <p className="uyari"><TrendingUp size={16} /> Alış faturalarında {para(ozet.data.toplam.gelir)} gelir kalemi var (komisyon, kargo destek…); gider ve net alışa katılmadı.
              <button className="baglanti" onClick={() => ayarla({ gorunum: 'gider' })}>Ayrıntı</button></p>
          )}
          {ozet.data.faturasizIrsaliye > 0 && (
            <p className="uyari"><FileWarning size={16} /> {sayi(ozet.data.faturasizIrsaliye)} alış irsaliyesi faturalanmamış ({para(ozet.data.faturasizIrsaliyeTutar)}).
              <button className="baglanti" onClick={() => ayarla({ gorunum: 'irsaliye' })}>Listele</button></p>
          )}
          <div className="izgara uc">
            <Kart baslik={`Aylık alış · ${yil}`} className="genis-2">{aylikGrafik(ozet.data.aylik)}</Kart>
            <Kart baslik="En büyük 5 tedarikçi">
              <table className="basit-tablo">
                <tbody>{ozet.data.enBuyukTedarikciler.map(t => (
                  <tr key={t.cariId ?? t.kod} className="tiklanir" onClick={() => t.cariId && git(`/cari/${t.cariId}`)}>
                    <td><div className="hucre-iki"><strong>{t.ad}</strong><span className="soluk">%{sayi(+t.pay.toFixed(1))}</span></div></td>
                    <td className="sag">{para(t.net)}</td>
                  </tr>))}</tbody>
              </table>
            </Kart>
          </div>
          <p className="not soluk">{ozet.data.not}</p>
        </>
      ))}

      {g === 'tedarikci' && (ted.isError ? <Hata hata={ted.error} /> : (
        <>
          <div className="gostergeler uclu">
            <Gosterge baslik="Tedarikçi" ikon={Users} renk="mavi" deger={ted.data ? sayi(ted.data.tedarikciler.length) : '–'} />
            <Gosterge baslik="Net alış" ikon={Truck} renk="mor" deger={ted.data ? para(ted.data.toplam) : '–'} />
            <Gosterge baslik="Borçlu olduğumuz tedarikçi" ikon={Wallet} renk="kirmizi" deger={ted.data ? sayi(ted.data.tedarikciler.filter(t => (t.bakiye ?? 0) < -0.005).length) : '–'} alt="Güncel bakiye eksi" />
          </div>
          <Tablo satirlar={ted.data?.tedarikciler} sutunlar={tedSutun} yukleniyor={ted.isFetching} yukseklik="calc(100vh - 360px)" onSatir={t => t.cariId && git(`/cari/${t.cariId}`)} />
          {ted.data && <p className="not soluk">{ted.data.not}</p>}
        </>
      ))}

      {g === 'urun' && (urun.isError ? <Hata hata={urun.error} /> : (
        <>
          <Tablo satirlar={urun.data?.urunler} sutunlar={urunSutun} yukleniyor={urun.isFetching} yukseklik="calc(100vh - 300px)" onSatir={u => git(`/stok/${u.stokId}?sekme=alis`)} />
          {urun.data && <p className="not soluk">{sayi(urun.data.toplam)} ürün (ilk 1.000 gösterilir). {urun.data.not} Satıra tıklayınca stok kartında alış fiyatı geçmişi açılır.</p>}
        </>
      ))}

      {g === 'gider' && (gider.isPending ? <Yukleniyor /> : gider.isError ? <Hata hata={gider.error} /> : gider.data && (
        <>
          <div className="izgara uc">
            <Kart baslik={`Aylık gider · ${yil}`} className="genis-2">{aylikGrafik(gider.data.aylik, true)}</Kart>
            <Kart baslik={`Gider dağılımı · ${para(gider.data.toplam)}`}>
              <Grafik yukseklik={290} secenek={r => ({
                tooltip: { trigger: 'item', valueFormatter: (v: unknown) => para(v as number) },
                series: [{ type: 'pie', radius: ['45%', '75%'], label: { show: false }, itemStyle: { borderColor: r.yuzey, borderWidth: 2, borderRadius: 4 },
                  data: (() => { const gk = gider.data!.kalemler.filter(k => !k.gelir); return [...gk.slice(0, 7).map(k => ({ name: k.ad ?? '', value: Math.round(k.tutar) })),
                    ...(gk.length > 7 ? [{ name: 'Diğer', value: Math.round(gk.slice(7).reduce((t, k) => t + k.tutar, 0)) }] : [])] })() }],
              })} />
            </Kart>
          </div>
          <Kart baslik="Gider kalemleri">
            <table className="basit-tablo">
              <thead><tr><th>Kalem</th><th className="sag">Fatura</th><th className="sag">Tutar</th><th className="sag">Pay</th></tr></thead>
              <tbody>{gider.data.kalemler.filter(k => !k.gelir).map((k, i) => (
                <tr key={i}><td>{k.ad}</td><td className="sag">{sayi(k.fatura)}</td><td className="sag">{para(k.tutar)}</td><td className="sag">%{sayi(k.pay)}</td></tr>))}</tbody>
            </table>
          </Kart>
          {gider.data.kalemler.some(k => k.gelir) && (
            <Kart baslik={`Gelir kalemleri (alış faturalarında) · ${para(gider.data.gelirToplam)}`}>
              <table className="basit-tablo">
                <thead><tr><th>Kalem</th><th className="sag">Fatura</th><th className="sag">Tutar</th></tr></thead>
                <tbody>{gider.data.kalemler.filter(k => k.gelir).map((k, i) => (
                  <tr key={i}><td>{k.ad}</td><td className="sag">{sayi(k.fatura)}</td><td className="sag">{para(k.tutar)}</td></tr>))}</tbody>
              </table>
              <p className="not soluk" style={{ marginTop: 8 }}>Adında "gelir" geçen hizmet kartları (gelir vergisi hariç). Gider toplamına girmez.</p>
            </Kart>
          )}
          <p className="not soluk">{gider.data.not}</p>
        </>
      ))}

      {g === 'irsaliye' && (irs.isPending ? <Yukleniyor /> : irs.isError ? <Hata hata={irs.error} /> : irs.data && (
        irs.data.adet ? (
          <>
            <div className="gostergeler uclu">
              <Gosterge baslik="Faturasız irsaliye" ikon={FileWarning} renk="turuncu" deger={sayi(irs.data.adet)} />
              <Gosterge baslik="Tutar" ikon={Wallet} renk="mor" deger={para(irs.data.tutar)} />
              <Gosterge baslik="30 günden eski" ikon={FileWarning} renk="kirmizi" deger={sayi(irs.data.irsaliyeler.filter(x => x.gun > 30).length)} />
            </div>
            <Tablo satirlar={irs.data.irsaliyeler} sutunlar={irsSutun} yukseklik={480} onSatir={x => x.cariId && git(`/cari/${x.cariId}`)} />
            <p className="not soluk">{irs.data.not}</p>
          </>
        ) : <Bos metin="Faturalanmamış alış irsaliyesi yok." />
      ))}
    </div>
  )
}
