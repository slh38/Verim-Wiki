// Verim Rapor — sade JS, derleme aracı yok. Veriyi aynı adresteki API'den alır.
// Kurallar: bütün metin textContent ile yazılır (ürün adları HTML olarak yorumlanmaz); hata mesajında kayıt no gösterilir.
'use strict';

const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];

// ---------- biçim ----------
const sayiB = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 });
const paraB = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sayi = n => n == null ? '' : sayiB.format(n);
const para = n => n == null ? '' : paraB.format(n);
const kisa = n => {
  const m = Math.abs(n);
  if (m >= 1e6) return sayiB.format(+(n / 1e6).toFixed(1)) + ' Mn';
  if (m >= 1e3) return sayiB.format(+(n / 1e3).toFixed(1)) + ' bin';
  return sayiB.format(n);
};
const tarih = s => s ? new Date(s).toLocaleDateString('tr-TR') : '';
const isoGun = d => d.toISOString().slice(0, 10);

// ---------- DOM yardımcıları ----------
function el(etiket, ozellik = {}, ...cocuklar) {
  const e = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of cocuklar.flat()) if (c != null) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}
const td = (metin, sinif) => el('td', { class: sinif, text: metin ?? '' });
const sayiTd = n => td(sayi(n), 'sag' + (n < 0 ? ' eksi' : ''));

let bildirimZaman;
function bildir(mesaj) {
  const b = $('#bildirim');
  b.textContent = mesaj;
  b.hidden = false;
  clearTimeout(bildirimZaman);
  bildirimZaman = setTimeout(() => (b.hidden = true), 6000);
}

// ---------- oturum ----------
const depo = {
  al(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  yaz(k, v) { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch { /* yok say */ } },
};
const durum = { token: depo.al('token'), ozellik: null, tanim: null, stokSayfa: 1, kart: null };

class ApiHatasi extends Error {
  constructor(durumKodu, mesaj, kayitNo) { super(mesaj); this.durumKodu = durumKodu; this.kayitNo = kayitNo; }
  toString() { return this.message + (this.kayitNo ? ` (kayıt no: ${this.kayitNo})` : ''); }
}

async function api(yol, secenek = {}) {
  const basliklar = { Accept: 'application/json', ...(secenek.body ? { 'Content-Type': 'application/json' } : {}) };
  if (durum.token) basliklar.Authorization = 'Bearer ' + durum.token;
  let y;
  try {
    y = await fetch(yol, { ...secenek, headers: basliklar });
  } catch {
    throw new ApiHatasi(0, 'Sunucuya ulaşılamadı.');
  }
  if (y.status === 401 && durum.token && !yol.startsWith('/giris')) { cikis(); throw new ApiHatasi(401, 'Oturum süresi doldu, tekrar giriş yapın.'); }
  const govde = y.headers.get('content-type')?.includes('json') ? await y.json() : null;
  if (!y.ok) {
    const mesaj = govde?.detail || govde?.title || (y.status === 429 ? 'Çok fazla deneme, bir dakika bekleyin.' : `Hata ${y.status}`);
    throw new ApiHatasi(y.status, mesaj, govde?.kayitNo || y.headers.get('X-Kayit-No'));
  }
  return govde;
}

const sorgu = o => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) if (v !== '' && v != null) p.set(k, v);
  const s = p.toString();
  return s ? '?' + s : '';
};

// ---------- giriş ----------
async function girisYap(yol, govde) {
  const hata = $('#girisHata');
  hata.hidden = true;
  try {
    const y = await api(yol, { method: 'POST', body: govde ? JSON.stringify(govde) : undefined });
    durum.token = y.token;
    depo.yaz('token', y.token);
    await baslat();
  } catch (e) {
    hata.textContent = String(e);
    hata.hidden = false;
  }
}

function cikis() {
  durum.token = null;
  depo.yaz('token', null);
  $('#uygulama').hidden = true;
  $('#giris').hidden = false;
}

