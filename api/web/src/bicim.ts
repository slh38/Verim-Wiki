// Türkçe sayı, para ve tarih biçimleri.
const sayiB = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })
const paraB = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const yuzdeB = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' })

export const sayi = (n: number | null | undefined) => (n == null ? '' : sayiB.format(n))
export const para = (n: number | null | undefined) => (n == null ? '' : '₺' + paraB.format(n))
export const yuzde = (n: number) => yuzdeB.format(n) + '%'

/** 1.234.567 → "1,2 Mn"; 12.400 → "12,4 B" (grafik eksenleri). */
export const kisa = (n: number) => {
  const m = Math.abs(n)
  if (m >= 1e9) return sayiB.format(+(n / 1e9).toFixed(1)) + ' Mr'
  if (m >= 1e6) return sayiB.format(+(n / 1e6).toFixed(1)) + ' Mn'
  if (m >= 1e3) return sayiB.format(+(n / 1e3).toFixed(1)) + ' B'
  return sayiB.format(n)
}

export const tarih = (s: string | Date | null | undefined) => (s ? new Date(s).toLocaleDateString('tr-TR') : '')
export const tarihSaat = (s: string | Date) => new Date(s).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })

/** Yerel tarih → 'YYYY-MM-DD' (saat dilimi kaymadan). */
export const isoGun = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const aylar = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
export const ayEtiketi = (a: string) => `${aylar[+a.slice(5, 7) - 1]} ${a.slice(2, 4)}`

/** Değişim yüzdesi; önceki 0 ise null. */
export const degisim = (bu: number, onceki: number) => (onceki ? ((bu - onceki) / Math.abs(onceki)) * 100 : null)

export const islemAdi: Record<string, string> = {
  FT_Satis: 'Satış faturası', FT_Alis: 'Alış faturası', FT_SatisIade: 'Satış iadesi', FT_AlisIade: 'Alış iadesi',
  FT_SatisIK: 'Satış (iç)', FT_Ihracat: 'İhracat', IR_Satis: 'Satış irsaliyesi', IR_Alis: 'Alış irsaliyesi',
  IR_KonsinyeCikis: 'Konsinye çıkış', ST_Devir: 'Devir', ST_MalSayimi: 'Sayım', ST_DepoTransferi: 'Depo transferi',
  ST_UretimGiris: 'Üretim girişi', ST_UretimCikis: 'Üretim çıkışı', ST_SairGiris: 'Diğer giriş', ST_SairCikis: 'Diğer çıkış',
  FT_AlisIK: 'Alış (ihraç kayıtlı)', FT_Mustahsil: 'Müstahsil makbuzu', FT_VerilenFF: 'Verilen fiyat farkı', FT_AlinanFF: 'Alınan fiyat farkı',
}

/**
 * İşlem kodunun renk sınıfı (rozet). Aynı renk bütün ekranlarda aynı anlama gelir:
 * mavi satış · yeşil alış / tahsilat · kırmızı iade / ödeme · mor sayım, devir, açılış · turuncu üretim · gri transfer ve diğer.
 */
export function islemRengi(kod: string | null | undefined): string {
  const k = (kod ?? '').trim()
  if (!k) return 'gri'
  if (/Iade/i.test(k)) return 'kirmizi'
  if (/Uretim/.test(k)) return 'turuncu'
  if (/MalSayimi|Devir|Acilis/.test(k)) return 'mor'
  if (/Transfer|Virman|FF$|Sair/.test(k)) return 'gri'
  if (/^(FT|IR)_(Satis|Ihracat|Konsinye)/.test(k)) return 'mavi'
  if (/^(FT|IR)_(Alis|Mustahsil)/.test(k)) return 'yesil'
  if (/Tahsil|GelenHavale/.test(k)) return 'yesil'
  if (/Odeme|GonderilenHavale/.test(k)) return 'kirmizi'
  return 'gri'
}

/** Finans kategorisinin renk sınıfı. */
export const finansRengi: Record<string, string> = {
  Tahsilat: 'yesil', Odeme: 'kirmizi', BankaIslemi: 'turuncu', IcTransfer: 'gri', Acilis: 'mor', Diger: 'gri',
}

