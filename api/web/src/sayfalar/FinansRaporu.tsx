import type { ColDef } from 'ag-grid-community'
import { AlertTriangle, ArrowDownLeft, ArrowUpRight, CalendarClock, FileText, Landmark, Search, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useCariFinans, useCekler, useFinansOzet, useHesaplar, useNakitAkisi } from '../api/sorgular'
import type { CariFinans, Cek, Hesap, NakitAkisi } from '../api/tipler'
import { ayEtiketi, cekDurumu, cekTuru, dovizli, finansIslem, finansKategori, kisa, para, sayi, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const gorunumler = [['ozet', 'Özet'], ['hesap', 'Hesaplar'], ['nakit', 'Nakit akışı'], ['cari', 'Cari tahsilat / ödeme'], ['cek', 'Çek / senet']] as const
type Gorunum = (typeof gorunumler)[number][0]
const disKategoriler = ['Tahsilat', 'Odeme', 'BankaIslemi', 'Diger'] as const
const kategoriRenk: Record<string, string> = { Tahsilat: '#10b981', Odeme: '#ef4444', BankaIslemi: '#f59e0b', Diger: '#8b5cf6', IcTransfer: '#94a3b8', Acilis: '#64748b' }

/** Hesap adı: banka hesabında "Banka · hesap adı" tekrarını önle. */
const hesapAdi = (h: Hesap) => (h.tur === 'banka' && h.banka && h.ad && h.banka !== h.ad ? `${h.banka} · ${h.ad}` : h.ad ?? h.banka ?? h.kod ?? '')

export function FinansRaporu() {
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
  useEffect(() => sonRaporEkle('Kasa / Finans', '/finans'), [])
  const tur = url.get('tur') ?? ''
  const tumHesaplar = url.get('tum') === '1'

  const ozet = useFinansOzet(dd, g === 'ozet')
  const hesap = useHesaplar(g === 'hesap')
  const nakit = useNakitAkisi({ ...dd, kirilim: url.get('kirilim') ?? 'ay' }, g === 'nakit')
  const cari = useCariFinans({ ...dd, ara: url.get('ara') ?? '', siralama: url.get('siralama') ?? 'hacim', ilk: 1000 }, g === 'cari')
  const cek = useCekler(url.get('durum') ?? 'acik', g === 'cek')

  const ekstreAc = (h: Hesap) => git(`/finans/${h.tur}/${h.id}${url.get('bas') ? `?bas=${url.get('bas')}&bit=${url.get('bit')}` : ''}`)

  const hesapSutun = useMemo<ColDef<Hesap>[]>(() => [
    { field: 'tur', headerName: 'Tür', width: 85, pinned: 'left', cellRenderer: (p: { value: string }) => <span className={'rozet ' + (p.value === 'kasa' ? 'yesil' : '')}>{p.value === 'kasa' ? 'Kasa' : 'Banka'}</span> },
    { headerName: 'Hesap', flex: 2, minWidth: 220, valueGetter: p => (p.data ? hesapAdi(p.data) : '') },
    { field: 'sube', headerName: 'Şube', width: 120 },
    { field: 'pos', headerName: 'POS', width: 70, valueFormatter: p => (p.value ? 'POS' : '') },
    { field: 'doviz', headerName: 'Döviz', width: 75 },
    sayiSutun<Hesap>('giris', 'Giriş', sayi, { width: 130 }),
    sayiSutun<Hesap>('cikis', 'Çıkış', sayi, { width: 130 }),
    sayiSutun<Hesap>('bakiye', 'Bakiye', sayi, { width: 140, cellClass: 'kalin', valueFormatter: p => (p.data ? dovizli(p.data.bakiye, p.data.doviz) : ''), cellClassRules: { 'eksi-renk': p => (p.value ?? 0) < -0.005 } }),
    sayiSutun<Hesap>('bakiyeTL', 'Bakiye (TL)', para, { width: 140 }),
    sayiSutun<Hesap>('hareket', 'Hareket', sayi, { width: 90 }),
    { field: 'sonHareket', headerName: 'Son hareket', width: 110, valueFormatter: p => tarih(p.value) },
    { field: 'durum', headerName: 'Durum', width: 80 },
    { field: 'tutarli', headerName: 'Kart', width: 95, valueFormatter: p => (p.value ? '' : 'tutarsız'), cellClassRules: { 'eksi-renk': p => !p.value } },
  ], [])
  const cariSutun = useMemo<ColDef<CariFinans>[]>(() => [
    { field: 'ad', headerName: 'Cari', flex: 2, minWidth: 220, pinned: 'left' },
    { field: 'kod', headerName: 'Kod', width: 110 },
    sayiSutun<CariFinans>('tahsilatNakit', 'Tahsilat nakit', n => (n ? sayi(n) : ''), { width: 120 }),
    sayiSutun<CariFinans>('tahsilatBanka', 'Banka/POS', n => (n ? sayi(n) : ''), { width: 115 }),
    sayiSutun<CariFinans>('tahsilatCek', 'Çek', n => (n ? sayi(n) : ''), { width: 105 }),
    sayiSutun<CariFinans>('tahsilat', 'Tahsilat', sayi, { width: 125, cellClass: 'kalin iyi-renk' }),
    sayiSutun<CariFinans>('odemeNakit', 'Ödeme nakit', n => (n ? sayi(n) : ''), { width: 115 }),
    sayiSutun<CariFinans>('odemeBanka', 'Banka', n => (n ? sayi(n) : ''), { width: 105 }),
    sayiSutun<CariFinans>('odemeCek', 'Çek', n => (n ? sayi(n) : ''), { width: 105 }),
    sayiSutun<CariFinans>('odeme', 'Ödeme', sayi, { width: 125, cellClass: 'kalin eksi-renk' }),
    sayiSutun<CariFinans>('adet', 'İşlem', sayi, { width: 80 }),
    { field: 'son', headerName: 'Son', width: 105, valueFormatter: p => tarih(p.value) },
  ], [])
  const cekSutun = useMemo<ColDef<Cek>[]>(() => [
    { field: 'vade', headerName: 'Vade', width: 105, pinned: 'left', valueFormatter: p => tarih(p.value) },
    { field: 'yon', headerName: 'Yön', width: 105, cellRenderer: (p: { value: string }) => <span className={'rozet ' + (p.value === 'musteri' ? 'yesil' : p.value === 'kendi' ? 'kirmizi' : 'gri')}>{p.value === 'musteri' ? 'Alınan' : p.value === 'kendi' ? 'Verilen' : 'Diğer'}</span> },
    { field: 'turKodu', headerName: 'Tür', width: 130, valueFormatter: p => cekTuru[p.value] ?? p.value ?? '' },
    { field: 'durum', headerName: 'Durum', width: 125, valueFormatter: p => cekDurumu[p.value] ?? p.value ?? '' },
    { field: 'cekNo', headerName: 'No', width: 110 },
    sayiSutun<Cek>('tutar', 'Tutar (TL)', sayi, { width: 130, cellClass: 'kalin' }),
    { field: 'dovizTutar', headerName: 'Döviz', width: 120, type: 'rightAligned', valueFormatter: p => (p.data && p.data.doviz !== 'TL' ? dovizli(p.data.dovizTutar, p.data.doviz ?? 'TL') : '') },
    { field: 'cari', headerName: 'Cari', flex: 2, minWidth: 190 },
    { field: 'devirHesap', headerName: 'Son devir', flex: 1, minWidth: 150 },
    { field: 'banka', headerName: 'Banka', width: 140 },
    sayiSutun<Cek>('gun', 'Gün', sayi, { width: 80, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) < 0 } }),
  ], [])

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Kasa / Finans" aciklama="Kasa ve banka hareketleri, nakit akışı, cari tahsilat/ödeme ve çek/senet portföyü." />
      {g !== 'hesap' && g !== 'cek' && <DonemSecici donem={donem} yil={yil} degisti={d => ayarla({ bas: d.bas, bit: d.bit })} />}
      <div className="kart suzgec">
        <div className="segment" role="tablist">
          {gorunumler.map(([k, a]) => <button key={k} className={g === k ? 'etkin' : ''} onClick={() => ayarla({ gorunum: k === 'ozet' ? '' : k })}>{a}</button>)}
        </div>
        {g === 'hesap' && (
          <>
            <select value={tur} onChange={e => ayarla({ tur: e.target.value })} aria-label="Hesap türü">
              <option value="">Kasa ve banka</option><option value="kasa">Kasalar</option><option value="banka">Bankalar</option>
            </select>
            <label className="kutucuk"><input type="checkbox" checked={tumHesaplar} onChange={e => ayarla({ tum: e.target.checked ? '1' : '' })} /> Hareketsizleri de göster</label>
          </>
        )}
        {g === 'nakit' && (
          <select value={url.get('kirilim') ?? 'ay'} onChange={e => ayarla({ kirilim: e.target.value })} aria-label="Kırılım">
            <option value="ay">Aylık</option><option value="gun">Günlük</option>
          </select>
        )}
        {g === 'cari' && (
          <>
            <form className="arama genis" onSubmit={(e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }}>
              <Search size={16} className="soluk" />
              <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder="Cari kodu ya da adı" aria-label="Ara" />
            </form>
            <select value={url.get('siralama') ?? 'hacim'} onChange={e => ayarla({ siralama: e.target.value })} aria-label="Sıralama">
              <option value="hacim">En çok işlem gören</option><option value="tahsilat">En çok tahsilat</option><option value="odeme">En çok ödeme</option><option value="son">Son işlem</option>
            </select>
          </>
        )}
        {g === 'cek' && (
          <select value={url.get('durum') ?? 'acik'} onChange={e => ayarla({ durum: e.target.value })} aria-label="Durum">
            <option value="acik">Açık (portföy, tahsilde, verilen)</option><option value="tumu">Tümü</option>
          </select>
        )}
      </div>

      {g === 'ozet' && (ozet.isPending ? <Yukleniyor /> : ozet.isError ? <Hata hata={ozet.error} /> : ozet.data && (() => {
        const o = ozet.data
        const kat = (k: string) => o.kategoriler.find(x => x.kategori === k)
        const tahsilat = (kat('Tahsilat')?.giris ?? 0) - (kat('Tahsilat')?.cikis ?? 0)
        const odeme = (kat('Odeme')?.cikis ?? 0) - (kat('Odeme')?.giris ?? 0)
        const hareketYetkisi = o.yetki.kasaHareket || o.yetki.bankaHareket
        return (
          <>
            <div className="gostergeler">
              {o.yetki.kasa && <Gosterge baslik="Kasa" ikon={Wallet} renk="yesil" deger={para(o.kasaTL)} alt="güncel bakiye" />}
              {o.yetki.banka && <Gosterge baslik="Banka" ikon={Landmark} renk="mavi" deger={para(o.bankaTL)} alt="güncel bakiye" />}
              {hareketYetkisi && <Gosterge baslik="Tahsilat" ikon={ArrowDownLeft} renk="mor" deger={para(tahsilat)} alt="seçili dönem (nakit, havale, POS, çek tahsili)" />}
              {hareketYetkisi && <Gosterge baslik="Ödeme" ikon={ArrowUpRight} renk="kirmizi" deger={para(odeme)} alt="seçili dönem (kasa ve bankadan)" />}
            </div>
            {o.yetki.cek && o.musteriCeki && o.kendiCeki && (o.musteriCeki.adet > 0 || o.kendiCeki.adet > 0) && (
              <div className="gostergeler">
                {o.musteriCeki.adet > 0 && <Gosterge baslik="Portföydeki müşteri çeki" ikon={FileText} renk="yesil" deger={para(o.musteriCeki.tutar)} alt={`${sayi(o.musteriCeki.adet)} çek/senet · 30 gün içinde ${para(o.musteriCeki.gun30)}`} />}
                {o.kendiCeki.adet > 0 && <Gosterge baslik="Ödenecek kendi çekimiz" ikon={CalendarClock} renk="turuncu" deger={para(o.kendiCeki.tutar - o.kendiCeki.vadesiGecmisTutar)} alt={`vadesi gelmemiş · 30 gün içinde ${para(o.kendiCeki.gun30)}`} />}
              </div>
            )}
            {o.tutarsizHesap > 0 && (
              <p className="uyari"><AlertTriangle size={16} /> {sayi(o.tutarsizHesap)} hesabın kart toplamı hareketlerle tutmuyor (Verim'deki kart bakiyesi farklı görünür).
                <button className="baglanti" onClick={() => ayarla({ gorunum: 'hesap', tum: '1' })}>Hesaplar</button></p>
            )}
            {o.yetki.cek && o.kendiCeki && o.kendiCeki.vadesiGecmis > 0 && (
              <p className="uyari"><AlertTriangle size={16} /> Vadesi geçtiği hâlde durumu "kendi çekimiz" olan {sayi(o.kendiCeki.vadesiGecmis)} çek var ({para(o.kendiCeki.vadesiGecmisTutar)}); ödendiği Verim'e işlenmemiş olabilir.
                <button className="baglanti" onClick={() => ayarla({ gorunum: 'cek' })}>Çekler</button></p>
            )}
            <div className="izgara uc">
              {hareketYetkisi && (
                <Kart baslik={`Aylık nakit akışı · ${yil}`} className="genis-2">
                  {o.aylik.length ? <Grafik yukseklik={300} secenek={r => ({
                    legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
                    grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
                    tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
                    xAxis: { type: 'category', data: o.aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
                    yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                    series: [
                      { name: 'Giriş', type: 'bar', barMaxWidth: 22, itemStyle: { color: '#10b981', borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.giris) },
                      { name: 'Çıkış', type: 'bar', barMaxWidth: 22, itemStyle: { color: '#ef4444', borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.cikis) },
                      { name: 'Net', type: 'line', smooth: true, itemStyle: { color: '#6366f1' }, data: o.aylik.map(a => a.giris - a.cikis) },
                    ],
                  })} /> : <Bos metin="Bu yıl hareket yok." />}
                </Kart>
              )}
              {(o.yetki.kasa || o.yetki.banka) && (
                <Kart baslik="En büyük bakiyeler">
                  <table className="basit-tablo">
                    <tbody>{o.enBuyukHesaplar.map(h => (
                      <tr key={h.tur + h.id} className="tiklanir" onClick={() => ekstreAc(h)}>
                        <td><div className="hucre-iki"><strong>{hesapAdi(h)}</strong><span className="soluk">{h.tur === 'kasa' ? 'Kasa' : h.pos ? 'Banka · POS' : 'Banka'}{h.tutarli ? '' : ' · tutarsız'}</span></div></td>
                        <td className={'sag' + (h.bakiye < 0 ? ' eksi-renk' : '')}>{dovizli(h.bakiye, h.doviz)}</td>
                      </tr>))}</tbody>
                  </table>
                  <div className="kart-alt"><button className="baglanti" onClick={() => ayarla({ gorunum: 'hesap' })}>Bütün hesaplar →</button></div>
                </Kart>
              )}
            </div>
            <div className="izgara iki">
              {hareketYetkisi && (
                <Kart baslik="Dönem hareketleri (kategori)">
                  <table className="basit-tablo">
                    <thead><tr><th>Kategori</th><th className="sag">İşlem</th><th className="sag">Giriş</th><th className="sag">Çıkış</th></tr></thead>
                    <tbody>{o.kategoriler.slice().sort((a, b) => b.giris + b.cikis - a.giris - a.cikis).map(k => (
                      <tr key={k.kategori} className={k.kategori === 'IcTransfer' || k.kategori === 'Acilis' ? 'soluk' : ''}>
                        <td>{finansKategori[k.kategori] ?? k.kategori}</td><td className="sag">{sayi(k.adet)}</td><td className="sag">{para(k.giris)}</td><td className="sag">{para(k.cikis)}</td>
                      </tr>))}</tbody>
                  </table>
                </Kart>
              )}
              {o.dovizler.length > 0 && (
                <Kart baslik="Döviz bazında bakiye">
                  <table className="basit-tablo">
                    <thead><tr><th>Hesap</th><th>Döviz</th><th className="sag">Bakiye</th><th className="sag">TL (güncel kur)</th></tr></thead>
                    <tbody>{o.dovizler.map(d => (
                      <tr key={d.tur + d.doviz}><td>{d.tur === 'kasa' ? 'Kasa' : 'Banka'}</td><td>{d.doviz}</td><td className="sag">{dovizli(d.bakiye, d.doviz)}</td><td className="sag">{para(d.bakiyeTL)}</td></tr>))}</tbody>
                  </table>
                </Kart>
              )}
            </div>
            <p className="not soluk">{o.not}</p>
          </>
        )
      })())}

      {g === 'hesap' && (hesap.isError ? <Hata hata={hesap.error} /> : (() => {
        const liste = (hesap.data?.hesaplar ?? []).filter(h => (!tur || h.tur === tur) && (tumHesaplar || h.hareket > 0 || Math.abs(h.bakiye) > 0.005))
        return (
          <>
            <div className="gostergeler uclu">
              <Gosterge baslik="Hesap" ikon={Landmark} renk="mavi" deger={hesap.data ? sayi(liste.length) : '–'} alt={hesap.data ? `${sayi(liste.filter(h => h.tur === 'kasa').length)} kasa · ${sayi(liste.filter(h => h.tur === 'banka').length)} banka` : undefined} />
              <Gosterge baslik="Toplam bakiye (TL)" ikon={Wallet} renk="yesil" deger={hesap.data ? para(liste.reduce((t, h) => t + h.bakiyeTL, 0)) : '–'} alt={hesap.data ? `kur tarihi ${tarih(hesap.data.kurTarihi)}` : undefined} />
              <Gosterge baslik="Eksi bakiyeli" ikon={AlertTriangle} renk="kirmizi" deger={hesap.data ? sayi(liste.filter(h => h.bakiye < -0.005).length) : '–'} alt="açılış ters girilmiş ya da kredi hesabı olabilir" />
            </div>
            <Tablo satirlar={hesap.data ? liste : undefined} sutunlar={hesapSutun} yukleniyor={hesap.isFetching} yukseklik="calc(100vh - 360px)" onSatir={ekstreAc} />
            {hesap.data && <p className="not soluk">{hesap.data.not} Satıra tıklayınca hesap ekstresi açılır.</p>}
          </>
        )
      })())}

      {g === 'nakit' && (nakit.isPending ? <Yukleniyor /> : nakit.isError ? <Hata hata={nakit.error} /> : nakit.data && <NakitGorunumu n={nakit.data} />)}

      {g === 'cari' && (cari.isError ? <Hata hata={cari.error} /> : (
        <>
          <div className="gostergeler uclu">
            <Gosterge baslik="Cari" ikon={FileText} renk="mavi" deger={cari.data ? sayi(cari.data.toplam) : '–'} />
            <Gosterge baslik="Tahsilat" ikon={ArrowDownLeft} renk="yesil" deger={cari.data ? para(cari.data.tahsilat) : '–'} />
            <Gosterge baslik="Ödeme" ikon={ArrowUpRight} renk="kirmizi" deger={cari.data ? para(cari.data.odeme) : '–'} />
          </div>
          <Tablo satirlar={cari.data?.cariler} sutunlar={cariSutun} yukleniyor={cari.isFetching} yukseklik="calc(100vh - 360px)" onSatir={c => git(`/cari/${c.cariId}`)} />
          {cari.data && <p className="not soluk">{sayi(cari.data.toplam)} cari (ilk 1.000 gösterilir). {cari.data.not}</p>}
        </>
      ))}

      {g === 'cek' && (cek.isPending ? <Yukleniyor /> : cek.isError ? <Hata hata={cek.error} /> : cek.data && (
        cek.data.cekler.length ? (
          <>
            <div className="gostergeler">
              <Gosterge baslik="Tahsil edilecek (alınan)" ikon={ArrowDownLeft} renk="yesil" deger={para(cek.data.musteri.tutar)} alt={`${sayi(cek.data.musteri.adet)} çek/senet · vadesi geçmiş ${sayi(cek.data.musteri.vadesiGecmis)}`} />
              <Gosterge baslik="30 gün içinde tahsil" ikon={CalendarClock} renk="mavi" deger={para(cek.data.musteri.gun30)} />
              <Gosterge baslik="Ödenecek (verilen)" ikon={ArrowUpRight} renk="kirmizi" deger={para(cek.data.kendi.tutar - cek.data.kendi.vadesiGecmisTutar)} alt={`vadesi gelmemiş · toplam ${sayi(cek.data.kendi.adet)} çek`} />
              <Gosterge baslik="30 gün içinde ödenecek" ikon={CalendarClock} renk="turuncu" deger={para(cek.data.kendi.gun30)} />
            </div>
            {cek.data.takvim.length > 0 && (
              <Kart baslik="Vade takvimi (açık çek ve senetler)">
                <Grafik yukseklik={280} secenek={r => ({
                  legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
                  grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
                  tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
                  xAxis: { type: 'category', data: cek.data!.takvim.map(t => (t.ay === 'gecmis' ? 'Vadesi geçmiş' : ayEtiketi(t.ay))), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
                  yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                  series: [
                    { name: 'Tahsil edilecek', type: 'bar', barMaxWidth: 22, itemStyle: { color: '#10b981', borderRadius: [5, 5, 0, 0] }, data: cek.data!.takvim.map(t => t.musteri) },
                    { name: 'Ödenecek', type: 'bar', barMaxWidth: 22, itemStyle: { color: '#ef4444', borderRadius: [5, 5, 0, 0] }, data: cek.data!.takvim.map(t => t.kendi) },
                  ],
                })} />
              </Kart>
            )}
            <Tablo satirlar={cek.data.cekler} sutunlar={cekSutun} yukseklik={520} onSatir={c => c.cariId && git(`/cari/${c.cariId}`)} />
            <p className="not soluk">{cek.data.not}</p>
          </>
        ) : <Bos metin="Çek / senet kaydı yok." />
      ))}

    </div>
  )
}

function NakitGorunumu({ n }: { n: NakitAkisi }) {
  const donemler = [...new Set(n.satirlar.map(s => s.donem))].sort()
  const net = (d: string, k: string) => { const s = n.satirlar.find(x => x.donem === d && x.kategori === k); return s ? s.giris - s.cikis : 0 }
  const tablo = donemler.map(d => ({
    donem: d, tahsilat: net(d, 'Tahsilat'), odeme: -net(d, 'Odeme'), banka: net(d, 'BankaIslemi'), diger: net(d, 'Diger'),
    transfer: n.satirlar.filter(x => x.donem === d && x.kategori === 'IcTransfer').reduce((t, x) => t + x.giris, 0),
  }))
  const etiket = (d: string) => (n.kirilim === 'ay' ? ayEtiketi(d) : tarih(d))
  if (!donemler.length) return <Bos metin="Seçili dönemde kasa/banka hareketi yok." />
  return (
    <>
      <Kart baslik="Dış nakit akışı (iç transfer ve açılış hariç)">
        <Grafik yukseklik={320} secenek={r => ({
          legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
          grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
          tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
          xAxis: { type: 'category', data: donemler.map(etiket), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
          yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
          series: [
            ...disKategoriler.map(k => ({ name: finansKategori[k], type: 'bar', stack: 'a', barMaxWidth: 26, itemStyle: { color: kategoriRenk[k] }, data: donemler.map(d => net(d, k)) })),
            { name: 'Net', type: 'line', smooth: true, itemStyle: { color: '#6366f1' }, data: donemler.map(d => disKategoriler.reduce((t, k) => t + net(d, k), 0)) },
          ],
        })} />
      </Kart>
      <Kart baslik="Dönem tablosu">
        <div className="yatay-kaydir">
          <table className="basit-tablo">
            <thead><tr><th>Dönem</th><th className="sag">Tahsilat</th><th className="sag">Ödeme</th><th className="sag">Banka işlemi</th><th className="sag">Diğer</th><th className="sag">Net</th><th className="sag soluk">İç transfer</th></tr></thead>
            <tbody>{tablo.map(t => (
              <tr key={t.donem}><td>{etiket(t.donem)}</td><td className="sag iyi-renk">{para(t.tahsilat)}</td><td className="sag eksi-renk">{para(t.odeme)}</td>
                <td className="sag">{para(t.banka)}</td><td className="sag">{para(t.diger)}</td><td className="sag kalin">{para(t.tahsilat - t.odeme + t.banka + t.diger)}</td><td className="sag soluk">{para(t.transfer)}</td></tr>))}</tbody>
          </table>
        </div>
      </Kart>
      <Kart baslik="İşlem türleri">
        <table className="basit-tablo">
          <thead><tr><th>İşlem</th><th>Kaynak</th><th>Kategori</th><th className="sag">Adet</th><th className="sag">Giriş</th><th className="sag">Çıkış</th></tr></thead>
          <tbody>{n.kodlar.map(k => (
            <tr key={k.kaynak + k.islemKodu}><td>{finansIslem[k.islemKodu ?? ''] ?? k.islemKodu}</td><td>{k.kaynak === 'kasa' ? 'Kasa' : 'Banka'}</td><td>{finansKategori[k.kategori]}</td>
              <td className="sag">{sayi(k.adet)}</td><td className="sag">{para(k.giris)}</td><td className="sag">{para(k.cikis)}</td></tr>))}</tbody>
        </table>
      </Kart>
      <p className="not soluk">{n.not}</p>
    </>
  )
}