// ---------- başlangıç ----------
async function baslat() {
  if (!durum.token) { cikis(); return; }
  try {
    const [ben, ozellik, tanim] = await Promise.all([api('/ben'), api('/rapor/stok/ozellikler'), api('/rapor/stok/tanimlar')]);
    durum.ozellik = ozellik;
    durum.tanim = tanim;
    durum.ben = ben;
    $('#oturum').textContent = `${ben.kullanici.ad} · ${ben.firma.yil}`;
    $('#giris').hidden = true;
    $('#uygulama').hidden = false;
    secenekleriDoldur();
    // Satış yetkisi yoksa sekme gizlenir.
    $('[data-sekme="satis"]').hidden = !ben.yetkiler.includes('GenelRaporlar');
    const yil = ben.firma.yil;
    const f = $('#satisSuzgec');
    if (!f.bas.value) { f.bas.value = `${yil}-01-01`; f.bit.value = isoGun(new Date(Math.min(Date.now(), Date.UTC(yil, 11, 31)))); }
    stokListele(1);
  } catch (e) {
    if (e.durumKodu !== 401) bildir(String(e));
    cikis();
  }
}

function secenekleriDoldur() {
  const t = durum.tanim;
  for (const form of [$('#stokSuzgec'), $('#satisSuzgec')]) {
    const doldur = (ad, liste, ilk) => {
      const s = form.elements[ad];
      s.replaceChildren(el('option', { value: '', text: ilk }), ...liste.map(x => el('option', { value: x.id, text: x.ad ?? `#${x.id}` })));
      s.hidden = liste.length === 0;
    };
    doldur('grup', t.gruplar, 'Bütün gruplar');
    doldur('marka', t.markalar, 'Bütün markalar');
    doldur('kategori', t.kategoriler, 'Bütün kategoriler');
  }
}

// ---------- sekmeler ----------
function sekmeAc(ad) {
  $$('.sekmeler [data-sekme]').forEach(b => b.classList.toggle('etkin', b.dataset.sekme === ad));
  $$('.sayfa').forEach(s => (s.hidden = s.id !== 'sekme-' + ad));
  if (ad === 'satis' && !$('#satisTablo tbody').children.length) satisRaporla();
}

// ---------- stok listesi ----------
async function stokListele(sayfa) {
  const f = $('#stokSuzgec');
  const p = { ara: f.ara.value.trim(), durum: f.durum.value, grup: f.grup.value, marka: f.marka.value, kategori: f.kategori.value, stoklu: f.stoklu.value, sayfa, boyut: 50 };
  const govde = $('#stokTablo tbody');
  try {
    const y = await api('/rapor/stok' + sorgu(p));
    durum.stokSayfa = y.sayfa;
    govde.replaceChildren(...y.kayitlar.map(k => el('tr', { class: 'tik', tabindex: 0, onclick: () => kartAc(k.id), onkeydown: e => e.key === 'Enter' && kartAc(k.id) },
      td(k.kod), td(k.ad, 'ad'), td(k.grup, 'genis'), td(k.marka, 'genis'),
      el('td', { class: 'genis' }, el('span', { class: 'rozet' + (k.durum === 'Pasif' ? ' pasif' : ''), text: k.durum ?? '' })),
      sayiTd(k.mevcut), sayiTd(k.satilabilir))));
    if (!y.kayitlar.length) govde.replaceChildren(el('tr', {}, el('td', { colspan: 7, class: 'bos', text: 'Kayıt yok.' })));
    const son = Math.max(1, Math.ceil(y.toplam / y.boyut));
    $('#stokOzet').textContent = `${sayi(y.toplam)} stok`;
    $('#sayfaBilgi').textContent = `${y.sayfa} / ${son}`;
    $('#oncekiSayfa').disabled = y.sayfa <= 1;
    $('#sonrakiSayfa').disabled = y.sayfa >= son;
  } catch (e) { bildir(String(e)); }
}

