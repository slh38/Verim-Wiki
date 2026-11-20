import type { ColDef } from 'ag-grid-community'
import { Ban, ChevronLeft, ChevronRight, FileText, Landmark, Percent, Receipt, Search, ShieldAlert } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useEBelge, useFaturaListesi, useFaturaOzet, useKdv, useTutarsiz } from '../api/sorgular'
import type { Dagilim, FaturaSatiri } from '../api/tipler'
import { ayEtiketi, islemAdi, isoGun, kisa, para, sayi, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, IslemRozeti, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

const BOYUT = 100
const gorunumler = [['liste', 'Fatura listesi'], ['ozet', 'Özet'], ['kdv', 'KDV'], ['ebelge', 'Kontroller']] as const
type Gorunum = (typeof gorunumler)[number][0]

export const faturaSutunlari = (): ColDef<FaturaSatiri>[] => [
  { field: 'tarih', headerName: 'Tarih', width: 105, valueFormatter: p => tarih(p.value), pinned: 'left' },
  { field: 'no', headerName: 'Fatura no', width: 170 },
  { field: 'tur', headerName: 'Tür', width: 150, valueFormatter: p => islemAdi[p.value] ?? p.value ?? '', cellRenderer: (p: { value: string | null }) => <IslemRozeti kod={p.value} /> },
  { field: 'cariAd', headerName: 'Cari', flex: 2, minWidth: 200 },
  { ...ikincil, field: 'kanal', headerName: 'Kanal', width: 90 },
  { ...ikincil, field: 'odeme', headerName: 'Ödeme', width: 110 },
  sayiSutun<FaturaSatiri>('araToplam', 'Ara toplam', sayi, { width: 125 }),
  sayiSutun<FaturaSatiri>('kdv', 'KDV', sayi, { width: 110 }),
  sayiSutun<FaturaSatiri>('genelToplam', 'Genel toplam', sayi, { width: 135, cellClass: 'kalin' }),
  { ...ikincil, field: 'doviz', headerName: 'Döviz', width: 75 },
  { ...ikincil, headerName: 'e-Belge', width: 140, valueGetter: p => (!p.data ? '' : !p.data.eBelge ? '—' : `${(p.data.senaryo ?? '').startsWith('EAr') ? 'e-Arşiv' : p.data.senaryo ? 'e-Fatura' : 'UUID'}${p.data.eDurum ? ' · ' + p.data.eDurum : ''}`) },
  { ...ikincil, field: 'iptal', headerName: 'İptal', width: 80, valueFormatter: p => (p.value ? 'İptal' : ''), cellClassRules: { 'eksi-renk': p => !!p.value } },
]

export function FaturaRaporu() {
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
  const varsayilan = hazirDonem('ay', yil)
  const donem: Donem = { bas: url.get('bas') ?? varsayilan.bas, bit: url.get('bit') ?? varsayilan.bit, hazir: url.get('bas') ? undefined : 'ay' }
  const dd = apiDonem(donem)
  const [aramaMetni, setAramaMetni] = useState(url.get('ara') ?? '')
  useEffect(() => sonRaporEkle('Fatura Raporu', '/fatura'), [])

  const sayfa = +(url.get('sayfa') ?? 1)
  const liste = useFaturaListesi({
    ...dd, tur: url.get('tur') ?? '', ebelge: url.get('ebelge') ?? '', kanal: url.get('kanal') ?? '', odeme: url.get('odeme') ?? '',
    iptal: url.get('iptal') ?? '', cari: url.get('cari') ?? '', ara: url.get('ara') ?? '', siralama: url.get('siralama') ?? '', sayfa, boyut: BOYUT,
  }, g === 'liste')
  const ozet = useFaturaOzet(dd, g === 'ozet' || g === 'liste')
  const kdv = useKdv(dd, g === 'kdv')
  const eb = useEBelge(dd, g === 'ebelge')
  const tutarsiz = useTutarsiz(dd, g === 'ebelge')
  const sutunlar = useMemo(faturaSutunlari, [])
  const toplamSayfa = Math.max(1, Math.ceil((liste.data?.toplam ?? 0) / BOYUT))

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Fatura Raporları" aciklama="Faturaya tıklayınca kalemleri ve e-belge bilgisi açılır. İptal faturalar varsayılan olarak hariç." />
      <DonemSecici donem={donem} yil={yil} degisti={d => ayarla({ bas: d.bas, bit: d.bit })} />
      <div className="segment" role="tablist">
        {gorunumler.map(([k, a]) => <button key={k} className={g === k ? 'etkin' : ''} onClick={() => ayarla({ gorunum: k === 'liste' ? '' : k })}>{a}</button>)}
      </div>

      {g === 'liste' && (
        <>
          <div className="kart suzgec">
            <form className="arama genis" onSubmit={(e: FormEvent) => { e.preventDefault(); ayarla({ ara: aramaMetni.trim() }) }}>
              <Search size={16} className="soluk" />
              <input value={aramaMetni} onChange={e => setAramaMetni(e.target.value)} placeholder="Fatura no, belge no, cari ya da sipariş no" aria-label="Ara" />
            </form>
            <select value={url.get('tur') ?? ''} onChange={e => ayarla({ tur: e.target.value })} aria-label="Tür">
              <option value="">Bütün türler</option><option value="satis">Satış</option><option value="alis">Alış</option><option value="iade">İadeler</option>
              {(liste.data?.turler ?? []).map(t => <option key={t} value={t}>{islemAdi[t] ?? t}</option>)}
            </select>
            <select value={url.get('ebelge') ?? ''} onChange={e => ayarla({ ebelge: e.target.value })} aria-label="e-Belge">
              <option value="">e-Belge: hepsi</option><option value="earsiv">e-Arşiv</option><option value="efatura">e-Fatura</option>
              <option value="senaryosuz">Senaryosuz (UUID var)</option><option value="yok">e-Belgesiz</option>
            </select>
            <select value={url.get('kanal') ?? ''} onChange={e => ayarla({ kanal: e.target.value })} aria-label="Kanal">
              <option value="">Bütün kanallar</option>
              {(ozet.data?.kanallar ?? []).map(k => <option key={k.ad} value={k.ad === '(kanalsız)' ? '-' : k.ad ?? ''}>{k.ad}</option>)}
            </select>
            <select value={url.get('odeme') ?? ''} onChange={e => ayarla({ odeme: e.target.value })} aria-label="Ödeme">
              <option value="">Bütün ödemeler</option>
              {(ozet.data?.odemeler ?? []).map(k => <option key={k.ad} value={k.ad === '(belirtilmemiş)' ? '-' : k.ad ?? ''}>{k.ad}</option>)}
            </select>
            <select value={url.get('iptal') ?? ''} onChange={e => ayarla({ iptal: e.target.value })} aria-label="İptal">
              <option value="">İptaller hariç</option><option value="dahil">İptaller dahil</option><option value="yalniz">Yalnız iptaller</option>
            </select>
          </div>
          {url.get('cari') && <p className="uyari">Tek cari süzülüyor. <button className="baglanti" onClick={() => ayarla({ cari: '' })}>Süzgeci kaldır</button></p>}
          {liste.isError && <Hata hata={liste.error} />}
          <div className="gostergeler">
            <Gosterge baslik="Fatura" ikon={Receipt} renk="mavi" deger={liste.data ? sayi(liste.data.ozet.adet) : '–'} alt={`${tarih(dd.bas)} – ${tarih(donem.bit)}`} />
            <Gosterge baslik="Ara toplam (KDV hariç)" ikon={FileText} renk="mor" deger={liste.data ? para(liste.data.ozet.araToplamTL) : '–'} />
            <Gosterge baslik="KDV" ikon={Percent} renk="turuncu" deger={liste.data ? para(liste.data.ozet.kdvTL) : '–'} />
            <Gosterge baslik="Genel toplam" ikon={Landmark} renk="yesil" deger={liste.data ? para(liste.data.ozet.genelToplamTL) : '–'} alt="TL, KDV dahil" />
          </div>
          <Tablo satirlar={liste.data?.kayitlar} sutunlar={sutunlar} yukleniyor={liste.isFetching} yukseklik="calc(100vh - 330px)" onSatir={r => git(`/fatura/${r.id}`)} />
          <div className="sayfalama">
            <span className="soluk">{sayi(liste.data?.toplam ?? 0)} fatura · {liste.data?.not}</span>
            <button className="ikon-dugme" disabled={sayfa <= 1} onClick={() => ayarla({ sayfa: String(sayfa - 1) })} aria-label="Önceki"><ChevronLeft size={18} /></button>
            <span>{sayfa} / {toplamSayfa}</span>
            <button className="ikon-dugme" disabled={sayfa >= toplamSayfa} onClick={() => ayarla({ sayfa: String(sayfa + 1) })} aria-label="Sonraki"><ChevronRight size={18} /></button>
          </div>
        </>
      )}

      {g === 'ozet' && (ozet.isPending ? <Yukleniyor /> : ozet.isError ? <Hata hata={ozet.error} /> : ozet.data && <OzetGorunumu o={ozet.data} yil={yil} ayarla={ayarla} />)}

      {g === 'kdv' && (kdv.isPending ? <Yukleniyor /> : kdv.isError ? <Hata hata={kdv.error} /> : kdv.data && (
        <>
          <div className="gostergeler uclu">
            <Gosterge baslik="Hesaplanan KDV (satış)" ikon={Percent} renk="yesil" deger={para(kdv.data.hesaplananKdv)} alt={`fatura başlığı: ${para(kdv.data.baslikSatisKdv)}`} />
            <Gosterge baslik="İndirilecek KDV (alış)" ikon={Percent} renk="mor" deger={para(kdv.data.indirilecekKdv)} alt={`fatura başlığı: ${para(kdv.data.baslikAlisKdv)}`} />
            <Gosterge baslik={kdv.data.fark >= 0 ? 'Fark (ödenecek)' : 'Fark (devreden)'} ikon={Landmark} renk={kdv.data.fark >= 0 ? 'turuncu' : 'mavi'} deger={para(Math.abs(kdv.data.fark))} alt="Ön kontrol" />
          </div>
          <div className="izgara iki">
            {(['satis', 'alis'] as const).map(y => (
              <Kart key={y} baslik={y === 'satis' ? 'Satış (iadeler düşülmüş)' : 'Alış (iadeler düşülmüş)'}>
                <table className="basit-tablo">
                  <thead><tr><th>KDV oranı</th><th className="sag">Matrah</th><th className="sag">KDV</th><th className="sag">Satır</th></tr></thead>
                  <tbody>
                    {kdv.data!.satirlar.filter(s => s.yon === y).map(s => (
                      <tr key={String(s.oran)}><td>{s.oran == null ? '(oran yok)' : '%' + sayi(s.oran)}</td><td className="sag">{para(s.matrah)}</td><td className="sag">{para(s.kdv)}</td><td className="sag">{sayi(s.satir)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </Kart>
            ))}
          </div>
          <p className="not soluk">{kdv.data.not}</p>
        </>
      ))}

      {g === 'ebelge' && (eb.isPending ? <Yukleniyor /> : eb.isError ? <Hata hata={eb.error} /> : eb.data && (
        <>
          <div className="izgara iki">
            <Kart baslik="Satış faturalarında e-belge durumu">
              <table className="basit-tablo">
                <thead><tr><th>Tür</th><th>Durum</th><th className="sag">Adet</th><th className="sag">Tutar (KDV dahil)</th></tr></thead>
                <tbody>{eb.data.durumlar.map((d, i) => <tr key={i}><td>{d.senaryo}</td><td>{d.durum}</td><td className="sag">{sayi(d.adet)}</td><td className="sag">{para(d.tutar)}</td></tr>)}</tbody>
              </table>
            </Kart>
            <Kart baslik="e-Belgesi olmayan satış faturaları (seriye göre)">
              {eb.data.eBelgesizSeriler.length ? (
                <table className="basit-tablo">
                  <thead><tr><th>Seri</th><th className="sag">Adet</th><th className="sag">Tutar</th></tr></thead>
                  <tbody>{eb.data.eBelgesizSeriler.map(s => (
                    <tr key={s.seri} className="tiklanir" onClick={() => ayarla({ gorunum: '', ebelge: 'yok', tur: 'satis', ara: s.seri && s.seri !== '(numarasız)' ? s.seri : '' })}>
                      <td>{s.seri}</td><td className="sag">{sayi(s.adet)}</td><td className="sag">{para(s.tutar)}</td></tr>))}</tbody>
                </table>
              ) : <Bos metin="Bütün satış faturalarının e-belgesi var." />}
            </Kart>
          </div>
          <Kart baslik={`Sorunlu e-belgeler (reddedilen, gönderilemeyen, cevap bekleyen) · ${eb.data.sorunlu.length}`} sag={<ShieldAlert size={18} className="soluk" />}>
            {eb.data.sorunlu.length
              ? <Tablo satirlar={eb.data.sorunlu} sutunlar={sutunlar} yukseklik={Math.min(420, 70 + eb.data.sorunlu.length * 42)} onSatir={r => git(`/fatura/${r.id}`)} />
              : <Bos metin="Sorunlu e-belge yok." />}
          </Kart>
          <Kart baslik={`Başlığı satırlarıyla tutmayan faturalar · ${sayi(tutarsiz.data?.adet ?? 0)} (toplam fark ${para(tutarsiz.data?.toplamFark ?? 0)})`}>
            {tutarsiz.isPending ? <Yukleniyor /> : tutarsiz.data?.faturalar.length ? (
              <>
                <table className="basit-tablo">
                  <thead><tr><th>Tarih</th><th>Fatura</th><th>Tür</th><th className="sag">Başlık (TL)</th><th className="sag">Satırlar (TL)</th><th className="sag">Fark</th></tr></thead>
                  <tbody>
                    {tutarsiz.data.faturalar.slice(0, 50).map(t => (
                      <tr key={t.id} className="tiklanir" onClick={() => git(`/fatura/${t.id}`)}>
                        <td>{tarih(t.tarih)}</td><td><div className="hucre-iki"><strong>{t.no}</strong><span className="soluk">{t.cariAd}</span></div></td>
                        <td><IslemRozeti kod={t.tur} /></td><td className="sag">{para(t.baslikAraToplamTL)}</td><td className="sag">{para(t.satirToplamiTL)}</td>
                        <td className={'sag ' + (t.fark < 0 ? 'eksi-renk' : '')}>{para(t.fark)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="not soluk" style={{ marginTop: 8 }}>{tutarsiz.data.not}{tutarsiz.data.faturalar.length > 50 ? ' Burada ilk 50 gösteriliyor.' : ''}</p>
              </>
            ) : <Bos metin="Bütün faturaların başlığı satırlarıyla tutuyor." />}
          </Kart>
          <p className="not soluk">{eb.data.not}</p>
        </>
      ))}
    </div>
  )
}

function OzetGorunumu({ o, yil, ayarla }: { o: NonNullable<ReturnType<typeof useFaturaOzet>['data']>; yil: number; ayarla: (d: Record<string, string>) => void }) {
  const t = (k: string) => o.turler.find(x => x.tur === k)
  const satis = t('FT_Satis'), alis = t('FT_Alis'), si = t('FT_SatisIade')
  const halka = (veri: Dagilim[], olcu: string, alan: 'kanal' | 'odeme' | '') => (
    <Grafik yukseklik={240} onTikla={alan ? e => ayarla({ gorunum: '', tur: 'satis', [alan]: veri[e.dataIndex].ad?.startsWith('(') ? '-' : veri[e.dataIndex].ad ?? '' }) : undefined}
      secenek={r => ({
        tooltip: { trigger: 'item', valueFormatter: (v: unknown) => para(v as number) },
        legend: { type: 'scroll', orient: 'vertical', right: 0, top: 'middle', textStyle: { color: r.soluk } },
        series: [{ type: 'pie', radius: ['50%', '78%'], center: ['35%', '50%'], label: { show: false }, itemStyle: { borderColor: r.yuzey, borderWidth: 2, borderRadius: 4 },
          name: olcu, data: veri.map(d => ({ name: `${d.ad} (${sayi(d.adet)})`, value: Math.round(d.tutar) })) }],
      })} />
  )
  return (
    <>
      <div className="gostergeler">
        <Gosterge baslik="Satış (KDV hariç)" ikon={Receipt} renk="yesil" deger={para(satis?.araToplamTL ?? 0)} alt={`${sayi(satis?.adet ?? 0)} fatura`} />
        <Gosterge baslik="Satış iadesi" ikon={Receipt} renk="kirmizi" deger={para(si?.araToplamTL ?? 0)} alt={`${sayi(si?.adet ?? 0)} fatura · net ${para((satis?.araToplamTL ?? 0) - (si?.araToplamTL ?? 0))}`} />
        <Gosterge baslik="Alış (KDV hariç)" ikon={FileText} renk="mor" deger={para(alis?.araToplamTL ?? 0)} alt={`${sayi(alis?.adet ?? 0)} fatura`} />
        <Gosterge baslik="İptal" ikon={Ban} renk="turuncu" deger={sayi(o.iptaller.adet)} alt={para(o.iptaller.tutar) + ' (hariç tutuldu)'} />
      </div>
      <Kart baslik={`Aylık fatura tutarları (KDV hariç) · ${yil}`}>
        <Grafik yukseklik={300} secenek={r => ({
          legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
          grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
          tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
          xAxis: { type: 'category', data: o.aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
          yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
          series: [
            { name: 'Satış', type: 'bar', barMaxWidth: 20, itemStyle: { color: r.satis, borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.satis) },
            { name: 'Alış', type: 'bar', barMaxWidth: 20, itemStyle: { color: r.alis, borderRadius: [5, 5, 0, 0] }, data: o.aylik.map(a => a.alis) },
            { name: 'Satış iadesi', type: 'line', smooth: true, itemStyle: { color: r.iade }, data: o.aylik.map(a => a.satisIade) },
          ],
        })} />
      </Kart>
      <div className="izgara uc">
        <Kart baslik="Satış kanalları">{o.kanallar.length ? halka(o.kanallar, 'Kanal', 'kanal') : <Bos metin="Veri yok" />}</Kart>
        <Kart baslik="Ödeme şekli (KDV dahil)">{o.odemeler.length ? halka(o.odemeler, 'Ödeme', 'odeme') : <Bos metin="Veri yok" />}</Kart>
        <Kart baslik="e-Belge (satış)">{o.eBelge.length ? halka(o.eBelge, 'e-Belge', '') : <Bos metin="Veri yok" />}</Kart>
      </div>
      {o.subeler.length > 1 && (
        <Kart baslik="Şubelere göre satış (KDV hariç)">
          <Grafik yukseklik={Math.max(200, o.subeler.length * 30)} secenek={r => ({
            grid: { left: 8, right: 60, top: 8, bottom: 8, containLabel: true },
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => para(v as number) },
            xAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
            yAxis: { type: 'category', inverse: true, data: o.subeler.map(s => s.ad), axisLabel: { color: r.metin }, axisTick: { show: false }, axisLine: { show: false } },
            series: [{ type: 'bar', barMaxWidth: 18, itemStyle: { borderRadius: [0, 6, 6, 0] }, label: { show: true, position: 'right', color: r.soluk, formatter: (p: { value: number }) => kisa(p.value) }, data: o.subeler.map(s => s.tutar) }],
          })} />
        </Kart>
      )}
      <p className="not soluk">{o.not} Dönem: {tarih(o.bas)} – {tarih(isoGun(new Date(Date.parse(o.bit) - 864e5)))}.</p>
    </>
  )
}
