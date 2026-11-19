# Modül: e-Fatura / e-Arşiv / e-İrsaliye

!!! info "Modül özeti"
    e-Belge ayrı tablo değil: gönderim sonucu FATURA / IRSALIYE kolonlarına (UUID, EFatura*, EIrsaliye*) yazılır. Bu modül yardımcı tabloları (iade referansı, vergi/muafiyet, teşvik, taşıma bilgisi, seriler, gelen e-fatura ara tabloları) içerir. GİB kod sözlükleri VerimSQL'de.
    Ayrıntı: **[e-Fatura / e-Arşiv / e-İrsaliye](../../../akislar/efatura.md)**.


## Tablolar (18)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md) | Sipariş/irsaliye/fatura satırına ait teknik detay metni (e-belgede satır açıklaması olarak); UUID ile satıra bağlanır. | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [EBELGEBILGISI](../tablolar/EBELGEBILGISI.md) | Belgeye özel e-belge alıcı bilgisi (cari kartından farklı ünvan, VKN, adres, e-posta, e-fatura posta kutusu) — perakende/tek seferlik alıcıl | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [EFAKTARAYAR](../tablolar/EFAKTARAYAR.md) | Gelen e-faturaları Verim'e aktarma ayarları (tedarikçi VKN bazında ürün eşleştirme kıstası, stok açılsın mı, birim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURA](../tablolar/EFATURA.md) | Gelen (alış) e-faturaların başlık aktarım tablosu — entegratörden çekilen faturanın Verim faturasına dönüştürülmeden önceki hali. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURADT](../tablolar/EFATURADT.md) | Gelen e-fatura satırları ve stok eşleştirmesi (StokVar, Kistas, StokAc). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAEKVERGI](../tablolar/EFATURAEKVERGI.md) | Gelen e-faturanın ek vergileri (ÖTV, ÖİV, damga…). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAIADE](../tablolar/EFATURAIADE.md) | İade faturasının referans aldığı orijinal fatura(lar) — GİB iade faturasında 'BillingReference' için (fatura no, tarih). V21'de 74 kayıt. | 76 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAKDVOTV](../tablolar/EFATURAKDVOTV.md) | Satır bazında KDV muafiyet sebebi ve ÖTV türü/kodu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAMAIL](../tablolar/EFATURAMAIL.md) | Carinin birden çok e-fatura posta kutusu (alias) / e-posta adresi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAOTVTIPI](../tablolar/EFATURAOTVTIPI.md) | ÖTV tipleri ve GİB kodları (firma DB kopyası; asıl liste VerimSQL.EFATURAOTVTIPI). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAVERGI](../tablolar/EFATURAVERGI.md) | Fatura satırı bazında ek vergi/muafiyet kayıtları (vergi türü, oran, tutar, muafiyet kodu, KDV'ye etkisi). Satır silinince silinir. Veri yok | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [EFatura_Ayarlari](../tablolar/EFatura_Ayarlari.md) | e-Fatura modülü ayar anahtarları (alan adı / açıklama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFTESVIKBILGILARI](../tablolar/EFTESVIKBILGILARI.md) | Yatırım teşvik belgeli e-fatura satır bilgileri (harcama tipi kodu, makine adı/ID, teçhizat sıra no). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EIRSALIYEBILGILERI](../tablolar/EIRSALIYEBILGILERI.md) | e-İrsaliye taşıma bilgileri — taşıyıcı türü (FIRMA/SAHIS), taşıyıcı ünvan/VKN, şoför ad-soyad, plaka, dorse plakası, boş/dolu kg, senaryo (T | 87 | 0 | 16 | 0 | 0 | 0 | 38 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [E_SERI](../tablolar/E_SERI.md) | e-belge seri tanımları — tür (E-Fatura, E-Arsiv, E-Irsaliye), 3 harfli seri, varsayılan. | 1 | 0 | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__EFATURAESLESTIR](../tablolar/__EFATURAESLESTIR.md) | Gelen e-faturadaki ürün adı ↔ Verim stok kartı eşleştirme hafızası (bir kez eşleştirilen ad bir sonraki aktarımda otomatik eşlenir). V21'de  | 438 | 2 | 0 | 0 | 0 | 0 | 833 | 436 | 0 | – | 2.836 |
| ✏️ | 🟧 | [__EFATURAIPTAL](../tablolar/__EFATURAIPTAL.md) | İptal edilen e-faturaların/e-arşivlerin UUID listesi (V21'de 71). | 71 | 0 | 0 | 0 | 0 | 0 | 30 | 847 | 0 | – | 16 |
| ✏️ | 🟧 | [__EFATURAKAYIT](../tablolar/__EFATURAKAYIT.md) | Hangi faturanın hangi uygulamadan e-belgeye gönderildiği/kaydedildiği ('GeraPOS'). | 0 | 3 | 0 | 94 | 0 | 1 | 0 | 0 | 0 | – | 0 |

## Trigger'lar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md) | Teknik detay kaydını SiparisDT_UUID / FaturaDT_UUID üzerinden ilgili satır ID'lerine bağlar. |