export const cariTurleri: Record<string, string> = {
  CRK_Alici: 'Alıcı', CRK_Satici: 'Satıcı', CRK_AliciSatici: 'Alıcı/Satıcı', CRK_Perakende: 'Perakende',
  CRK_Personel: 'Personel', CRK_Masraf: 'Masraf', CRK_Ortak: 'Ortak', CRK_Ozel: 'Özel',
}

/** Döviz tutarı: TL için ₺, diğerleri kodla. */
export const dovizli = (n: number | null | undefined, doviz = 'TL') =>
  n == null ? '' : doviz === 'TL' ? para(n) : `${new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${doviz}`

export const siparisDurumu: Record<string, string> = {
  SP_Bekliyor: 'Bekliyor', SP_OnayBekliyor: 'Onay bekliyor', SP_Onaylandi: 'Onaylandı', SP_Planlaniyor: 'Planlanıyor', SP_Uretiliyor: 'Üretiliyor',
  SP_Hazir: 'Hazır', SP_Hazirlaniyor: 'Hazırlanıyor', SP_Karsilandi: 'Karşılandı', SP_Tamamlandi: 'Tamamlandı', SP_IptalEdildi: 'İptal',
}
export const siparisTuru: Record<string, string> = {
  SP_AlinanSiparis: 'Alınan sipariş', SP_VerilenSiparis: 'Verilen sipariş', SP_AlinanTeklif: 'Alınan teklif', SP_VerilenTeklif: 'Verilen teklif', SP_Tedarik: 'Tedarik talebi',
}

// ---------- finans ----------
export const finansKategori: Record<string, string> = {
  Tahsilat: 'Tahsilat', Odeme: 'Ödeme', BankaIslemi: 'Banka işlemi', IcTransfer: 'İç transfer', Acilis: 'Açılış (devir)', Diger: 'Diğer',
}
export const finansIslem: Record<string, string> = {
  KS_Tahsil: 'Nakit tahsilat', KS_Odeme: 'Nakit ödeme', KS_BankayaYatan: 'Bankaya yatan', KS_BankadanCekilen: 'Bankadan çekilen',
  KS_AcilisKarti: 'Kasa açılışı', KS_VirmanBorc: 'Kasa virmanı (giriş)', KS_VirmanAlacak: 'Kasa virmanı (çıkış)',
  KS_DovizAlis: 'Döviz alış', KS_DovizAlisE: 'Döviz alış (döviz kasası)', KS_DovizSatis: 'Döviz satış', KS_DovizSatisA: 'Döviz satış (döviz kasası)',
  BN_PosKartTahsil: 'POS tahsilat', BN_PosKartOdeme: 'Kredi kartıyla ödeme', BN_GelenHavale: 'Gelen havale', BN_GonderilenHavale: 'Gönderilen havale',
  BN_KasadanYatan: 'Kasadan yatan', BN_KasayaAktarilan: 'Kasaya aktarılan', BN_VirmanBorc: 'Banka virmanı (giriş)', BN_VirmanAlacak: 'Banka virmanı (çıkış)',
  BN_BankaIslemi: 'Banka işlemi', BN_CekTahsil: 'Çek tahsili', BN_SenetTahsil: 'Senet tahsili', BN_CekOdemeBanka: 'Çek ödemesi', BN_AcilisKarti: 'Banka açılışı',
}
export const cekDurumu: Record<string, string> = {
  Portfoyde: 'Portföyde', Tahsilde: 'Tahsilde', Bankada: 'Bankada', Teminatta: 'Teminatta', TahsilEdildi: 'Tahsil edildi', CiroEdildi: 'Ciro edildi',
  Odendi: 'Ödendi', KendiCekimiz: 'Kendi çekimiz', KendiSenedimiz: 'Kendi senedimiz', IadeVerildi: 'İade verildi', Karsiliksiz: 'Karşılıksız',
}
export const cekTuru: Record<string, string> = {
  CK_MusteriCeki: 'Müşteri çeki', CK_MusteriSenedi: 'Müşteri senedi', CK_KendiCekimiz: 'Kendi çekimiz', CK_KendiSenedimiz: 'Kendi senedimiz',
}

export const uretimDurumu: Record<string, string> = { tamam: 'Tamamlandı', devam: 'Devam ediyor', bekliyor: 'Bekliyor' }
const oranB = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 })
/** İşaretsiz oran (0–100): "%95,8". Değişim için yuzde kullanılır. */
export const oran = (n: number) => '%' + oranB.format(n)
