import { Boxes, ChevronRight, Clock, Package, ShoppingCart, Truck, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useCariOzet, usePanel } from '../api/sorgular'
import { ayEtiketi, degisim, kisa, para, sayi, tarihSaat } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Grafik } from '../bilesenler/Grafik'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { raporlar } from '../uygulama/moduller'
import { useOturum } from '../uygulama/oturum'
import { sonRaporlar } from '../uygulama/sonRaporlar'

export function Panel() {
  const { ben, yetki } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const [donem, setDonem] = useState<Donem>(() => hazirDonem('ay', yil))
  const q = usePanel(apiDonem(donem))
  const p = q.data
  const git = useNavigate()
  const son = sonRaporlar()
  const cari = useCariOzet(yetki('CariIzleme'))
  const tlCari = cari.data?.dovizler.find(x => x.doviz === 'TL')

  const toplamDagilim = p?.stokDagilimi.reduce((t, d) => t + d.deger, 0) ?? 0

  return (
    <div className="sayfa">
      <SayfaBasligi baslik="Rapor Paneli" aciklama="ERP verilerinizden anlık ve detaylı raporlar alın." />
      <DonemSecici donem={donem} yil={yil} degisti={setDonem} />

      {q.isError && <Hata hata={q.error} />}

      <div className="gostergeler">
        {p?.satis ? (
          <Gosterge baslik="Toplam Satış" ikon={ShoppingCart} renk="mavi" deger={para(p.satis.bu.tutar)}
            degisim={degisim(p.satis.bu.tutar, p.satis.onceki.tutar)} />
        ) : <Gosterge baslik="Toplam Satış" ikon={ShoppingCart} renk="mavi" deger="–" alt={q.isPending ? 'Yükleniyor…' : 'Yetki yok'} />}
        {p?.alis ? (
          <Gosterge baslik="Toplam Alış" ikon={Truck} renk="yesil" deger={para(p.alis.bu.tutar)}
            degisim={degisim(p.alis.bu.tutar, p.alis.onceki.tutar)} ters />
        ) : <Gosterge baslik="Toplam Alış" ikon={Truck} renk="yesil" deger="–" alt={q.isPending ? 'Yükleniyor…' : 'Maliyet yetkisi gerekli'} />}
        {p?.stokDegeri ? (
          <Gosterge baslik="Stok Değeri" ikon={Package} renk="mor" deger={para(p.stokDegeri.deger)}
            alt={`${sayi(p.stokDegeri.stokluKart)} stoklu kartın ${sayi(p.stokDegeri.maliyetliKart)}'inde maliyet var`} />
        ) : <Gosterge baslik="Stok Değeri" ikon={Package} renk="mor" deger="–" alt={q.isPending ? 'Yükleniyor…' : 'Maliyet yetkisi gerekli'} />}
        {p?.satis ? (
          <Gosterge baslik="Satış Yapılan Cari" ikon={Users} renk="turuncu" deger={sayi(p.satis.bu.cari)}
            degisim={degisim(p.satis.bu.cari, p.satis.onceki.cari)} />
        ) : <Gosterge baslik="Satış Yapılan Cari" ikon={Users} renk="turuncu" deger="–" alt={q.isPending ? 'Yükleniyor…' : 'Yetki yok'} />}
      </div>

      <div className="izgara uc">
        <Kart baslik={`Aylık Satış / Alış Trendi · ${yil}`} className="genis-2">
          {q.isPending ? <Yukleniyor /> : p && p.trend.length ? (
            <Grafik
              yukseklik={290}
              onTikla={e => yetki('GenelRaporlar') && git(`/satis?ay=${p.trend[e.dataIndex].ay}`)}
              secenek={r => ({
                legend: { top: 0, right: 0, textStyle: { color: r.soluk }, icon: 'circle', itemWidth: 8 },
                grid: { left: 8, right: 12, top: 36, bottom: 4, containLabel: true },
                tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => para(v as number) },
                xAxis: { type: 'category', boundaryGap: false, data: p.trend.map(t => ayEtiketi(t.ay)), axisLine: { lineStyle: { color: r.cizgi } }, axisLabel: { color: r.soluk } },
                yAxis: { type: 'value', axisLabel: { color: r.soluk, formatter: (v: number) => kisa(v) }, splitLine: { lineStyle: { color: r.cizgi } } },
                series: [
                  { name: 'Satış', type: 'line', smooth: true, symbolSize: 7, itemStyle: { color: r.satis }, data: p.trend.map(t => t.satis), areaStyle: { opacity: 0.18 }, lineStyle: { width: 3 } },
                  ...(p.alis ? [{ name: 'Alış', type: 'line', smooth: true, symbolSize: 7, itemStyle: { color: r.alis }, data: p.trend.map(t => t.alis), areaStyle: { opacity: 0.12 }, lineStyle: { width: 3 } }] : []),
                ],
              })}
            />
          ) : <Bos metin="Satış verisi yok ya da yetkiniz yok." />}
        </Kart>

        <Kart baslik={p?.stokDagilimiOlcu === 'miktar' ? 'Stok Dağılımı (Miktar)' : 'Stok Dağılımı (Değer)'}>
          {q.isPending ? <Yukleniyor /> : p && p.stokDagilimi.length ? (
            <div className="halka-kap">
              <Grafik
                yukseklik={200}
                secenek={r => ({
                  tooltip: { trigger: 'item', valueFormatter: (v: unknown) => (p.stokDagilimiOlcu === 'deger' ? para(v as number) : sayi(v as number)) },
                  series: [{
                    type: 'pie', radius: ['58%', '82%'], avoidLabelOverlap: true, label: { show: false },
                    itemStyle: { borderColor: r.yuzey, borderWidth: 3, borderRadius: 4 },
                    data: p.stokDagilimi.map(d => ({ name: d.ad ?? '(grupsuz)', value: Math.round(d.deger) })),
                  }],
                  graphic: undefined,
                })}
              />
              <div className="halka-orta">
                <strong>{p.stokDagilimiOlcu === 'deger' ? '₺' + kisa(toplamDagilim) : kisa(toplamDagilim)}</strong>
                <span className="soluk">Toplam</span>
              </div>
              <ul className="lejant">
                {p.stokDagilimi.map((d, i) => (
                  <li key={i}>
                    <span className={'nokta r' + i} /> <span className="lejant-ad">{d.ad ?? '(grupsuz)'}</span>
                    <span className="soluk">%{sayi(+(100 * d.deger / (toplamDagilim || 1)).toFixed(1))}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : <Bos metin="Stoklu ürün yok." />}
        </Kart>
      </div>

      <div className="izgara uc">
        <Kart baslik="Hızlı Raporlar" className="genis-2">
          <div className="hizli">
            {raporlar.map(m => {
              const Ikon = m.ikon
              const kilitli = !m.hazir || (m.yetki && !yetki(m.yetki))
              const icerik = (
                <>
                  <span className={'hizli-ikon ' + m.renk}><Ikon size={18} /></span>
                  <span className="hizli-metin"><strong>{m.ad}</strong><span className="soluk">{m.aciklama}</span></span>
                  {kilitli ? <em className="rozet">{m.hazir ? 'yetki yok' : 'yakında'}</em> : <ChevronRight size={16} className="soluk" />}
                </>
              )
              return kilitli
                ? <div key={m.yol} className="hizli-oge pasif">{icerik}</div>
                : <Link key={m.yol} to={m.yol} className="hizli-oge">{icerik}</Link>
            })}
          </div>
        </Kart>
        <Kart baslik="Son Çalıştırılan Raporlar">
          {son.length ? (
            <ul className="son-liste">
              {son.map(r => (
                <li key={r.yol}>
                  <Link to={r.yol}><Clock size={15} className="soluk" /><span><strong>{r.ad}</strong><span className="soluk">{tarihSaat(r.zaman)}</span></span></Link>
                </li>
              ))}
            </ul>
          ) : <Bos metin="Henüz rapor çalıştırılmadı." />}
        </Kart>
      </div>

      <div className="izgara iki">
        <Kart baslik="En Çok Satan Ürünler (tutar)" sag={<Link to="/satis?kirilim=stok" className="baglanti">Tümü</Link>}>
          {p?.enCokSatan.length ? (
            <table className="basit-tablo">
              <thead><tr><th>Stok</th><th className="sag">Miktar</th><th className="sag">Tutar</th></tr></thead>
              <tbody>
                {p.enCokSatan.map(s => (
                  <tr key={s.id} onClick={() => git(`/stok/${s.id}`)} className="tiklanir">
                    <td><div className="hucre-iki"><strong>{s.kod}</strong><span className="soluk">{s.ad}</span></div></td>
                    <td className="sag">{sayi(s.miktar)}</td>
                    <td className="sag">{para(s.tutar)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : q.isPending ? <Yukleniyor /> : <Bos metin="Bu dönemde satış yok." />}
        </Kart>
        <Kart baslik="Cari Bakiye Özeti" sag={yetki('CariIzleme') && <Link to="/cari" className="baglanti">Tümü</Link>}>
          {!yetki('CariIzleme') ? (
            <div className="yakinda-kutu"><Boxes size={28} className="soluk" /><p className="soluk">Cari izleme yetkiniz yok.</p></div>
          ) : cari.isPending ? <Yukleniyor /> : cari.isError ? <Hata hata={cari.error} /> : (
            <>
              <div className="mini-ozet">
                <div><span className="soluk">Alacaklarımız</span><strong className="iyi-renk">{para(tlCari?.borcluToplam ?? 0)}</strong><span className="soluk">{sayi(tlCari?.borcluSayisi ?? 0)} cari</span></div>
                <div><span className="soluk">Borçlarımız</span><strong className="eksi-renk">{para(tlCari?.alacakliToplam ?? 0)}</strong><span className="soluk">{sayi(tlCari?.alacakliSayisi ?? 0)} cari</span></div>
                <div><span className="soluk">Vadesi geçmiş</span><strong>{para(cari.data!.vadeToplami.geciken)}</strong><Link to="/cari?gorunum=vade" className="baglanti">Vade analizi</Link></div>
              </div>
              <table className="basit-tablo">
                <thead><tr><th>En çok borçlu cariler</th><th className="sag">Bakiye</th></tr></thead>
                <tbody>
                  {cari.data!.enCokBorclu.map(c => (
                    <tr key={c.id} className="tiklanir" onClick={() => git(`/cari/${c.id}`)}>
                      <td><div className="hucre-iki"><strong>{c.ad}</strong><span className="soluk">{c.kod}</span></div></td>
                      <td className="sag">{para(c.bakiye)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </Kart>
      </div>

      {p && <p className="not soluk">{p.not}</p>}
    </div>
  )
}