// ---------- stok kartı ----------
async function kartAc(id) {
  const p = $('#kartPencere');
  try {
    const k = await api('/rapor/stok/' + id);
    durum.kart = k;
    $('#kartKod').textContent = k.kart.kod;
    $('#kartAd').textContent = k.kart.ad ?? '';
    const bilgi = (etiket, deger, sinif) => el('div', { class: 'bilgi kart' }, el('div', { class: 'etiket', text: etiket }), el('div', { class: 'deger ' + (sinif ?? ''), text: deger ?? '–' }));
    const c = k.kart;
    $('#kartBilgi').replaceChildren(
      bilgi('Mevcut', sayi(c.mevcut) + ' ' + (c.birim ?? ''), c.mevcut < 0 ? 'eksi' : ''),
      bilgi('Satılabilir', sayi(c.satilabilir), c.satilabilir < 0 ? 'eksi' : ''),
      bilgi('Durum', c.durum), bilgi('Grup', c.grup), bilgi('Marka', c.marka), bilgi('Kategori', c.kategori),
      bilgi('KDV', c.kdv != null ? '%' + sayi(c.kdv) : null), bilgi('Üretici kodu', c.ureticiKodu || null),
      bilgi('Son hareket', tarih(c.sonHareket) || null),
      ...(k.maliyet ? [bilgi('Alış fiyatı', para(k.maliyet.alisFiyati)), bilgi('Ort. maliyet', para(k.maliyet.ortalamaMaliyet))] : []));
    kartSekme('miktar');
    if (!p.open) p.showModal();
  } catch (e) { bildir(String(e)); }
}

function tablo(basliklar, satirlar) {
  if (!satirlar.length) return el('p', { class: 'bos', text: 'Kayıt yok.' });
  return el('div', { class: 'tablo-kap' }, el('table', { class: 'tablo' },
    el('thead', {}, el('tr', {}, basliklar.map(([b, s]) => el('th', { class: s, text: b })))),
    el('tbody', {}, satirlar)));
}

async function kartSekme(ad) {
  $$('[data-ksekme]').forEach(b => b.classList.toggle('etkin', b.dataset.ksekme === ad));
  const k = durum.kart, ic = $('#kartIcerik');
  ic.replaceChildren();
  try {
    if (ad === 'miktar') {
      const fark = k.kart.kartMevcut != null && Math.abs(k.kart.kartMevcut - k.kart.mevcut) > 0.001;
      ic.append(
        el('h3', { text: 'Depolar' }),
        tablo([['Depo'], ['Mevcut', 'sag']], k.depolar.map(d => el('tr', {}, td(d.depo ?? `Depo ${d.depoId}`), sayiTd(d.mevcut)))));
      if (fark) ic.append(el('p', { class: 'uyari', text: `Kart üzerindeki toplam (${sayi(k.kart.kartMevcut)}) hareket toplamından farklı. Raporda hareket toplamı esas alınır.` }));
      // Boyutu olmayan ALTSTOK satırları varyant değil; matriste gösterilmez.
      const varyant = k.varyantlar.filter(v => v.boyut1Id || v.boyut2Id);
      if (varyant.length) ic.append(el('h3', { text: 'Varyantlar (renk / beden)' }), varyantMatrisi(varyant));
    } else if (ad === 'fiyat') {
      ic.append(tablo([['Fiyat listesi'], ['Birim'], ['Fiyat', 'sag'], ['KDV']],
        k.fiyatlar.map(f => el('tr', {}, td(f.grup), td(f.birim), td(para(f.tutar) + ' ' + (f.paraBirimi ?? ''), 'sag'), td(f.kdvDahil ? 'Dahil' : 'Hariç')))));
    } else if (ad === 'barkod') {
      ic.append(tablo([['Barkod'], ['Birim'], ['Varyant']],
        k.barkodlar.map(b => el('tr', {}, td(b.kod), td(b.birim), td([b.boyut1, b.boyut2].filter(Boolean).join(' / '))))));
    } else if (ad === 'hareket') {
      ic.append(el('p', { class: 'bos', text: 'Yükleniyor…' }));
      const h = await api(`/rapor/stok/${k.kart.id}/hareketler`);
      const satir = [...h.hareketler].reverse().slice(0, 500);
      ic.replaceChildren(
        el('p', { class: 'soluk not', text: `${sayi(h.hareketler.length)} hareket${h.kesildi ? ' (son 5.000)' : ''}; en yeni üstte${satir.length < h.hareketler.length ? ', ilk 500 gösteriliyor' : ''}.` }),
        tablo([['Tarih'], ['İşlem'], ['Belge'], ['Depo'], ['Giren', 'sag'], ['Çıkan', 'sag'], ['Bakiye', 'sag']],
          satir.map(x => el('tr', {}, td(tarih(x.tarih)), td(islemAdi(x.islemKodu)), td(x.belgeNo), td(x.depo), sayiTd(x.giren || null), sayiTd(x.cikan || null), sayiTd(x.bakiye)))));
    } else if (ad === 'satis') {
      ic.append(el('p', { class: 'bos', text: 'Yükleniyor…' }));
      const y = await api('/rapor/stok/satis' + sorgu({ stok: k.kart.id, kirilim: 'ay' }));
      const g = el('div', { class: 'grafik kart' });
      ic.replaceChildren(
        el('div', { class: 'ozet-kartlar' }, ozetKart('Satış miktarı', sayi(y.toplamMiktar)), ozetKart('Tutar (KDV hariç)', para(y.toplamTutar) + ' TL')),
        el('h3', { text: 'Aylara göre satış miktarı' }), g);
      cubukGrafik(g, aylariTamamla(y.satirlar, y.bas, y.bit).map(s => ({ etiket: ayEtiketi(s.anahtar), deger: s.miktar, ipucu: `${ayEtiketi(s.anahtar)}: ${sayi(s.miktar)} adet, ${para(s.tutar)} TL` })));
    }
  } catch (e) {
    if (e.durumKodu === 403) ic.replaceChildren(el('p', { class: 'bos', text: 'Bu bölüm için yetkiniz yok.' }));
    else ic.replaceChildren(el('p', { class: 'bos hata', text: String(e) }));
  }
}

