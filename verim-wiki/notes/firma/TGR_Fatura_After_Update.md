---
ozet: Fatura güncellenince cari bakiyesini, bağlı irsaliyeyi, proje dağılımını ve aktarım bayrağını eşitler; iptalde lot/seri hareketlerini siler.
durum: taslak
tanim_hash: 885d8e22da
---

## Ne yapar

`Context_Info` = `0x55555` ise hiçbir şey yapmaz (Verim'in "trigger'ı atla" bayrağı). Aksi halde, tek satır varsayarak:

1. **Upt_Flg durumu:** Eski 1 → yeni 2 ise tekrar 1 yapar; eski ≠ 1 ve (yeni ≠ 0 veya eski = 0) ise 2 yapar. Kendi UPDATE'inde döngüye girmemek için Context_Info'yu geçici olarak `0x55555` yapar.
2. **Bağlı irsaliye eşitleme:** Faturaya bağlı **tek** IRSALIYE varsa ve bu irsaliye `IS_IRSALIYEDEN=1` satırlarına ait değilse (yani faturanın otomatik irsaliyesiyse), başlık alanlarını (cari, tarih, tutarlar, açıklamalar, depo, şube…) faturadan kopyalar.
3. **Cari bakiye:** Cari değiştiyse eski cariden düşer, yeni cariye ekler. Cari aynı ama döviz tutarları değiştiyse farkı uygular. Her durumda SONISLEMTRH yenilenir.
4. **Proje dağılımı:** TL tutarlar değiştiyse ve faturaya bağlı `BAGLIPROJEDT` (IslemKodu FT_%) varsa, oranlara göre tutarları yeniden dağıtır.
5. **İptal:** `Iptal = 1` ise irsaliyeden gelmeyen satırlara ait `LOTHAREKET` ve `SERIHRKT` kayıtlarını siler.

## Dikkat

- Cari bakiyesi yalnızca **DOVIZBORC/DOVIZALACAK değişince** güncellenir. Sadece TLBORC değişirse cari TL bakiyesi güncellenmez (koşul döviz alanlarına bakıyor).
- Çok satırlı UPDATE'te bakiye hesabı yanlış olur.
