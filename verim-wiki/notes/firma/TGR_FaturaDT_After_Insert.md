---
ozet: Fatura satırı eklenince faturanın otomatik irsaliyesini oluşturur/bağlar, stok kartı toplamlarını ve İndirim-Masraf-Hizmet bakiyesini günceller.
durum: taslak
tanim_hash: e22b8fb2a9
---

## Ne yapar

`Context_Info = 0x55555` ise atlanır. Tek satır varsayar.

1. **Otomatik irsaliye:** Faturaya bağlı IRSALIYE yoksa, satır irsaliyeden gelmiyorsa ve fatura FF (fiyat farkı) / emanet / konsinye değilse:
    - İrsaliye no: `FATURA.YeniIrsaliyeNO` doluysa o, değilse `SP$FindnonNumericPartOfSeriNo` + `SP$GetLastSeriNo('IRSALIYE','IRSALIYENO', …)`.
    - Fatura başlığından kopyalanarak `IRSALIYE` eklenir: ISLEMKODU = FT→IR karşılığı, `HAREKETTURU = 0`, `DRM = 'F'` (faturalandı).
2. Satır FT_* ise `FATURADT.Irsaliye_FID`'yi bu irsaliyeye bağlar, `InsertTriggerProcCalisti = 2` yapar.
3. **STOKKART:** `GIREN`, `CIKAN`, `GirenMiktarToplam`, `CikanMiktarToplam`, `AlisMiktari` (satış iadesi hariç), `DovizToplamMaliyet` (alış/müstahsil), `AlinanKonsinye`/`VerilenKonsinye` (konsinye/emanet), `Kalite` (KaliteBilgisi=1 ise).
4. **INDMASHIZ:** Satır bir indirim/masraf/hizmet kartına bağlıysa alışta BORC'a, satışta ALACAK'a `STOKDOVIZEDERI` eklenir.

## İşlem kodu eşlemesi (FT → IR)

| Fatura | Otomatik irsaliye |
|---|---|
| FT_Alis | IR_Alis |
| FT_Satis, FT_SatisIK, FT_Ihracat | IR_Satis |
| FT_AlisIade | IR_AlisIade |
| FT_SatisIade | IR_SatisIade |
| FT_Mustahsil | IR_Mustahsil |
| FT_AlisIK | **eşleşmiyor** (koşulda değişken hatası: `@yeniIrsaliye_IslemKodu = 'IR_AlisIK'`) — irsaliye ISLEMKODU NULL kalır |

## Dikkat

- Çok satırlı INSERT'te yalnızca bir satır stoğa işlenir.
- `SP$FaturaAfterInsertTriggerYerine` aynı mantığın SP versiyonudur (trigger'ı atlayıp sonradan toplu çalıştırmak için).
