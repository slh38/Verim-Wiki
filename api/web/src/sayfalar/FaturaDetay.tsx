import type { ColDef } from 'ag-grid-community'
import { ArrowLeft, FileText, Landmark, ListOrdered, Percent } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useFatura } from '../api/sorgular'
import type { FaturaKalemi } from '../api/tipler'
import { dovizli, para, sayi, tarih } from '../bicim'
import { Gosterge, Hata, IslemRozeti, Kart, YazdirDugmesi, Yukleniyor } from '../bilesenler/Ortak'
import { sayiSutun, Tablo } from '../bilesenler/Tablo'

export function FaturaDetay() {
  const id = Number(useParams().id)
  const git = useNavigate()
  const q = useFatura(id)
  const sutunlar = useMemo<ColDef<FaturaKalemi>[]>(() => [
    { field: 'kod', headerName: 'Kod', width: 120 },
    { field: 'ad', headerName: 'Ürün / hizmet', flex: 2, minWidth: 220, valueGetter: p => (p.data ? [p.data.ad, p.data.varyant].filter(Boolean).join(' · ') + (p.data.hizmet ? ' (hizmet)' : '') : '') },
    sayiSutun<FaturaKalemi>('miktar', 'Miktar', sayi, { width: 95 }),
    { field: 'birim', headerName: 'Birim', width: 80 },
    sayiSutun<FaturaKalemi>('birimFiyat', 'Birim fiyat', sayi, { width: 115 }),
    sayiSutun<FaturaKalemi>('iskonto', 'İskonto', n => (n ? sayi(n) : ''), { width: 100 }),
    sayiSutun<FaturaKalemi>('kdvOrani', 'KDV %', n => '%' + sayi(n), { width: 80 }),
    sayiSutun<FaturaKalemi>('kdv', 'KDV', sayi, { width: 100 }),
    sayiSutun<FaturaKalemi>('tutar', 'Tutar (KDV hariç)', sayi, { width: 140, cellClass: 'kalin' }),
    { field: 'depo', headerName: 'Depo', width: 110 },
  ], [])

  if (q.isPending) return <div className="sayfa"><Yukleniyor /></div>
  if (q.isError) return <div className="sayfa"><Hata hata={q.error} /></div>
  const { baslik: f, kalemler, eBelge, aciklama, satirToplami } = q.data
  // Satırlar TL; başlık belge dövizinde → karşılaştırma TL'de (kur = genel toplam TL / genel toplam).
  const kur = f.genelToplam ? f.genelToplamTL / f.genelToplam : 1
  const fark = Math.abs(satirToplami - f.araToplam * kur) > 1

  return (
    <div className="sayfa">
      <div className="sayfa-baslik">
        <div>
          <Link to="/fatura" className="geri"><ArrowLeft size={16} /> Fatura listesi</Link>
          <h1>{f.no ?? `Fatura ${f.id}`} <YazdirDugmesi /></h1>
          <div className="etiketler">
            <IslemRozeti kod={f.tur} />
            <span className="rozet gri">{tarih(f.tarih)}</span>
            {f.vade && f.vade !== f.tarih && <span className="rozet gri">Vade {tarih(f.vade)}</span>}
            {f.iptal && <span className="rozet kirmizi">İptal</span>}
            {f.kanal && <span className="rozet gri">Kanal: {f.kanal}</span>}
            {f.odeme && <span className="rozet gri">{f.odeme}</span>}
            {f.sube && <span className="rozet gri">{f.sube}</span>}
            {f.plasiyer && <span className="rozet gri">Plasiyer: {f.plasiyer}</span>}
            {f.doviz !== 'TL' && <span className="rozet">{f.doviz}</span>}
          </div>
          <p className="soluk" style={{ marginTop: 8 }}>
            {f.cariId ? <Link className="baglanti" to={`/cari/${f.cariId}`}>{f.cariKod} · {f.cariAd}</Link> : <>{f.cariKod} · {f.cariAd}</>}
            {aciklama && <> · {aciklama}</>}
          </p>
        </div>
      </div>

      <div className="gostergeler">
        <Gosterge baslik="Ara toplam (KDV hariç)" ikon={FileText} renk="mor" deger={dovizli(f.araToplam, f.doviz)} alt={f.iskonto ? `iskonto ${dovizli(f.iskonto, f.doviz)}` : undefined} />
        <Gosterge baslik="KDV" ikon={Percent} renk="turuncu" deger={dovizli(f.kdv, f.doviz)} />
        <Gosterge baslik="Genel toplam" ikon={Landmark} renk="yesil" deger={dovizli(f.genelToplam, f.doviz)} alt={f.doviz !== 'TL' ? `TL: ${para(f.genelToplamTL)}` : undefined} />
        <Gosterge baslik="Kalem" ikon={ListOrdered} renk="mavi" deger={sayi(kalemler.length)} alt={fark ? `Satır toplamı ${para(satirToplami)} (başlıktan farklı)` : 'Satır toplamı başlıkla aynı'} />
      </div>

      <Tablo satirlar={kalemler} sutunlar={sutunlar} yukseklik={Math.min(560, 70 + kalemler.length * 42)} onSatir={k => k.stokId && git(`/stok/${k.stokId}`)} />

      {eBelge && (
        <Kart baslik="e-Belge">
          <div className="bilgi-satirlari">
            <div><span className="soluk">Senaryo</span><strong>{eBelge.senaryo ?? '—'}</strong></div>
            <div><span className="soluk">Tip / profil</span><strong>{[eBelge.tipi, eBelge.profil].filter(Boolean).join(' / ') || '—'}</strong></div>
            <div><span className="soluk">Durum</span><strong>{eBelge.durum || '—'}</strong></div>
            <div><span className="soluk">UUID (ETTN)</span><strong className="kirp">{eBelge.uuid ?? '—'}</strong></div>
          </div>
          {eBelge.mesaj && <p className="uyari" style={{ marginTop: 10 }}>{eBelge.mesaj}</p>}
        </Kart>
      )}
    </div>
  )
}
