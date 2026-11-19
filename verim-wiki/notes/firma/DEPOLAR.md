---
ozet: Depo kartları. Her stok hareketi (FATURADT, STOKFISIDT, SIPARISDT) Depolar_FID ile bir depoya bağlıdır; depo bazında mevcut, hareketlerden hesaplanır (tabloda tutulmaz).
durum: taslak
kolonlar:
  Depolar_ID:
    genel: "Birincil anahtar. FATURADT/STOKFISIDT/SIPARISDT/IRSALIYE/FATURA.Depolar_FID, STOKFISI.Depolar_FID2 (transfer hedefi) buraya bakar."
  DEPOADI:
    genel: "Depo adı (varchar(20)). Örnekler: 'MERKEZ', 'Merkez Depo', 'Şube Depo', 'DEPO 11'."
    sektor:
      siparis: "Şehir/marka bazlı depolar ('KAYSERİ TEŞHİR', 'ARÇELİK') — 14 depo."
      mezbaha: "Numaralı depolar ('DEPO 1'…'DEPO 11')."
  DEPOKODU:
    genel: "Depo kodu ('01', '02'…; V21'de '1','2','3'). V8'de bir depoda boş."
  DEPOMALIYETI:
    genel: "Depo maliyeti — yalnız V1'de 2 depoda dolu; veritabanında yazan nesne yok (masaüstü Verim raporunun sakladığı değer, muhtemelen). Güncel sayılmamalı."
  CIKISTUTARI:
    genel: "Çıkış tutarı — DEPOMALIYETI ile aynı durum (V1, yazan nesne yok)."
  DEPOBAKIYESI:
    genel: "Depo bakiyesi — DEPOMALIYETI ile aynı durum."
  DEPOFARKI:
    genel: "Depo farkı — DEPOMALIYETI ile aynı durum."
  ADRES1:
    genel: Depo adresi.
  ADRES2:
    genel: Depo adresi 2.
  KaliteKontrol:
    genel: "Kalite kontrol deposu bayrağı (View_IRSALIYE okuyor). Hiçbir veritabanında dolu değil."
  MevcudaEkleme:
    genel: "1 ise depo 'satılabilir' mevcuda katılmaz (View_AktifDepoToplamlari). Hiçbir veritabanında dolu değil — tüm depolar mevcuda dahil."
sorular:
  - "V1'deki DEPOMALIYETI/CIKISTUTARI/DEPOBAKIYESI/DEPOFARKI değerlerini hangi ekran yazıyor (masaüstü depo raporu mu)?"
kaynaklar:
  - View_AktifDepoToplamlari, View_IRSALIYE, FN$DepolarinStokMevcudu, FN$DepoStokMevcutlari
  - "profil: DEPOLAR satır sayıları V21=3, Altın=1, V1=14, V2=2, V3=11, V8=3"
---

## Ne işe yarar

Depo tanımı. Depo bazında stok **tabloda tutulmaz**; hareketlerden hesaplanır:

| Nesne | Kaynak | Not |
|---|---|---|
| `View_DepoMevcutlari` | `View_STOKHAREKETLERI_KISA` (FATURADT + STOKFISIDT) | 🟧 `__GeraPOSStokGetir` bunu okur (POS'taki depo stoğu) |
| `FN$DepolarinStokMevcudu(@stokid)` | FATURADT + STOKFISIDT (`UNION ALL`) | Bir stoğun depo depo mevcudu — doğru |
| `FN$DepoStokMevcutlari(@depoid)` | FATURADT + STOKFISIDT (`UNION`, satır ID'li) | Bir deponun tüm stokları |
| `View_AktifDepoToplamlari` | aynı, `MevcudaEkleme = 0` depolar | "Satılabilir" toplam |
| `FN$LokasyonStokMevcudu`, `FN$StokDepoMevcudu`, `FN$TarihliStokDepoMevcudu` | lokasyon ve tarih kırılımı | |
| 🟧 `__DepolarinStokMevcuduRezervli()` | `View_STOKHAREKETLERI` − açık sipariş | GeraPOSWeb kullanıyor; bkz. sorunlar |

Depo transferi `ST_DepoTransferi` stok fişidir: çıkış satırı kaynak depoya, trigger'ın yazdığı ayna satır hedef depoya düşer (bkz. [STOKFISIDT](STOKFISIDT.md)). Stok toplamında (`STOKKART.GIREN/CIKAN`) transfer sayılmaz; depo bazında sayılır.

## Bilinen sorunlar

Ayrıntı ve öneriler için [Depo, sayım, transfer, lot/seri](../../../akislar/depo.md) sayfasına bakın.
