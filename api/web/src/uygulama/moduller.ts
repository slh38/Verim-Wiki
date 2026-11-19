// Menü ve modüller tek yerde. Yeni modül: buraya satır + sayfalar/ altında ekran + main.tsx'te yol.
// yetki: Verim yetki kodu (yoksa menüde görünmez). hazir=false: "yakında" olarak gösterilir.
import type { LucideIcon } from 'lucide-react'
import { Boxes, Factory, LayoutDashboard, Receipt, ShoppingCart, Truck, UserCog, Users, Wallet } from 'lucide-react'

export type Modul = { yol: string; ad: string; aciklama: string; ikon: LucideIcon; yetki?: string; hazir: boolean; renk: string }

export const anaSayfa: Modul = { yol: '/', ad: 'Ana Sayfa', aciklama: 'Rapor paneli', ikon: LayoutDashboard, hazir: true, renk: 'mavi' }

export const raporlar: Modul[] = [
  { yol: '/stok', ad: 'Stok Raporları', aciklama: 'Stok durumu, depo, hareket', ikon: Boxes, yetki: 'StokIzleme', hazir: true, renk: 'mavi' },
  { yol: '/satis', ad: 'Satış Raporları', aciklama: 'Satış, kârlılık, ürün analizi', ikon: ShoppingCart, yetki: 'GenelRaporlar', hazir: true, renk: 'mor' },
  { yol: '/cari', ad: 'Cari Raporları', aciklama: 'Bakiye, hareket, yaşlandırma', ikon: Users, hazir: false, renk: 'yesil' },
  { yol: '/uretim', ad: 'Üretim Raporları', aciklama: 'Üretim emri, sarf, maliyet', ikon: Factory, hazir: false, renk: 'turuncu' },
  { yol: '/alis', ad: 'Alış Raporları', aciklama: 'Alış, tedarikçi, fiyat analizi', ikon: Truck, hazir: false, renk: 'turuncu' },
  { yol: '/finans', ad: 'Kasa / Finans', aciklama: 'Kasa, banka, çek', ikon: Wallet, hazir: false, renk: 'yesil' },
  { yol: '/kullanici', ad: 'Kullanıcı Raporları', aciklama: 'Kullanıcı bazlı satış ve işlem', ikon: UserCog, hazir: false, renk: 'mor' },
  { yol: '/fatura', ad: 'Fatura Raporları', aciklama: 'Fatura, e-belge durumu', ikon: Receipt, hazir: false, renk: 'mavi' },
]