function varyantMatrisi(v) {
  const satirAd = [...new Set(v.map(x => x.boyut1 ?? '–'))];
  const sutunAd = [...new Set(v.map(x => x.boyut2 ?? '–'))];
  const deger = new Map(v.map(x => [`${x.boyut1 ?? '–'}|${x.boyut2 ?? '–'}`, x.mevcut]));
  return tablo([['', ''], ...sutunAd.map(s => [s, 'sag'])],
    satirAd.map(r => el('tr', {}, el('th', { text: r }), sutunAd.map(s => {
      const n = deger.get(`${r}|${s}`);
      return n == null ? td('') : sayiTd(n);
    }))));
}

const islemAdlari = {
  FT_Satis: 'Satış faturası', FT_Alis: 'Alış faturası', FT_SatisIade: 'Satış iadesi', FT_AlisIade: 'Alış iadesi',
  FT_SatisIK: 'Satış (iç)', FT_Ihracat: 'İhracat', IR_Satis: 'Satış irsaliyesi', IR_Alis: 'Alış irsaliyesi',
  IR_KonsinyeCikis: 'Konsinye çıkış', ST_Devir: 'Devir', ST_MalSayimi: 'Sayım', ST_DepoTransferi: 'Depo transferi',
  ST_UretimGiris: 'Üretim girişi', ST_UretimCikis: 'Üretim çıkışı', ST_SairGiris: 'Diğer giriş', ST_SairCikis: 'Diğer çıkış',
};
const islemAdi = k => islemAdlari[k] ?? k ?? '';

