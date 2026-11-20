import type { ColDef } from 'ag-grid-community'
import { AlertTriangle, ArrowDownLeft, ArrowLeft, ArrowUpRight, Scale, Wallet } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { useHesapEkstresi } from '../api/sorgular'
import type { HesapSatiri } from '../api/tipler'
import { dovizli, finansIslem, finansKategori, finansRengi, sayi, tarih } from '../bicim'
import { apiDonem, DonemSecici, hazirDonem, type Donem } from '../bilesenler/DonemSecici'
import { Gosterge, Hata, SayfaBasligi, YazdirDugmesi, Yukleniyor } from '../bilesenler/Ortak'
import { ikincil, sayiSutun, Tablo } from '../bilesenler/Tablo'
import { useOturum } from '../uygulama/oturum'
import { sonRaporEkle } from '../uygulama/sonRaporlar'

/** Kasa ya da banka hesabının ekstresi: devreden + hareketler + yürüyen bakiye. */
export function HesapEkstresi() {
  const { tur = 'kasa', id: ids } = useParams()
  const id = Number(ids)
  const { ben } = useOturum()
  const yil = ben?.firma.yil ?? new Date().getFullYear()
  const [url, setUrl] = useSearchParams()
  const git = useNavigate()
  const vars = hazirDonem('yil', yil)
  const donem: Donem = { bas: url.get('bas') ?? vars.bas, bit: url.get('bit') ?? vars.bit, hazir: url.get('bas') ? undefined : 'yil' }
  const e = useHesapEkstresi(tur, id, apiDonem(donem))
  const h = e.data?.hesap
  const doviz = h?.doviz ?? 'TL'
  useEffect(() => { if (h) sonRaporEkle(`Ekstre: ${h.ad ?? h.kod}`, `/finans/${tur}/${id}`) }, [h, tur, id])

  const sutun = useMemo<ColDef<HesapSatiri>[]>(() => [
    { field: 'tarih', headerName: 'Tarih', width: 105, pinned: 'left', valueFormatter: p => tarih(p.value) },
    { field: 'islemKodu', headerName: 'İşlem', width: 190, valueFormatter: p => finansIslem[p.value] ?? p.value ?? '', cellRenderer: (p: { value: string | null; data?: { kategori: string } }) => <span className={'rozet ' + (finansRengi[p.data?.kategori ?? ''] ?? 'gri')}>{finansIslem[p.value ?? ''] ?? p.value}</span> },
    { ...ikincil, field: 'kategori', headerName: 'Kategori', width: 115, valueFormatter: p => finansKategori[p.value] ?? p.value ?? '' },
    { field: 'cari', headerName: 'Cari', flex: 1, minWidth: 180 },
    { ...ikincil, field: 'aciklama', headerName: 'Açıklama', flex: 2, minWidth: 220 },
    { ...ikincil, field: 'belgeNo', headerName: 'Belge no', width: 140 },
    sayiSutun<HesapSatiri>('giris', 'Giriş', n => (n ? sayi(n) : ''), { width: 125, cellClass: 'iyi-renk' }),
    sayiSutun<HesapSatiri>('cikis', 'Çıkış', n => (n ? sayi(n) : ''), { width: 125, cellClass: 'eksi-renk' }),
    sayiSutun<HesapSatiri>('bakiye', 'Bakiye', sayi, { width: 140, cellClass: 'kalin', valueFormatter: p => (p.value == null ? 'farklı döviz' : sayi(p.value)), cellClassRules: { 'eksi-renk': p => (p.value ?? 0) < -0.005 } }),
    { ...ikincil, field: 'doviz', headerName: 'Döviz', width: 75 },
  ], [])

  return (
    <div className="sayfa">
      <Link to="/finans?gorunum=hesap" className="geri"><ArrowLeft size={16} /> Hesaplar</Link>
      <SayfaBasligi baslik={h ? `${h.tur === 'kasa' ? 'Kasa' : 'Banka'}: ${h.banka && h.banka !== h.ad ? h.banka + ' · ' : ''}${h.ad ?? h.kod ?? ''}` : 'Hesap ekstresi'}
        aciklama={h ? `${h.kod ?? ''}${h.sube ? ' · ' + h.sube : ''} · ${h.doviz}${h.pos ? ' · POS' : ''} · ${h.durum ?? ''}` : undefined} />
      <div className="arac-satiri"><DonemSecici donem={donem} yil={yil} degisti={d => setUrl({ bas: d.bas, bit: d.bit }, { replace: true })} /><YazdirDugmesi /></div>
      {e.isPending ? <Yukleniyor /> : e.isError ? <Hata hata={e.error} /> : e.data && (
        <>
          <div className="gostergeler">
            <Gosterge baslik="Devreden" ikon={Scale} renk="mavi" deger={dovizli(e.data.devreden, doviz)} alt={`${tarih(e.data.bas)} öncesi`} />
            <Gosterge baslik="Giriş" ikon={ArrowDownLeft} renk="yesil" deger={dovizli(e.data.giris, doviz)} />
            <Gosterge baslik="Çıkış" ikon={ArrowUpRight} renk="kirmizi" deger={dovizli(e.data.cikis, doviz)} />
            <Gosterge baslik="Dönem sonu bakiye" ikon={Wallet} renk="mor" deger={dovizli(e.data.bakiye, doviz)} alt={`${sayi(e.data.satirlar.length)} hareket`} />
          </div>
          {h && !h.tutarli && (
            <p className="uyari"><AlertTriangle size={16} /> Verim kart toplamı ({dovizli(h.kartGiris - h.kartCikis, doviz)}) hareketlerden hesaplanan bakiyeyle ({dovizli(h.bakiye, doviz)}) tutmuyor.</p>
          )}
          <Tablo satirlar={e.data.satirlar} sutunlar={sutun} yukleniyor={e.isFetching} yukseklik="calc(100vh - 380px)"
            onSatir={s => (s.faturaId ? git(`/fatura/${s.faturaId}`) : s.cariId ? git(`/cari/${s.cariId}`) : undefined)} />
          <p className="not soluk">{e.data.not} Satıra tıklayınca bağlı fatura ya da cari açılır.</p>
        </>
      )}
    </div>
  )
}
