---
ozet: "🟧 Üretim aşama hareketi: bir iş emrinin bir aşamada ne kadar işlendiği, operatör, başlangıç/bitiş zamanı. __UretimGirisCikisYap 'GCFIS' satırı yazar; aşama ekranları aşama adıyla (KUMAŞ KESİM, MONTAJ, BOYAHANE…) yazar. Elitra 31.138, Brango 1.518, adım 48."
durum: taslak
kolonlar:
  UretimAsama_ID:
    genel: Birincil anahtar.
  Uretim_FID:
    genel: İş emri.
  ISLEMTIPI:
    genel: "'GCFIS' (stok giriş/çıkış fişi yazılan bildirim) ya da aşama adı."
  AsamaSirasi:
    genel: "Aşama sırası; -1 = GCFIS satırı."
  OncekiAsama:
    genel: Önceki aşama (GCFIS satırında bildirilen aşama ID'si).
  UretimAsamaAdi_FID:
    genel: Aşama (__URETIMASAMAADI); GCFIS satırında -1.
  TARIH:
    genel: Tarih.
  SAAT:
    genel: Saat (metin).
  MIKTAR:
    genel: İşlenen miktar.
  GIREN:
    genel: Aşamaya giren.
  CIKAN:
    genel: Aşamadan çıkan.
  Zaman:
    genel: Bitiş zamanı.
  OncekiZaman:
    genel: Başlangıç zamanı.
  OPERATOR:
    genel: Operatör.
  Miktar2:
    genel: İkinci miktar (Brango).
  Miktar3:
    genel: Üçüncü miktar (Brango).
kaynaklar:
  - "__UretimGirisCikisYap, __FASONDELETE, __STOKFISIDT_DELETE; GeraPOSWeb UretimAsamaService"
  - "elitra/brango yetim kayıt sorgusu: 183 / 24 satırın emri silinmiş"
---
