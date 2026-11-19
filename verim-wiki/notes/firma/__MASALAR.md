---
ozet: Restoran masaları (ve paket servis 'masaları') — departmana (salon/kat/paket) bağlı; masanın dolu olup olmadığı bu tabloda değil, açık adisyon faturasından anlaşılır.
durum: taslak
kolonlar:
  ID:
    genel: Masa ID'si. FATURA.PerFatura_FID ve __SEPET.Masa_FID buraya bakar.
  Departman_FID:
    genel: Salon / kat / paket bölümü → __DEPARTMANLAR.
  MasaAdi:
    genel: "Masa adı ('Masa - 25', 'PAKET - 3' — paket servis siparişleri de sanal masa olarak tutulur)."
  Kullanimda:
    genel: "Masa kullanımda bayrağı — **hiç set edilmiyor** (tüm DB'lerde 0). __GeraPOSTetikleme okuyor ama değeri anlamsız. Doluluk için açık adisyona bakılmalı."
  AcilisZamani:
    genel: Masanın son açılış zamanı (POS yazıyor).
  MasaKodu:
    genel: Masa kodu (QR/menü eşleşmesi için olabilir; neredeyse boş).
---

## Masa doluluğu nasıl anlaşılır

Masa **dolu** = o masaya ait açık adisyon faturası var:

```sql
SELECT M.ID, M.MasaAdi, F.Fatura_ID, F.NETBORC
FROM __MASALAR M
LEFT JOIN FATURA F ON F.PerFatura_FID = M.ID AND F.KAPATMA = '-' AND F.ACIKLAMA4 = 'AdisyonFisi'
```

Kalan tutar için `__MasaGetir` fatura tutarından masaya yapılmış KASAISLEM/BANKAISLEM tahsilatlarını düşer.

Köken: 🟧 yerel geliştirme. Verim çekirdeğinde masa kavramı yok; masa bağı çekirdek `FATURA.PerFatura_FID` kolonu "ödünç alınarak" kurulmuş.
