import type { ColDef } from 'ag-grid-community'
import { ArrowLeft, CheckCircle2, ClipboardList, Hourglass, Wallet } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useSiparis } from '../api/sorgular'
import type { SiparisKalemi } from '../api/tipler'
import { dovizli, islemAdi, sayi, siparisDurumu, siparisTuru, tarih } from '../bicim'
import { Bos, Gosterge, Hata, Kart, Yukleniyor } from '../bilesenler/Ortak'
import { sayiSutun, Tablo } from '../bilesenler/Tablo'

export function SiparisDetay() {
  const id = Number(useParams().id)
  const git = useNavigate()
  const q = useSiparis(id)
  const sutunlar = useMemo<ColDef<SiparisKalemi>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 110 },
    { field: 'ad', headerName: 'Ürün', flex: 2, minWidth: 200, valueGetter: p => [p.data?.ad, p.data?.varyant].filter(Boolean).join(' · ') },
    sayiSutun<SiparisKalemi>('miktar', 'Miktar', sayi, { width: 90 }),
    sayiSutun<SiparisKalemi>('karsilanan', 'Karşılanan', sayi, { width: 105 }),
    sayiSutun<SiparisKalemi>('kalan', 'Kalan', sayi, { width: 85, cellClass: 'kalin' }),
    { field: 'birim', headerName: 'Birim', width: 75 },
    sayiSutun<SiparisKalemi>('birimFiyat', 'Birim fiyat', sayi, { width: 110 }),
    sayiSutun<SiparisKalemi>('tutar', 'Tutar (KDV hariç)', sayi, { width: 135 }),
    { field: 'durum', headerName: 'Durum', width: 115, valueFormatter: p => siparisDurumu[p.value] ?? p.value ?? '' },
    { field: 'teslim', headerName: 'Teslim', width: 105, valueFormatter: p => tarih(p.value) },
  ], [])

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const { baslik: s, kalemler, faturalar } = q.data

  return (
    <div className="sayfa">
      <div className="sayfa-baslik">
        <div>
          <Link to="/siparis" className="geri"><ArrowLeft size={16} /> Sipariş listesi</Link>
          <h1>{s.no ?? `Sipariş ${s.id}`}</h1>
          <div className="etiketler">
            <span className="rozet">{siparisTuru[s.tur ?? ''] ?? s.tur}</span>
            <span className={'rozet ' + (s.durum === 'SP_IptalEdildi' ? 'kirmizi' : s.durum === 'SP_Karsilandi' ? 'yesil' : 'gri')}>{siparisDurumu[s.durum ?? ''] ?? s.durum}</span>
            <span className="rozet gri">{tarih(s.tarih)}</span>
            {s.teslim && <span className="rozet gri">Teslim {tarih(s.teslim)}</span>}
            {s.kanal && <span className="rozet gri">Kanal: {s.kanal}</span>}
            {s.kargo && <span className="rozet gri">{s.kargo}</span>}
            {s.doviz !== 'TL' && <span className="rozet">{s.doviz}</span>}
          </div>
          <p className="soluk" style={{ marginTop: 8 }}>
            {s.cariId ? <Link className="baglanti" to={`/cari/${s.cariId}`}>{s.cariKod} · {s.cariAd}</Link> : <>{s.cariKod} · {s.cariAd}</>}
            {s.pazarYeriNo && <> · Pazar yeri no: {s.pazarYeriNo}</>}
            {s.kargoTakip && <> · Kargo takip: {s.kargoTakip}</>}
          </p>
        </div>
      </div>
      <div className="gostergeler">
        <Gosterge baslik="Genel toplam" ikon={Wallet} renk="yesil" deger={dovizli(s.genelToplam, s.doviz)} alt={`Ara toplam ${dovizli(s.araToplam, s.doviz)}`} />
        <Gosterge baslik="Kalem / miktar" ikon={ClipboardList} renk="mavi" deger={`${sayi(kalemler.length)} / ${sayi(s.miktar)}`} />
        <Gosterge baslik="Karşılanan" ikon={CheckCircle2} renk="mor" deger={sayi(s.karsilanan)} alt={s.ilkFatura ? `ilk fatura ${tarih(s.ilkFatura)}` : 'Faturalanmadı'} />
        <Gosterge baslik="Kalan" ikon={Hourglass} renk={s.kalan > 0 ? 'turuncu' : 'yesil'} deger={sayi(s.kalan)} />
      </div>
      <Tablo satirlar={kalemler} sutunlar={sutunlar} yukseklik={Math.min(520, 70 + kalemler.length * 42)} onSatir={k => k.stokId && git(`/stok/${k.stokId}`)} />
      <Kart baslik="Bağlı faturalar / irsaliyeler">
        {faturalar.length ? (
          <table className="basit-tablo">
            <thead><tr><th>Tarih</th><th>Belge</th><th>Tür</th><th className="sag">Miktar</th></tr></thead>
            <tbody>{faturalar.map(f => (
              <tr key={f.id} className="tiklanir" onClick={() => git(`/fatura/${f.id}`)}>
                <td>{tarih(f.tarih)}</td><td>{f.no}</td><td>{islemAdi[f.tur ?? ''] ?? f.tur}</td><td className="sag">{sayi(f.miktar)}</td>
              </tr>))}</tbody>
          </table>
        ) : <Bos metin="Bu siparişten henüz fatura/irsaliye kesilmemiş." />}
      </Kart>
    </div>
  )
}
