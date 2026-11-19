# __CARIKART

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Cari seçim listesi — kod, ad, bakiye, risk limiti ve View_CariRiskToplamlari'ndan risk toplamı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CariKart_ID` 🔑 identity | int |  |  |
| 2 | `HESAPKODU` | varchar(20) | ✓ |  |
| 3 | `HESAPADI` | varchar(75) | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `BAKIYEBORC` | decimal(19,6) | ✓ |  |
| 6 | `BAKIYEALACAK` | decimal(19,6) | ✓ |  |
| 7 | `FTRUNVANI` | varchar(75) | ✓ |  |
| 8 | `RISKLIMITI` | decimal(18,6) | ✓ |  |
| 9 | `RISKTOPLAMI` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `BAKIYEALACAK, BAKIYEBORC, CariKart_ID, DurumKodu, FTRUNVANI, HESAPADI, HESAPKODU, MobilCari, Plasiyer_FID, RISKLIMITI`
- [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md) — kolonlar: `CariKart_ID, RiskToplami`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:40 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 80787551c2)"

    ````sql
    
    CREATE VIEW [dbo].[__CARIKART]
    AS
    SELECT        CariKart_ID, HESAPKODU, HESAPADI, Plasiyer_FID, BAKIYEBORC, BAKIYEALACAK, FTRUNVANI, RISKLIMITI, (SELECT RiskToplami From View_CariRiskToplamlari R Where R.CariKart_ID = dbo.CARIKART.CariKart_ID) As RISKTOPLAMI
    FROM            dbo.CARIKART
    WHERE        (DurumKodu = 'Aktif') and (MobilCari=1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CARIKART.md`</small>