// ---------- satış raporu ----------
async function satisRaporla() {
  const f = $('#satisSuzgec');
  const kirilim = f.kirilim.value;
  const zaman = kirilim === 'ay' || kirilim === 'gun';
  // bit gün dahil: API'ye ertesi gün gönderilir.
  const bit = f.bit.value ? isoGun(new Date(Date.parse(f.bit.value) + 86400000)) : '';
  const p = { kirilim, bas: f.bas.value, bit, grup: f.grup.value, marka: f.marka.value, kategori: f.kategori.value,
    siralama: f.siralama.value, ilk: zaman ? 5000 : f.ilk.value };
  try {
    const y = await api('/rapor/stok/satis' + sorgu(p));
    $('#satisToplam').replaceChildren(
      ozetKart('Satış miktarı', sayi(y.toplamMiktar)), ozetKart('Tutar (KDV hariç)', para(y.toplamTutar) + ' TL'),
      ozetKart('Satır', sayi(y.toplamSatir)), ozetKart('Dönem', `${tarih(y.bas)} – ${tarih(new Date(Date.parse(y.bit) - 86400000))}`));
    const satirlar = kirilim === 'ay' ? aylariTamamla(y.satirlar, y.bas, y.bit) : y.satirlar;
    const ad = s => kirilim === 'ay' ? ayEtiketi(s.anahtar) : kirilim === 'gun' ? tarih(s.anahtar) : (s.ad ?? '(tanımsız)');
    const olcu = f.siralama.value === 'tutar' && !zaman ? 'tutar' : 'miktar';
    cubukGrafik($('#satisGrafik'), satirlar.slice(0, zaman ? 400 : 30).map(s => ({
      etiket: ad(s), deger: s[olcu], ipucu: `${ad(s)}: ${sayi(s.miktar)} adet, ${para(s.tutar)} TL`,
    })), { yatay: !zaman });
    const toplam = olcu === 'tutar' ? y.toplamTutar : y.toplamMiktar;
    $('#satisTablo tbody').replaceChildren(...satirlar.map(s => el('tr', {
      class: kirilim === 'stok' ? 'tik' : null, onclick: kirilim === 'stok' ? () => kartAc(+s.anahtar) : null,
    }, td(ad(s), 'ad'), sayiTd(s.miktar), td(para(s.tutar), 'sag'),
      td(toplam ? sayiB.format(100 * s[olcu] / toplam) + '%' : '', 'sag genis'), td(sayi(s.satir), 'sag genis'))));
    if (!satirlar.length) $('#satisTablo tbody').replaceChildren(el('tr', {}, el('td', { colspan: 5, class: 'bos', text: 'Bu dönemde satış yok.' })));
  } catch (e) { bildir(String(e)); }
}

function ozetKart(etiket, deger) {
  return el('div', { class: 'ozet kart' }, el('div', { class: 'etiket', text: etiket }), el('div', { class: 'deger', text: deger }));
}

const aylar = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const ayEtiketi = a => a ? `${aylar[+a.slice(5, 7) - 1]} ${a.slice(2, 4)}` : '';

/** Satış olmayan ayları 0 ile doldurur (grafikte boşluk ay atlaması gibi görünmesin). */
function aylariTamamla(satirlar, bas, bit) {
  const var_ = new Map(satirlar.map(s => [s.anahtar, s]));
  const sonuc = [];
  const d = new Date(bas), son = new Date(Date.parse(bit) - 1);
  for (let y = d.getFullYear(), m = d.getMonth(); y < son.getFullYear() || (y === son.getFullYear() && m <= son.getMonth()); m === 11 ? (y++, m = 0) : m++) {
    const a = `${y}-${String(m + 1).padStart(2, '0')}`;
    sonuc.push(var_.get(a) ?? { anahtar: a, ad: a, miktar: 0, tutar: 0, satir: 0 });
  }
  return sonuc;
}

// ---------- grafik (SVG, dış kütüphane yok) ----------
const SVG = 'http://www.w3.org/2000/svg';
function svg(etiket, oz = {}, ...c) {
  const e = document.createElementNS(SVG, etiket);
  for (const [k, v] of Object.entries(oz)) e.setAttribute(k, v);
  e.append(...c);
  return e;
}

