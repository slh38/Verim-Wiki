import type { ColDef } from 'ag-grid-community'
import { AlarmClock, Ban, ChevronLeft, ChevronRight, ClipboardList, Clock, PackageX, Search, Timer, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useAcikSiparis, useSiparisListesi, useSiparisOzet } from '../api/sorgular'
import type { AcikRaporu, SiparisSatiri } from '../api/tipler'
import { ayEtiketi, kisa, para, sayi, siparisDurumu, siparisTuru, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const BOYUT = 100
const gorunumler = [['liste', 'Sipariş listesi'], ['ozet', 'Özet'], ['acik', 'Açık siparişler']] as const
type Gorunum = (typeof gorunumler)[number][0]
type Acik = AcikRaporu['satirlar'][number]
type Bekleyen = AcikRaporu['stoklar'][number]

export function SiparisRaporu() {
  const { ben } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const g = (gorunumler.find(x => x[0] === url.get('gorunum'))?.[0] ?? 'liste') as Gorunum
  const ayarla = (d: Record<string, string>) => {
    const y = new URLSearchParams(url)
    for (const [k, v] of Object.entries(d)) if (v) y.set(k, v); else y.delete(k)
    if (!('sayfa' in d)) y.delete('sayfa')
    setUrl(y, { replace: true })
  }
  const vars = hazirDonem('ay', yil)
  const donem: Donem = { bas: url.get('bas') ?? vars.bas, bit: url.get('bit') ?? vars.bit, hazir: url.get('bas') ? undefined : 'ay' }
  const dd = apiDonem(donem)
  const [aramaMetni, setAramaMetni] = useState(url.get('ara') ?? '')
  useEffect(() => sonRaporEkle('Sipariş Raporu', '/siparis'), [])

  const sayfa = +(url.get('sayfa') ?? 1)
  const tur = url.get('tur') ?? ''
  const liste = useSiparisListesi({ ...dd, tur, durum: url.get('durum') ?? '', kanal: url.get('kanal') ?? '', kargo: url.get('kargo') ?? '',
    cari: url.get('cari') ?? '', ara: url.get('ara') ?? '', siralama: url.get('siralama') ?? '', sayfa, boyut: BOYUT }, g === 'liste')
  const ozet = useSiparisOzet({ ...dd, tur: tur || 'alinan' }, g !== 'acik')
  const acik = useAcikSiparis({ tur: tur || 'alinan', cari: url.get('cari') ?? '', ara: url.get('ara') ?? '' }, g === 'acik')

  const sutunlar = useMemo<ColDef<SiparisSatiri>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 105, valueFormatter: p => tarih(p.value), pinned: 'left' },
    { field: 'no', headerName: 'Sipariş no', width: 140 },
    { field: 'cariAd', headerName: 'Cari', flex: 2, minWidth: 180 },
    { ...ikincil, field: 'kanal', headerName: 'Kanal', width: 85 },
    { ...ikincil, field: 'kargo', headerName: 'Kargo', width: 150 },
    { field: 'durum', headerName: 'Durum', width: 125, valueFormatter: p => siparisDurumu[p.value] ?? p.value ?? '',
      cellClassRules: { 'eksi-renk': p => p.value === 'SP_IptalEdildi', 'iyi-renk': p => p.value === 'SP_Karsilandi' } },
    { ...ikincil, field: 'teslim', headerName: 'Teslim', width: 105, valueFormatter: p => tarih(p.value) },
    sayiSutun<SiparisSatiri>('kalan', 'Kalan', sayi, { width: 85 }),
    sayiSutun<SiparisSatiri>('genelToplam', 'Genel toplam', sayi, { width: 130, cellClass: 'kalin' }),
    { ...ikincil, field: 'ilkFatura', headerName: 'Faturalandı', width: 115, valueFormatter: p => tarih(p.value) },
  ], [])
  const acikSutun = useMemo<ColDef<Acik>[]>(() => [
    { field: 'teslim', headerName: 'Teslim', width: 105, valueFormatter: p => tarih(p.value), pinned: 'left' },
    sayiSutun<Acik>('gecikme', 'Gecikme (gün)', n => (n ? sayi(n) : ''), { width: 120, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) > 0 } }),
    { field: 'no', headerName: 'Sipariş', width: 130 },
    { field: 'tarih', headerName: 'Sipariş tarihi', width: 115, valueFormatter: p => tarih(p.value) },
    { field: 'cariAd', headerName: 'Cari', flex: 1, minWidth: 160 },
    { field: 'ad', headerName: 'Ürün', flex: 2, minWidth: 200, valueGetter: p => [p.data?.kod, p.data?.ad, p.data?.varyant].filter(Boolean).join(' · ') },
    { field: 'durum', headerName: 'Durum', width: 120, valueFormatter: p => siparisDurumu[p.value] ?? p.value ?? '' },
    sayiSutun<Acik>('kalan', 'Kalan', sayi, { width: 90, cellClass: 'kalin' }),
    sayiSutun<Acik>('kalanTutar', 'Kalan tutar', sayi, { width: 125 }),
  ], [])
  const stokSutun = useMemo<ColDef<Bekleyen>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 110 },
    { field: 'ad', headerName: 'Ürün', flex: 2, minWidth: 200 },
    sayiSutun<Bekleyen>('siparis', 'Sipariş', sayi, { width: 90 }),
    sayiSutun<Bekleyen>('kalan', 'Bekleyen', sayi, { width: 100, cellClass: 'kalin' }),
    sayiSutun<Bekleyen>('mevcut', 'Mevcut', sayi, { width: 100 }),
    sayiSutun<Bekleyen>('eksik', 'Eksik', n => (n ? sayi(n) : ''), { width: 100, cellClassRules: { 'eksi-renk': p => (p.value ?? 0) > 0 } }),
    { field: 'enErkenTeslim', headerName: 'En erken teslim', width: 130, valueFormatter: p => tarih(p.value) },
  ], [])
  const toplamSayfa = Math.max(1, Math.ceil((liste.data?.toplam ?? 0) / BOYUT))
  const o = ozet.data
  const iptal = o?.durumlar.filter(d => d.durum === 'SP_IptalEdildi').reduce((t, d) => t + d.adet, 0) ?? 0
  const toplamAdet = o?.durumlar.reduce((t, d) => t + d.adet, 0) ?? 0
  const acikAdet = o?.durumlar.filter(d => !['SP_Karsilandi', 'SP_Tamamlandi', 'SP_IptalEdildi'].includes(d.durum ?? '')).reduce((t, d) => t + d.adet, 0) ?? 0

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Sipariş Raporları" aciklama="Durum Verim'deki sipariş durum kodundan. Siparişe tıklayınca kalemleri ve bağlı faturaları açılır." />
      {g !== 'acik' && <DonemSecici donem={donem} yil={yil} degisti={d => ayarla({ bas: d.bas, bit: d.bit })} />}
      <div className="kart suzgec">
        <div className="segment" role="tablist">
          {gorunumler.map(([k, a]) => <button key={k} className={g === k ? 'etkin' : ''} onClick={() => ayarla({ gorunum: k === 'liste' ? '' : k })}>{a}</button>)}
        </div>
        <select value={tur} onChange={e => ayarla({ tur: e.target.value })} aria-label="Tür">
          {g === 'liste' && <option value="">Bütün türler</option>}
          <option value={g === 'liste' ? 'alinan' : ''}>Alınan sipariş</option><option value="verilen">Verilen sipariş</option><option value="teklif">Teklifler</option>
        </select>
        {g === 'liste' && (
          <>
            <select value={url.get('durum') ?? ''} onChange={e => ayarla({ durum: e.target.value })} aria-label="Durum">
              <option value="">Bütün durumlar</option><option value="acik">Açık</option><option value="kapali">Kapalı</option>
              {Object.entries(siparisDurumu).map(([k, a]) => <option key={k} value={k}>{a}</option>)}
            </select>
            {(o?.kanallar.length ?? 0) > 1 && (
              <select value={url.get('kanal') ?? ''} onChange={e => ayarla({ kanal: e.target.value })} aria-label="Kanal">
                <option value="">Bütün kanallar</option>
                {o!.kanallar.map(k => <option key={k.kanal} value={k.kanal?.startsWith('(') ? '-' : k.kanal ?? ''}>{k.kanal}</option>)}
              </select>
            )}
          </>
        )}
        <form className="arama genis" onSubmit={(e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }}>
          <Search size={16} className="soluk" />
          <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder={g === 'acik' ? 'Ürün, sipariş no ya da cari' : 'Sipariş no, pazar yeri no, kargo takip no, cari'} aria-label="Ara" />
        </form>
      </div>
      {url.get('cari') && <p className="uyari">Tek cari süzülüyor. <button className="baglanti" onClick={() => ayarla({ cari: '' })}>Süzgeci kaldır</button></p>}

      {g === 'liste' && (
        <>
          {liste.isError && <Hata hata={liste.error} />}
          <div className="gostergeler">
            <Gosterge baslik="Sipariş" ikon={ClipboardList} renk="mavi" deger={liste.data ? sayi(liste.data.ozet.adet) : '–'} alt={`${tarih(dd.bas)} – ${tarih(donem.bit)}`} />
            <Gosterge baslik="Ara toplam (KDV hariç)" ikon={Wallet} renk="mor" deger={liste.data ? para(liste.data.ozet.araToplamTL) : '–'} />
            <Gosterge baslik="Genel toplam" ikon={Wallet} renk="yesil" deger={liste.data ? para(liste.data.ozet.genelToplamTL) : '–'} alt="TL, KDV dahil" />
            <Gosterge baslik="Ort. faturalama süresi" ikon={Timer} renk="turuncu" deger={o?.ortFaturalamaGun != null ? `${sayi(o.ortFaturalamaGun)} gün` : '–'} alt="Sipariş → ilk fatura" />
          </div>
          <Tablo satirlar={liste.data?.kayitlar} sutunlar={sutunlar} yukleniyor={liste.isFetching} yukseklik="calc(100vh - 330px)" onSatir={r => git(`/siparis/${r.id}`)} />
          <div className="sayfalama">
            <span className="soluk">{sayi(liste.data?.toplam ?? 0)} sipariş</span>
            <button className="ikon-dugme" disabled={sayfa <= 1} onClick={() => ayarla({ sayfa: String(sayfa - 1) })} aria-label="Önceki"><ChevronLeft size={18} /></button>
            <span>{sayfa} / {toplamSayfa}</span>
            <button className="ikon-dugme" disabled={sayfa >= toplamSayfa} onClick={() => ayarla({ sayfa: String(sayfa + 1) })} aria-label="Sonraki"><ChevronRight size={18} /></button>
          </div>
        </>
      )}

      {g === 'ozet' && (ozet.isPending ? <Yukleniyor /> : ozet.isError ? <Hata hata={ozet.error} /> : o && (
        <>
          <div className="gostergeler">
            <Gosterge baslik="Sipariş" ikon={ClipboardList} renk="mavi" deger={sayi(toplamAdet)} alt={siparisTuru[o.durumlar[0]?.tur ?? ''] ?? ''} />
            <Gosterge baslik="Açık" ikon={Clock} renk="turuncu" deger={sayi(acikAdet)} alt="Karşılanmamış / iptal olmamış" />
            <Gosterge baslik="İptal" ikon={Ban} renk="kirmizi" deger={sayi(iptal)} alt={toplamAdet ? `%${sayi(+(100 * iptal / toplamAdet).toFixed(2))}` : ''} />
            <Gosterge baslik="Ort. faturalama süresi" ikon={Timer} renk="yesil" deger={o.ortFaturalamaGun != null ? `${sayi(o.ortFaturalamaGun)} gün` : '–'} />
          </div>
          <Kart baslik={`Aylık sipariş · ${yil}`}>
            <Grafik yukseklik={290} secenek={r => ({
              legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
              grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
              tooltip: { trigger: 'axis' },
              xAxis: { type: 'category', data: o.aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
              yAxis: [
                { type: 'value', name: 'Adet', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                { type: 'value', name: 'İptal', axisLabel: { color: r.soluk }, splitLine: { show: false } },
              ],
              series: [
                { name: 'Sipariş', type: 'bar', barMaxWidth: 26, itemStyle: { borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.adet) },
                { name: 'İptal', type: 'line', yAxisIndex: 1, smooth: true, itemStyle: { color: '#ef4444' }, data: o.aylik.map(a => a.iptal) },
              ],
            })} />
          </Kart>
          <div className="izgara iki">
            <Kart baslik="Kanallar">
              <table className="basit-tablo">
                <thead><tr><th>Kanal</th><th className="sag">Sipariş</th><th className="sag">Tutar</th><th className="sag">İptal</th><th className="sag">Faturalama</th></tr></thead>
                <tbody>{o.kanallar.map(k => (
                  <tr key={k.kanal} className="tiklanir" onClick={() => ayarla({ gorunum: '', kanal: k.kanal?.startsWith('(') ? '-' : k.kanal ?? '' })}>
                    <td>{k.kanal}</td><td className="sag">{sayi(k.adet)}</td><td className="sag">{para(k.tutar)}</td>
                    <td className={'sag ' + (k.iptalOrani > 3 ? 'eksi-renk' : '')}>%{sayi(k.iptalOrani)}</td><td className="sag">{k.ortGun != null ? `${sayi(k.ortGun)} gün` : '–'}</td>
                  </tr>))}</tbody>
              </table>
            </Kart>
            <Kart baslik="Duruma ve kargoya göre">
              <table className="basit-tablo">
                <thead><tr><th>Durum</th><th className="sag">Sipariş</th><th className="sag">Tutar</th></tr></thead>
                <tbody>{o.durumlar.map((d, i) => (
                  <tr key={i} className="tiklanir" onClick={() => ayarla({ gorunum: '', durum: d.durum ?? '' })}><td>{siparisDurumu[d.durum ?? ''] ?? d.durum}</td><td className="sag">{sayi(d.adet)}</td><td className="sag">{para(d.tutar)}</td></tr>))}</tbody>
              </table>
              {o.kargolar.some(k => !k.kargo?.startsWith('(')) && (
                <table className="basit-tablo" style={{ marginTop: 12 }}>
                  <thead><tr><th>Kargo</th><th className="sag">Sipariş</th></tr></thead>
                  <tbody>{o.kargolar.map(k => <tr key={k.kargo}><td>{k.kargo}</td><td className="sag">{sayi(k.adet)}</td></tr>)}</tbody>
                </table>
              )}
            </Kart>
          </div>
          <p className="not soluk">{o.not}</p>
        </>
      ))}

      {g === 'acik' && (acik.isPending ? <Yukleniyor /> : acik.isError ? <Hata hata={acik.error} /> : acik.data && (
        <>
          <div className="gostergeler uclu">
            <Gosterge baslik="Açık sipariş satırı" ikon={ClipboardList} renk="mavi" deger={sayi(acik.data.satirSayisi)} />
            <Gosterge baslik="Bekleyen tutar (KDV hariç)" ikon={Wallet} renk="mor" deger={para(acik.data.kalanTutar)} />
            <Gosterge baslik="Teslimi geçmiş" ikon={AlarmClock} renk={acik.data.geciken ? 'kirmizi' : 'yesil'} deger={sayi(acik.data.geciken)} alt="satır" />
          </div>
          {acik.data.satirlar.length ? (
            <>
              <Kart baslik="Stok bazında bekleyen" sag={<PackageX size={18} className="soluk" />}>
                <Tablo satirlar={acik.data.stoklar} sutunlar={stokSutun} yukseklik={Math.min(380, 70 + acik.data.stoklar.length * 42)} onSatir={s => git(`/stok/${s.stokId}`)} />
              </Kart>
              <Kart baslik="Açık sipariş satırları (teslim tarihine göre)">
                <Tablo satirlar={acik.data.satirlar} sutunlar={acikSutun} yukseklik={480} onSatir={s => git(`/siparis/${s.siparisId}`)} />
              </Kart>
            </>
          ) : <Bos metin="Açık sipariş yok." />}
          <p className="not soluk">{acik.data.not}</p>
        </>
      ))}
    </div>
  )
}
