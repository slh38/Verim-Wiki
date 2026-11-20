import type { ColDef } from 'ag-grid-community'
import { AlarmClock, ArrowLeft, Banknote, Scale, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useCari, useEkstre } from '../api/sorgular'
import type { EkstreSatiri } from '../api/tipler'
import { ayEtiketi, cariTurleri, dovizli, kisa, para, sayi, tarih } from '../bicim'
import { DonemSecici, apiDonem, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, IslemRozeti, Kart, YazdirDugmesi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { kovaRenk, kovalar } from './CariRaporu'

const sekmeler = [['ozet', 'Özet'], ['ekstre', 'Ekstre'], ['urun', 'Aldığı ürünler']] as const
type Sekme = (typeof sekmeler)[number][0]

export function CariKarti() {
  const id = Number(useParams().id)
  const { ben, yetki } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const git = useNavigate()
  const q = useCari(id)
  const [sekme, setSekme] = useState<Sekme>('ozet')
  const [donem, setDonem] = useState<Donem>(() => hazirDonem('yil', yil))
  const ekstre = useEkstre(id, apiDonem(donem), sekme === 'ekstre')

  const ekstreSutun = useMemo<ColDef<EkstreSatiri>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 110, valueFormatter: p => tarih(p.value) },
    { ...ikincil, field: 'vade', headerName: 'Vade', width: 110, valueFormatter: p => tarih(p.value) },
    { field: 'islem', headerName: 'İşlem', flex: 1, minWidth: 170, cellRenderer: (p: { value: string | null; data?: EkstreSatiri }) => <IslemRozeti kod={p.data?.islemKodu} metin={p.value} /> },
    { field: 'belgeNo', headerName: 'Belge', width: 170, tooltipField: 'belgeNo' },
    { ...ikincil, field: 'aciklama', headerName: 'Açıklama', flex: 1, minWidth: 160 },
    sayiSutun<EkstreSatiri>('borc', 'Borç', n => (n ? sayi(n) : ''), { width: 130 }),
    sayiSutun<EkstreSatiri>('alacak', 'Alacak', n => (n ? sayi(n) : ''), { width: 130 }),
    sayiSutun<EkstreSatiri>('bakiye', 'Bakiye', sayi, { width: 140, cellClass: 'kalin' }),
  ], [])

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const { kart: k, aylik, vade, satisTutari, enCokAldigi } = q.data
  const d = k.doviz

  return (
    <div className="sayfa">
      <div className="sayfa-baslik">
        <div>
          <Link to="/cari" className="geri"><ArrowLeft size={16} /> Cari listesi</Link>
          <h1>{k.ad}</h1>
          <div className="etiketler">
            <span className="rozet">{k.kod}</span>
            <span className={'rozet ' + (k.durum === 'Pasif' ? 'gri' : 'yesil')}>{k.durum}</span>
            {k.tur && <span className="rozet gri">{cariTurleri[k.tur] ?? k.tur}</span>}
            {k.grup && <span className="rozet gri">{k.grup}</span>}
            {k.il && <span className="rozet gri">{k.il}</span>}
            {k.plasiyer && <span className="rozet gri">Plasiyer: {k.plasiyer}</span>}
            {d !== 'TL' && <span className="rozet">{d}</span>}
          </div>
        </div>
      </div>

      <div className="gostergeler">
        <Gosterge baslik={k.bakiye >= 0 ? 'Bakiye (bize borçlu)' : 'Bakiye (bizden alacaklı)'} ikon={Scale} renk={k.bakiye >= 0 ? 'mavi' : 'kirmizi'}
          deger={dovizli(Math.abs(k.bakiye), d)} alt={`Borç ${dovizli(k.borc, d)} · Alacak ${dovizli(k.alacak, d)}`} />
        <Gosterge baslik="Vadesi Geçmiş" ikon={AlarmClock} renk="turuncu" deger={vade ? dovizli(vade.geciken, d) : dovizli(0, d)}
          alt={vade?.geciken ? `en eski ${sayi(vade.enEskiGun)} gün` : 'Gecikmiş borç yok'} />
        <Gosterge baslik={`Satış · ${yil} (KDV hariç)`} ikon={Banknote} renk="yesil" deger={satisTutari != null ? para(satisTutari) : '–'}
          alt={satisTutari == null ? 'Satış raporu yetkisi gerekli' : `${sayi(q.data.satisMiktari)} birim`} />
        <Gosterge baslik="Risk Limiti" ikon={ShieldCheck} renk="mor" deger={k.riskLimiti ? dovizli(k.riskLimiti, d) : 'Tanımsız'}
          alt={k.riskLimiti ? `kullanım %${sayi(+(100 * Math.max(0, k.bakiye) / k.riskLimiti).toFixed(0))}` : k.vadeGunu ? `vade ${k.vadeGunu} gün` : ''} />
      </div>

      <nav className="sekmeler" role="tablist">
        {sekmeler.map(([kod, ad]) => (
          <button key={kod} role="tab" aria-selected={sekme === kod} className={'sekme' + (sekme === kod ? ' etkin' : '')} onClick={() => setSekme(kod)}>{ad}</button>
        ))}
      </nav>

      {sekme === 'ozet' && (
        <div className="izgara iki">
          <Kart baslik={`Aylık borç / alacak · ${yil}`}>
            {aylik.length ? (
              <Grafik yukseklik={290} secenek={r => ({
                legend: { top: 0, right: 0, textStyle: { color: r.soluk } },
                grid: { left: 8, right: 8, top: 36, bottom: 4, containLabel: true },
                tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => dovizli(v as number, d) },
                xAxis: { type: 'category', data: aylik.map(a => ayEtiketi(a.ay)), axisLabel: { color: r.soluk }, axisLine: { lineStyle: { color: r.cizgi } } },
                yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                series: [
                  { name: 'Borç (satış, fiş)', type: 'bar', barMaxWidth: 22, itemStyle: { color: r.satis, borderRadius: [5, 5, 0, 0] }, data: aylik.map(a => a.borc) },
                  { name: 'Alacak (tahsilat, iade)', type: 'bar', barMaxWidth: 22, itemStyle: { borderRadius: [5, 5, 0, 0], color: r.giris }, data: aylik.map(a => a.alacak) },
                ],
              })} />
            ) : <Bos metin="Bu yıl hareket yok." />}
          </Kart>
          <Kart baslik="Vade analizi (açık borç)">
            {vade && vade.vadesiz + vade.geciken > 0 ? (
              <Grafik yukseklik={290} secenek={r => ({
                grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
                tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => dovizli(v as number, d) },
                xAxis: { type: 'category', data: kovalar.map(x => x[1]), axisLabel: { color: r.soluk, interval: 0 }, axisLine: { lineStyle: { color: r.cizgi } } },
                yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                series: [{ type: 'bar', barMaxWidth: 50, label: { show: true, position: 'top', color: r.metin, formatter: (p: { value: number }) => (p.value ? kisa(p.value) : '') },
                  data: kovalar.map(([kk], i) => ({ value: vade[kk], itemStyle: { color: kovaRenk[i], borderRadius: [6, 6, 0, 0] } })) }],
              })} />
            ) : <Bos metin="Açık borç yok." />}
          </Kart>
        </div>
      )}

      {sekme === 'ekstre' && (
        !yetki('CariHareketleriIzleme') ? <Bos metin="Cari hareketleri yetkiniz yok." /> : (
          <>
            <div className="arac-satiri"><DonemSecici donem={donem} yil={yil} degisti={setDonem} /><YazdirDugmesi /></div>
            {ekstre.isError && <Hata hata={ekstre.error} />}
            {ekstre.data && (
              <div className="gostergeler">
                <Gosterge baslik="Devreden" ikon={Scale} renk="mavi" deger={dovizli(ekstre.data.devreden, d)} />
                <Gosterge baslik="Dönem borç" ikon={Banknote} renk="mor" deger={dovizli(ekstre.data.toplamBorc, d)} />
                <Gosterge baslik="Dönem alacak" ikon={Banknote} renk="yesil" deger={dovizli(ekstre.data.toplamAlacak, d)} />
                <Gosterge baslik="Güncel bakiye" ikon={Scale} renk="turuncu" deger={dovizli(ekstre.data.bakiye, d)} alt={ekstre.data.kesildi ? 'Son 5.000 satır gösteriliyor' : `${sayi(ekstre.data.satirlar.length)} hareket`} />
              </div>
            )}
            <Tablo satirlar={ekstre.data?.satirlar} sutunlar={ekstreSutun} yukleniyor={ekstre.isFetching} yukseklik={560} sayfali />
          </>
        )
      )}

      {sekme === 'urun' && (
        <Kart baslik={`En çok aldığı ürünler · ${yil}`}>
          {satisTutari == null ? <Bos metin="Satış raporu yetkiniz yok." /> : enCokAldigi.length ? (
            <table className="basit-tablo">
              <thead><tr><th>Stok</th><th className="sag">Miktar</th><th className="sag">Tutar</th></tr></thead>
              <tbody>
                {enCokAldigi.map(s => (
                  <tr key={s.id} className="tiklanir" onClick={() => git(`/stok/${s.id}`)}>
                    <td><div className="hucre-iki"><strong>{s.kod}</strong><span className="soluk">{s.ad}</span></div></td>
                    <td className="sag">{sayi(s.miktar)}</td><td className="sag">{para(s.tutar)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <Bos metin="Bu yıl satış yok." />}
          <div className="kart-alt"><Link className="baglanti" to={`/satis?kirilim=stok&cari=${id}`}>Bu carinin bütün satışları →</Link> · <Link className="baglanti" to={`/fatura?cari=${id}&bas=${yil}-01-01`}>Faturaları →</Link> · <Link className="baglanti" to={`/siparis?cari=${id}&bas=${yil}-01-01`}>Siparişleri →</Link></div>
        </Kart>
      )}
    </div>
  )
}