function cubukGrafik(kap, veri, { yatay = false } = {}) {
  kap.replaceChildren();
  if (!veri.length) { kap.append(el('p', { class: 'bos', text: 'Gösterilecek veri yok.' })); return; }
  const enb = Math.max(...veri.map(v => v.deger), 0), enk = Math.min(...veri.map(v => v.deger), 0);
  const aralik = enb - enk || 1;
  const yazi = (x, y, t, oz = {}) => svg('text', { x, y, ...oz }, t);

  if (yatay) {
    const etiketG = 220, sag = 70, satirY = 24, G = 900, H = veri.length * satirY + 8;
    const olcek = v => (v - enk) / aralik * (G - etiketG - sag);
    const s = svg('svg', { viewBox: `0 0 ${G} ${H}`, role: 'img', 'aria-label': 'Çubuk grafik' });
    veri.forEach((v, i) => {
      const y = i * satirY + 4, x0 = etiketG + olcek(0), x1 = etiketG + olcek(v.deger);
      const ad = v.etiket.length > 34 ? v.etiket.slice(0, 33) + '…' : v.etiket;
      s.append(
        yazi(etiketG - 8, y + 15, ad, { 'text-anchor': 'end' }),
        svg('rect', { class: 'cubuk', x: Math.min(x0, x1), y, width: Math.max(1, Math.abs(x1 - x0)), height: satirY - 8, rx: 3 },
          svg('title', {}, v.ipucu ?? '')),
        yazi(Math.max(x0, x1) + 6, y + 15, kisa(v.deger)));
    });
    kap.append(s);
    return;
  }

  const G = 900, H = 260, sol = 52, alt = 28, ust = 10;
  const ic = H - alt - ust, gen = (G - sol - 8) / veri.length;
  const yk = v => ust + (enb - v) / aralik * ic;
  const s = svg('svg', { viewBox: `0 0 ${G} ${H}`, role: 'img', 'aria-label': 'Çubuk grafik' });
  for (let i = 0; i <= 4; i++) {
    const v = enk + aralik * i / 4, y = yk(v);
    s.append(svg('line', { class: 'eksen', x1: sol, x2: G - 8, y1: y, y2: y }), yazi(sol - 6, y + 4, kisa(v), { 'text-anchor': 'end' }));
  }
  const adim = Math.ceil(veri.length / 16);
  veri.forEach((v, i) => {
    const x = sol + i * gen, y0 = yk(0), y1 = yk(v.deger);
    s.append(svg('rect', { class: 'cubuk', x: x + gen * 0.15, y: Math.min(y0, y1), width: Math.max(1, gen * 0.7), height: Math.max(1, Math.abs(y1 - y0)), rx: 2 },
      svg('title', {}, v.ipucu ?? '')));
    if (i % adim === 0) s.append(yazi(x + gen / 2, H - 8, v.etiket, { 'text-anchor': 'middle' }));
  });
  kap.append(s);
}

// ---------- olaylar ----------
document.addEventListener('DOMContentLoaded', () => {
  $('#girisFormu').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    girisYap('/giris', { kullanici: f.kullanici.value, parola: f.parola.value });
    f.parola.value = '';
  });
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) $('#gelistirme').hidden = false;
  $('#gelistirmeGiris').addEventListener('click', () => girisYap('/gelistirme/token' + sorgu({ kullaniciId: $('#gelistirmeId').value })));
  $('#cikis').addEventListener('click', cikis);
  $$('[data-sekme]').forEach(b => b.addEventListener('click', () => sekmeAc(b.dataset.sekme)));
  $$('[data-ksekme]').forEach(b => b.addEventListener('click', () => kartSekme(b.dataset.ksekme)));
  $('#kartKapat').addEventListener('click', () => $('#kartPencere').close());
  $('#stokSuzgec').addEventListener('submit', e => { e.preventDefault(); stokListele(1); });
  $$('#stokSuzgec select').forEach(s => s.addEventListener('change', () => stokListele(1)));
  $('#oncekiSayfa').addEventListener('click', () => stokListele(durum.stokSayfa - 1));
  $('#sonrakiSayfa').addEventListener('click', () => stokListele(durum.stokSayfa + 1));
  $('#satisSuzgec').addEventListener('submit', e => { e.preventDefault(); satisRaporla(); });
  $('#satisSuzgec').kirilim.addEventListener('change', satisRaporla);
  baslat();
});
