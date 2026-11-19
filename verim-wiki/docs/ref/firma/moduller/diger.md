# Modül: Diğer / Sınıflandırılmamış

## View'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_AltStokToplamlari](../viewler/View_AltStokToplamlari.md) | Alt stok (beden/renk) kombinasyonlarının toplamları (ALTSTOK + boyut adları). |
| ✏️ | 🟧 | [__users](../viewler/__users.md) | 🟧 Web carisi işaretli carileri (WebCarisi = 1) bir e-ticaret/B2B portalının kullanıcı tablosu biçiminde sunar: e-posta, ad, telefon, adres,  |
| ✏️ | 🟧 | [__View_URETIMSURECIDT](../viewler/__View_URETIMSURECIDT.md) | 🟧 Üretim süreci aşamaları + aşama adları listesi. |

## Stored Procedure'ler (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md) | 🟧 Alış irsaliyesinde takım ürün satırları için bileşenlerin üretim çıkışı/girişi stok fişlerini (ST_UretimCikis/Giris) oluşturur (takım → pa |
| ✏️ | 🟧 | [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md) | 🟧 SP$GetLastSeriNo'nun yerel sürümü: tablo/alan/ön ek/işlem kodu için son seri numarasını bulur (FATURA, IRSALIYE, SIPARIS, CARIKART); __Fat |

## Fonksiyonlar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md) | Bir stokun alternatiflerini ALTERNATIFSTOK'tan, SECENEK.MaksAlternatifStokSeviyesi derinliğine kadar zincirleme döner. |
| ✏️ | 🟦 | [FN$TarihliStokGenelMevcudu](../fonksiyonlar/FN$TarihliStokGenelMevcudu.md) | Bir stokun tarihe kadar giren/çıkan toplamı: FATURADT ve STOKFISIDT toplamlarını iki satır olarak döner. Hatalı: UNION ALL yerine UNION kull |
