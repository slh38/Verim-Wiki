---
ozet: Belge UUID'si adına global geçici tablo (##<tip>_<uuid>) oluşturup belge satırlarının toplam alanlarını içine kopyalar — ekranda belge toplamlarını hızlı hesaplamak için.
durum: taslak
tanim_hash: e2d8e68f4b
---

Parametreler: `@tip` (ör. 'F'), `@belge_uuid`. Varsa siler, dinamik SQL ile `##F_<uuid>` tablosunu (Belge_UUID, BelgeDT_UUID, TOPLAM, KDVTL, INDTL, TOPLAMMALIYET, OTVTUTARI, TEVKIFAT_KDVSI, GIRENMIKTAR, CIKANMIKTAR, SATICIPRIMI, MIKTARI, EkVergiler, SATIRTUTARI…) PK ile oluşturur ve doldurur.

**Not:** Dinamik SQL'de UUID doğrudan birleştiriliyor; UUID kullanıcıdan gelmediği sürece risk yok. API'den çağrılması önerilmez.
