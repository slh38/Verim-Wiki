// Menü ve modüller tek yerde. Yeni modül: buraya satır + sayfalar/ altında ekran + main.tsx'te yol.
// yetki: Verim yetki kodu (yoksa menüde görünmez). hazir=false: "yakında" olarak gösterilir.
import type { LucideIcon } from 'lucide-react'
import { Boxes, ClipboardList, Factory, LayoutDashboard, Receipt, ShoppingCart, Truck, UserCog, Users, Wallet } from 'lucide-react'

export type Modul = { yol: string; ad: string; aciklama: string; ikon: LucideIcon; yetki?: string | string[]; hazir: boolean; renk: string }

export const anaSayfa: Modul = { yol: '/', ad: 'Ana Sayfa', aciklama: 'Rapor paneli', ikon: LayoutDashboard, hazir: true, renk: 'mavi' }

export const raporlar: Modul[] = [
  { yol: '/stok', ad: 'Stok Raporları', aciklama: 'Stok durumu, depo, hareket', ikon: Boxes, yetki: 'StokIzleme', hazir: true, renk: 'mavi' },
  { yol: '/satis', ad: 'Satış Raporları', aciklama: 'Satış, kârlılık, ürün analizi', ikon: ShoppingCart, yetki: 'GenelRaporlar', hazir: true, renk: 'mor' },
  { yol: '/cari', ad: 'Cari Raporları', aciklama: 'Bakiye, ekstre, vade analizi', ikon: Users, yetki: 'CariIzleme', hazir: true, renk: 'yesil' },
  { yol: '/siparis', ad: 'Sipariş Raporları', aciklama: 'Sipariş, kanal, açık siparişler', ikon: ClipboardList, yetki: 'SP_AlinanSiparisIzleme', hazir: true, renk: 'turuncu' },
  { yol: '/uretim', ad: 'Üretim Raporları', aciklama: 'İş emri, aşama, parti, hammadde tüketimi', ikon: Factory, yetki: 'UretimEmriIzleme', hazir: true, renk: 'turuncu' },
  { yol: '/alis', ad: 'Alış Raporları', aciklama: 'Tedarikçi, ürün fiyatı, gider analizi', ikon: Truck, yetki: 'FT_AlisIzleme', hazir: true, renk: 'turuncu' },
  { yol: '/finans', ad: 'Kasa / Finans', aciklama: 'Kasa, banka, nakit akışı, çek', ikon: Wallet, yetki: ['KasaIzleme', 'BankaIzleme', 'CekSenetIzleme'], hazir: true, renk: 'yesil' },
  { yol: '/satis?kirilim=plasiyer', ad: 'Plasiyer Satışları', aciklama: 'Satış elemanı bazlı satış', ikon: UserCog, yetki: 'GenelRaporlar', hazir: true, renk: 'mor' },
  { yol: '/fatura', ad: 'Fatura Raporları', aciklama: 'Fatura listesi, KDV, e-belge takibi', ikon: Receipt, yetki: 'FT_SatisIzleme', hazir: true, renk: 'mavi' },
]
