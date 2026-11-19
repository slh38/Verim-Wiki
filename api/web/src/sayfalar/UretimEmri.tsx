import { AlertTriangle, ArrowLeft, CalendarClock, CheckCircle2, Factory, Layers, Wallet } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useUretimEmri } from '../api/sorgular'
import { para, sayi, tarih, tarihSaat } from '../bicim'
import { Bos, Gosterge, Hata, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { sonRaporEkle } from '../uygulama/sonRaporlar'
import { DurumRozeti } from './UretimRaporu'

/** Üretim emri ayrıntısı: aşamalar, okutmalar, hammadde planı, stok çıkışı ve mamul girişi. */
export function UretimEmri() {
  const id = Number(useParams().id)
  const git = useNavigate()
  const q = useUretimEmri(id)
  const e = q.data?.emir
  useEffect(() => { if (e) sonRaporEkle(`Üretim emri ${e.id}`, `/uretim/emir/${e.id}`) }, [e])

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const d = q.data, b = d.baslik
  const emir = d.emir
  const olcu = [[b.enAdi ?? 'En', b.en], [b.boyAdi ?? 'Boy', b.boy], [b.yukseklikAdi ?? 'Yükseklik', b.yukseklik]].filter(([, v]) => v) as [string, number][]
  // Okutmanın saati yoksa (yalnız TARIH) 00:00 gösterme.
  const ts = (s: string) => (s.endsWith("T00:00:00") ? tarih(s) : tarihSaat(s))
  const zaman = (t: string | null, z: string | null) => (z ? ts(z) : tarih(t))

  return (
    <div className="sayfa">
      <Link to="/uretim?gorunum=emir" className="geri"><ArrowLeft size={16} /> İş emirleri</Link>
      <SayfaBasligi baslik={`Üretim emri ${emir.id}: ${emir.mamulAdi ?? emir.mamulKodu ?? ''}`}
        aciklama={[emir.mamulKodu, emir.grup, emir.parti && `parti ${emir.parti}`, emir.depo, emir.etiket].filter(Boolean).join(' · ')}
        sag={<DurumRozeti d={emir.durum} />} />
      <div className="gostergeler">
        <Gosterge baslik="Gerçekleşen / plan" ikon={Factory} renk="mavi" deger={`${sayi(emir.gerceklesen)} / ${sayi(emir.plan)}`} alt={emir.birim ?? undefined} />
        <Gosterge baslik="Aşama" ikon={Layers} renk="mor" deger={emir.asama ? `${emir.okutulan} / ${emir.asama}` : 'aşamasız'} alt={emir.asama ? `okutulan · ${emir.biten} bitti` : undefined} />
        <Gosterge baslik="Tarih / teslim" ikon={CalendarClock} renk={(emir.gecikme ?? 0) > 0 ? 'kirmizi' : 'yesil'} deger={tarih(emir.tarih)}
          alt={emir.teslim ? `teslim ${tarih(emir.teslim)}${(emir.gecikme ?? 0) > 0 ? ` · ${sayi(emir.gecikme)} gün gecikme` : ''}` : 'teslim tarihi yok'} />
        {emir.maliyet != null
          ? <Gosterge baslik="Planlanan maliyet" ikon={Wallet} renk="turuncu" deger={para(emir.maliyet)} alt={b.birimMaliyet != null ? `birim ${para(b.birimMaliyet)}` : undefined} />
          : <Gosterge baslik="Bitiş" ikon={CheckCircle2} renk="yesil" deger={emir.bitis ? tarih(emir.bitis) : '–'} />}
      </div>
      {emir.durum === 'tamam' && !emir.bitis && <p className="uyari"><AlertTriangle size={16} /> Bu emirde okutma yok: bitiş tarihi bilinmiyor (stok fişi emrin açılış tarihini taşır).</p>}

      <div className="izgara iki">
        <Kart baslik="Bilgiler">
          <table className="basit-tablo">
            <tbody>
              <tr><td className="soluk">Sipariş</td><td>{emir.siparisId ? <button className="baglanti" onClick={() => git(`/siparis/${emir.siparisId}`)}>{emir.siparisNo ?? emir.siparisId}</button> : '–'}</td></tr>
              <tr><td className="soluk">Cari</td><td>{emir.cari ?? '–'}</td></tr>
              {b.siparisUrunu && <tr><td className="soluk">Siparişteki ürün</td><td>{b.siparisUrunu}</td></tr>}
              <tr><td className="soluk">Reçete</td><td>{[b.receteKodu, b.receteAdi].filter(Boolean).join(' · ') || '–'}</td></tr>
              <tr><td className="soluk">Mamul</td><td>{emir.stokId ? <button className="baglanti" onClick={() => git(`/stok/${emir.stokId}`)}>{emir.mamulKodu}</button> : emir.mamulKodu}</td></tr>
              {olcu.map(([ad, v]) => <tr key={ad}><td className="soluk">{ad}</td><td>{sayi(v)}</td></tr>)}
              {b.aciklama && <tr><td className="soluk">Açıklama</td><td>{b.aciklama}</td></tr>}
              <tr><td className="soluk">Son okutma</td><td>{emir.sonHareket ? ts(emir.sonHareket) : '–'}</td></tr>
            </tbody>
          </table>
        </Kart>
        <Kart baslik="Aşamalar">
          {d.asamalar.length ? (
            <table className="basit-tablo">
              <thead><tr><th>Sıra</th><th>Aşama</th><th className="sag">İşlenen</th><th>Son okutma</th><th>Durum</th></tr></thead>
              <tbody>{d.asamalar.map(a => (
                <tr key={a.asamaId}>
                  <td>{a.sira}</td><td>{a.ad}</td><td className="sag">{a.hareket ? sayi(a.islenen) : ''}</td><td>{a.son ? ts(a.son) : ''}</td>
                  <td>{a.bitti ? <span className="rozet yesil">bitti</span> : a.hareket ? <span className="rozet">okutuldu</span> : <span className="rozet gri">bekliyor</span>}</td>
                </tr>))}</tbody>
            </table>
          ) : <Bos metin="Bu emirde aşama tanımlı değil." />}
        </Kart>
      </div>

      <Kart baslik="Okutmalar ve stok girişleri">
        {d.hareketler.length || d.girisler.length ? (
          <table className="basit-tablo">
            <thead><tr><th>Zaman</th><th>İşlem</th><th className="sag">Miktar</th><th className="sag">Miktar 2</th><th className="sag">Miktar 3</th></tr></thead>
            <tbody>
              {d.hareketler.map(h => (
                <tr key={'h' + h.id}><td>{zaman(h.tarih, h.zaman)}</td><td>{h.islem === 'GCFIS' ? 'Stok bildirimi (GCFIS)' : h.islem}</td><td className="sag">{sayi(h.miktar)}</td>
                  <td className="sag">{h.miktar2 ? sayi(h.miktar2) : ''}</td><td className="sag">{h.miktar3 ? sayi(h.miktar3) : ''}</td></tr>))}
              {d.girisler.map(h => (
                <tr key={'g' + h.id} className="soluk"><td>{tarih(h.tarih)} (fiş)</td><td>Mamul girişi</td><td className="sag">{sayi(h.miktar)}</td><td /><td /></tr>))}
            </tbody>
          </table>
        ) : <Bos metin="Okutma ya da stok girişi yok." />}
      </Kart>

      <div className="izgara iki">
        <Kart baslik={`Hammadde planı (${d.hammadde.length} satır)`}>
          <div className="yatay-kaydir">
            <table className="basit-tablo">
              <thead><tr><th>Kod</th><th>Ad</th><th className="sag">Birim miktar</th><th className="sag">Miktar</th><th>Birim</th>{d.emir.maliyet != null && <th className="sag">Tutar</th>}</tr></thead>
              <tbody>{d.hammadde.map((h, i) => (
                <tr key={i} className={h.tur === 'Açıklama' ? 'soluk' : ''}>
                  <td>{h.kod}{h.tur === 'Recete' && <span className="rozet gri" title="Alt reçete (yarı mamul)"> reçete</span>}</td><td>{h.ad}</td>
                  <td className="sag">{sayi(h.birimMiktar)}</td><td className="sag">{sayi(h.miktar)}</td><td>{h.birim}</td>
                  {d.emir.maliyet != null && <td className="sag">{para(h.tutar)}</td>}
                </tr>))}</tbody>
            </table>
          </div>
        </Kart>
        <Kart baslik="Stoktan düşülen (üretim çıkış fişi)">
          {d.cikislar.length ? (
            <div className="yatay-kaydir">
              <table className="basit-tablo">
                <thead><tr><th>Kod</th><th>Ad</th><th className="sag">Miktar</th><th>Birim</th>{d.emir.maliyet != null && <th className="sag">Tutar</th>}</tr></thead>
                <tbody>{d.cikislar.map((c, i) => (
                  <tr key={i} className={c.stokId ? 'tiklanir' : ''} onClick={() => c.stokId && git(`/stok/${c.stokId}`)}>
                    <td>{c.kod}</td><td>{c.ad}</td><td className="sag">{sayi(c.miktar)}</td><td>{c.birim}</td>{d.emir.maliyet != null && <td className="sag">{para(c.tutar)}</td>}
                  </tr>))}</tbody>
              </table>
            </div>
          ) : <Bos metin="Bu emir için stoktan hammadde düşülmemiş." />}
        </Kart>
      </div>
      <p className="not soluk">{d.not}</p>
    </div>
  )
}
