// Birim tutarsızlığı kontrolü: alış fiyatı sapması ve çarpanı eksik satırlar. Düzeltme Verim'de yapılır; bu ekran yalnız bulur.
import type { ColDef } from 'ag-grid-community'
import { AlertTriangle, ArrowLeft, PackageSearch, Scale } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useBirimKontrolu } from '../api/sorgular'
import type { CarpanEksigi, FiyatSapmasi } from '../api/tipler'
import { dovizli, para, sayi, tarih } from '../bicim'
import { Bos, Gosterge, Hata, IslemRozeti, Kart, SayfaBasligi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'

const esikler = [3, 5, 10] as const

export function StokKontrol() {
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const esik = Number(url.get('oran')) || 5
  const stok = url.get('stok') ? Number(url.get('stok')) : undefined
  const q = useBirimKontrolu({ oran: esik, stok })
  const [secili, setSecili] = useState<number | null>(stok ?? null)

  const sapmaSutun = useMemo<ColDef<FiyatSapmasi>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 130, pinned: 'left' },
    { field: 'ad', headerName: 'Ad', flex: 2, minWidth: 220 },
    { ...ikincil, field: 'anaBirim', headerName: 'Ana birim', width: 100 },
    sayiSutun<FiyatSapmasi>('satir', 'Alış', sayi, { width: 80 }),
    sayiSutun<FiyatSapmasi>('enDusuk', 'En düşük', para, { width: 120 }),
    sayiSutun<FiyatSapmasi>('enYuksek', 'En yüksek', para, { width: 130 }),
    sayiSutun<FiyatSapmasi>('oran', 'Fark (kat)', n => `${sayi(n)}×`, { width: 110, cellClass: 'kalin eksi-renk' }),
  ], [])
  const carpanSutun = useMemo<ColDef<CarpanEksigi>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 105, valueFormatter: p => tarih(p.value) },
    { field: 'faturaNo', headerName: 'Fatura', width: 160 },
    { field: 'tur', headerName: 'Tür', width: 140, cellRenderer: (p: { value: string | null }) => <IslemRozeti kod={p.value} /> },
    { field: 'kod', headerName: 'Stok kodu', width: 130 },
    { ...ikincil, field: 'ad', headerName: 'Stok', flex: 2, minWidth: 200 },
    { field: 'anaBirim', headerName: 'Ana birim', width: 100 },
    { field: 'satirBirimi', headerName: 'Satır birimi', width: 110, cellClass: 'kalin eksi-renk' },
    sayiSutun<CarpanEksigi>('carpan', 'Çarpan', sayi, { width: 90 }),
    sayiSutun<CarpanEksigi>('miktar', 'Miktar', sayi, { width: 100 }),
  ], [])

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const d = q.data
  const ayrinti = d.fiyatSapmalari.find(x => x.stokId === secili)

  return (
    <div className="sayfa">
      <Link to="/stok" className="geri"><ArrowLeft size={16} /> Stok listesi</Link>
      <SayfaBasligi baslik="Birim kontrolü" aciklama="Yanlış birim ya da çarpanla girilmiş olabilecek fatura satırları. Bunlar maliyeti, kârı ve stok miktarını bozar; düzeltme Verim'de yapılır."
        sag={
          <div className="segment" role="radiogroup" aria-label="Fark eşiği">
            {esikler.map(e => <button key={e} className={e === esik ? 'etkin' : ''} onClick={() => setUrl(u => { u.set('oran', String(e)); return u })}>{e} kat</button>)}
          </div>
        } />
      {stok && <p className="uyari">Yalnız bir stok gösteriliyor. <button className="baglanti" onClick={() => { setUrl(u => { u.delete('stok'); return u }); setSecili(null) }}>Bütün stoklar</button></p>}

      <div className="gostergeler uclu">
        <Gosterge baslik="Alış fiyatı sapan stok" ikon={Scale} renk={d.fiyatSapmalari.length ? 'kirmizi' : 'yesil'} deger={sayi(d.fiyatSapmalari.length)}
          alt={`alışı olan ${sayi(d.alisliStok)} stoktan · en az ${d.esik} kat fark`} />
        <Gosterge baslik="Çarpanı eksik satır" ikon={AlertTriangle} renk={d.carpanEksikleri.length ? 'turuncu' : 'yesil'} deger={sayi(d.carpanEksikleri.length)}
          alt={`${sayi(new Set(d.carpanEksikleri.map(c => c.stokId)).size)} stokta`} />
        <Gosterge baslik="Ne yapılır?" ikon={PackageSearch} renk="mavi" deger="Faturayı aç" alt="Satıra tıkla → birimi ve fiyatı Verim'de kontrol et" />
      </div>

      <Kart baslik="Alış fiyatı sapması (ana birim başına, KDV hariç)">
        {d.fiyatSapmalari.length
          ? <Tablo satirlar={d.fiyatSapmalari} sutunlar={sapmaSutun} yukseklik={Math.min(460, 70 + d.fiyatSapmalari.length * 42)} onSatir={s => setSecili(s.stokId)} />
          : <Bos metin={`Alış fiyatları arasında ${d.esik} kattan büyük fark olan stok yok.`} />}
      </Kart>

      {ayrinti && (
        <Kart baslik={`${ayrinti.kod ?? ''} ${ayrinti.ad ?? ''}: alışlar`} sag={<button className="dugme kucuk" onClick={() => git(`/stok/${ayrinti.stokId}?sekme=maliyet`)}>Stok kartı</button>}>
          <div className="yatay-kaydir">
            <table className="basit-tablo">
              <thead><tr><th>Tarih</th><th>Fatura</th><th>Tedarikçi</th><th>Birim</th><th className="sag">Çarpan</th><th className="sag">Miktar</th><th className="sag">Belge birim fiyatı</th><th className="sag">Ana birim maliyeti (TL)</th><th className="sag">Sapma</th></tr></thead>
              <tbody>
                {ayrinti.satirlar.map((s, i) => (
                  <tr key={i} className={'tiklanir' + (s.supheli ? ' supheli' : '')} onClick={() => git(`/fatura/${s.faturaId}`)}>
                    <td>{tarih(s.tarih)}</td><td>{s.faturaNo}</td><td>{s.tedarikci}</td><td>{s.birim}</td>
                    <td className="sag">{sayi(s.carpan)}</td><td className="sag">{sayi(s.miktar)}</td>
                    <td className="sag">{dovizli(s.belgeBirimFiyati, s.doviz)}</td><td className="sag kalin">{para(s.birimMaliyet)}</td>
                    <td className="sag">{s.supheli ? <span className="rozet kirmizi">{sayi(s.sapma)}×</span> : <span className="soluk">{sayi(s.sapma)}×</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="not soluk">Ortanca ana birim maliyeti {para(ayrinti.ortanca)}. Kırmızı satır diğer alışlardan en az {d.esik} kat sapıyor: birim (ör. adet yerine koli) ya da çarpan yanlış girilmiş olabilir.</p>
        </Kart>
      )}

      <Kart baslik="Çarpanı eksik satırlar (satır birimi ≠ ana birim, çarpan 1)">
        {d.carpanEksikleri.length
          ? <Tablo satirlar={d.carpanEksikleri} sutunlar={carpanSutun} yukseklik={Math.min(460, 70 + d.carpanEksikleri.length * 42)} onSatir={c => git(`/fatura/${c.faturaId}`)} />
          : <Bos metin="Çarpanı eksik satır yok." />}
      </Kart>
      <p className="not soluk">{d.not}</p>
    </div>
  )
}
