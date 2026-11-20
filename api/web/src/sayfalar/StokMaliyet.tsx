// Stok kartı → "Maliyet ve kâr" sekmesi: ortalama, FIFO, LIFO, son alış maliyeti; fiyat listelerine ve gerçekleşen satışa göre kâr.
import { AlertTriangle, Calculator, Coins, Layers, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'
import { useMaliyet } from '../api/sorgular'
import type { MaliyetYontemi, StokMaliyeti } from '../api/tipler'
import { oran, para, sayi, tarih } from '../bicim'
import { Bos, Gosterge, Hata, IslemRozeti, Kart, Yukleniyor } from '../bilesenler/Ortak'

/** Kâr hücresi: tutar ve marj (kâr / satış fiyatı); zarar kırmızı. */
function KarHucresi({ fiyat, maliyet }: { fiyat: number; maliyet: number | null }) {
  if (maliyet == null || !fiyat) return <td className="sag soluk">–</td>
  const kar = fiyat - maliyet
  return (
    <td className={'sag ' + (kar < 0 ? 'eksi-renk' : 'iyi-renk')}>
      <div className="kalin">{para(kar)}</div>
      <div className="kucuk-yazi">marj {oran((kar / fiyat) * 100)}</div>
      <div className="kucuk-yazi soluk">kâr oranı {maliyet > 0 ? oran((kar / maliyet) * 100) : '–'}</div>
    </td>
  )
}

export function MaliyetSekmesi({ id, birim }: { id: number; birim: string | null }) {
  const q = useMaliyet(id, true)
  if (q.isPending) return <Yukleniyor />
  if (q.isError) return <Hata hata={q.error} />
  const m = q.data
  const y = Object.fromEntries(m.yontemler.map(x => [x.kod, x])) as Record<MaliyetYontemi['kod'], MaliyetYontemi>
  const satirlar = fiyatSatirlari(m)
  // Alış yoksa (üretilen mamul) son maliyet üretimden gelir.
  const uretimden = m.sonAlisMaliyeti == null && m.sonUretimMaliyeti != null
  const sonMaliyet = m.sonAlisMaliyeti ?? m.sonUretimMaliyeti
  const sonTarih = m.sonAlisTarihi ?? m.sonUretimTarihi
  const sonAd = uretimden ? 'Son üretim' : 'Son alış'
  // Satışın yarısından fazlası stok girişi olmadan yapıldıysa (ör. üretim stoğa girilmemiş) maliyet ve kâr güvenilmez.
  const guvensiz = m.satisMiktari > 0 && m.eksiyeDusen > m.satisMiktari / 2

  return (
    <>
      <div className="gostergeler">
        <Gosterge baslik="Ağırlıklı ortalama maliyet" ikon={Calculator} renk="mavi" deger={para(y.ortalama.siradaki)}
          alt={m.verimOrtalamaMaliyet ? `Verim'in alış ortalaması ${para(m.verimOrtalamaMaliyet)}` : 'birim başına, KDV hariç'} />
        <Gosterge baslik="FIFO maliyet (sıradaki satış)" ikon={Layers} renk="mor" deger={y.fifo.siradaki != null ? para(y.fifo.siradaki) : '–'}
          alt={y.fifo.stokBirim != null ? `kalan stok ortalaması ${para(y.fifo.stokBirim)}` : 'kalan parti yok'} />
        <Gosterge baslik={`${sonAd} maliyeti`} ikon={Coins} renk="yesil" deger={sonMaliyet != null ? para(sonMaliyet) : '–'}
          alt={sonTarih ? tarih(sonTarih) : 'bu yıl alış ve üretim yok'} />
        <Gosterge baslik="Gerçekleşen ort. satış fiyatı" ikon={TrendingUp} renk="turuncu" deger={m.ortalamaSatisFiyati != null ? para(m.ortalamaSatisFiyati) : '–'}
          alt={m.satisMiktari ? `${sayi(m.satisMiktari)} ${birim ?? ''} · KDV hariç` : 'bu yıl satış yok'} />
      </div>

      {m.alisMinimum != null && m.alisMaksimum != null && m.alisMinimum > 0 && m.alisMaksimum / m.alisMinimum >= 5 && (
        <p className="uyari hata-kutu"><AlertTriangle size={16} />
          Bu ürünün alış maliyetleri arasında {sayi(m.alisMaksimum / m.alisMinimum)} kat fark var ({para(m.alisMinimum)} – {para(m.alisMaksimum)}). Birim ya da çarpan yanlış girilmiş olabilir; maliyetler bu yüzden yanıltıcı olabilir.
          <Link to={`/stok/kontrol?stok=${id}`} className="baglanti">Alışları incele</Link>
        </p>
      )}
      {guvensiz && (
        <p className="uyari hata-kutu"><AlertTriangle size={16} />
          Bu yıl satılan {sayi(m.satisMiktari)} {birim} ürünün {sayi(m.eksiyeDusen)} {birim} kadarı stokta yokken satılmış (giriş kaydı yok; ör. üretim stoğa girilmemiş).
          Maliyet bu satışlar için bilinmiyor; aşağıdaki kâr rakamları güvenilir değil.
        </p>
      )}
      {(m.tahminiMiktar > 0 || (m.eksiyeDusen > 0 && !guvensiz)) && (
        <p className="uyari"><AlertTriangle size={16} />
          {m.tahminiMiktar > 0 && <> {sayi(m.tahminiMiktar)} {birim} girişin maliyeti Verim'de yok (çoğunlukla yıl başı devri); bunlar tahmini değerlendi.</>}
          {m.eksiyeDusen > 0 && <> Yıl içinde {sayi(m.eksiyeDusen)} {birim} stok eksiye düşerek çıktı; bu çıkışların FIFO/LIFO maliyeti ortalamayla alındı.</>}
        </p>
      )}

      <Kart baslik="Fiyata göre birim kâr (KDV hariç)">
        {satirlar.length ? (
          <div className="yatay-kaydir">
            <table className="basit-tablo kar-tablosu">
              <thead>
                <tr><th>Fiyat</th><th className="sag">Satış fiyatı</th>
                  <th className="sag">Ortalama<div className="kucuk-yazi">{para(y.ortalama.siradaki)}</div></th>
                  <th className="sag">FIFO<div className="kucuk-yazi">{y.fifo.siradaki != null ? para(y.fifo.siradaki) : '–'}</div></th>
                  <th className="sag">LIFO<div className="kucuk-yazi">{y.lifo.siradaki != null ? para(y.lifo.siradaki) : '–'}</div></th>
                  <th className="sag">{sonAd}<div className="kucuk-yazi">{sonMaliyet != null ? para(sonMaliyet) : '–'}</div></th></tr>
              </thead>
              <tbody>
                {satirlar.map(s => (
                  <tr key={s.ad}>
                    <td>{s.ad}{s.alt && <div className="kucuk-yazi soluk">{s.alt}</div>}</td>
                    <td className="sag kalin">{para(s.fiyat)}</td>
                    <KarHucresi fiyat={s.fiyat} maliyet={y.ortalama.siradaki} />
                    <KarHucresi fiyat={s.fiyat} maliyet={y.fifo.siradaki} />
                    <KarHucresi fiyat={s.fiyat} maliyet={y.lifo.siradaki} />
                    <KarHucresi fiyat={s.fiyat} maliyet={sonMaliyet} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <Bos metin="Satış fiyat listesi ve bu yıl satış yok." />}
        <p className="not soluk">Marj = kâr ÷ satış fiyatı. Kâr oranı = kâr ÷ maliyet. KDV dahil fiyat listeleri kartın KDV oranıyla (%{sayi(m.kdv)}) KDV hariçe çevrildi.</p>
      </Kart>

      <div className="izgara iki">
        <Kart baslik="Yöntemlere göre stok değeri ve dönem kârı">
          <table className="basit-tablo">
            <thead><tr><th>Yöntem</th><th className="sag">Stok değeri</th><th className="sag">Satılan malın maliyeti</th><th className="sag">Brüt kâr</th></tr></thead>
            <tbody>
              {m.yontemler.map(x => (
                <tr key={x.kod}>
                  <td>{x.ad}</td>
                  <td className="sag">{para(x.stokDegeri)}{x.stokBirim != null && <div className="kucuk-yazi soluk">birim {para(x.stokBirim)}</div>}</td>
                  <td className="sag">{para(x.smm)}</td>
                  <td className={'sag ' + (x.brutKar < 0 ? 'eksi-renk' : 'iyi-renk')}>{para(x.brutKar)}{x.brutKarOrani != null && <div className="kucuk-yazi">{oran(x.brutKarOrani * 100)}</div>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="not soluk">Mevcut {sayi(m.mevcut)} {birim} · bu yıl satış {para(m.satisTutari)} (KDV hariç, iadeler düşülmüş).</p>
        </Kart>

        <Kart baslik={`FIFO kalan partiler (${m.fifoPartileri.length})`}>
          {m.fifoPartileri.length ? (
            <div className="yatay-kaydir" style={{ maxHeight: 360 }}>
              <table className="basit-tablo">
                <thead><tr><th>Tarih</th><th>Giriş</th><th className="sag">Kalan</th><th className="sag">Birim maliyet</th></tr></thead>
                <tbody>
                  {m.fifoPartileri.map((p, i) => (
                    <tr key={i}>
                      <td>{tarih(p.tarih)}</td>
                      <td><IslemRozeti kod={p.islem} />{p.tahmini && <span className="rozet turuncu" title="Verim'de maliyet yok; tahmini"> tahmini</span>}</td>
                      <td className="sag">{sayi(p.miktar)}</td><td className="sag">{para(p.birimMaliyet)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <Bos metin="Kalan parti yok (stok sıfır ya da eksi)." />}
        </Kart>
      </div>
      <p className="not soluk">{m.not}</p>
    </>
  )
}

/** Kâr tablosunun satırları: satış fiyat listeleri (ana birimde) + gerçekleşen ortalama ve son satış fiyatı. */
function fiyatSatirlari(m: StokMaliyeti) {
  const s: { ad: string; alt?: string; fiyat: number }[] = m.fiyatlar
    .filter(f => f.anaBirim)
    .map(f => ({ ad: f.grup, alt: f.kdvDahil ? `liste ${para(f.fiyat)} KDV dahil` : undefined, fiyat: f.kdvHaric }))
  if (m.ortalamaSatisFiyati != null) s.push({ ad: 'Gerçekleşen ortalama satış', alt: `bu yıl ${sayi(m.satisMiktari)} birim satıldı`, fiyat: m.ortalamaSatisFiyati })
  if (m.sonSatisFiyati != null) s.push({ ad: 'Son satış', alt: tarih(m.sonSatisTarihi), fiyat: m.sonSatisFiyati })
  return s
}
