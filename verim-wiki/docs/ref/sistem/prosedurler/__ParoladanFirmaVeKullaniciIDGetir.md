# __ParoladanFirmaVeKullaniciIDGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GeraPOS girişi: parola ile kullanıcıyı bulup ilk yetkili firmasını ve varsayılanlarını döner; @HangiBolum ile tema/perakende cari okur ya da günceller. Bkz. KULLANICI.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@PAROLA` | nvarchar(100) |  |
| 2 | `@KullaniciID` | int |  |
| 3 | `@TemaAdi` | nvarchar(50) |  |
| 4 | `@VarsayilanKullanici` | int |  |
| 5 | `@HangiBolum` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KULLANICI](../tablolar/KULLANICI.md) — kolonlar: `TEMAADI`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) — kolonlar: `PerakendeCariKart_FID`

## Okuduğu tablolar / view'lar

- [FIRMAYETKISI](../tablolar/FIRMAYETKISI.md) — kolonlar: `FirmaYetkisi_ID, Firma_FID, Kullanici_FID, Yetkisi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2017-10-11 07:58:51 |
| SQL·test | sistem | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis  (hash 27cbe6db8f)"

    ````sql
    CREATE proc [dbo].[__ParoladanFirmaVeKullaniciIDGetir](@PAROLA nvarchar(100),@KullaniciID int,@TemaAdi nvarChar(50),@VarsayilanKullanici int,@HangiBolum int)
    --hangi bolum 0 =>Acilisindaki Yuklu tabloyu Gonderir.
    --hangi bolum 1 =>Gelen KullaniciID nin Temasini Kaydeder.
    --hangi bolum 2 =>Gelen KullaniciID nin Varsayilan CariID sini Gonderir.
    --hangi bolum 3 =>Gelen KullaniciID den Kullan�c� ADISOYADI ni Al�r.
    --hangi bolum 4 =>Gelen KullaniciID nin ADISOYADIni getirir
    as
    begin
     if(@HangiBolum=0)
    begin
    declare @gonderilecekTablo table (ID int IDENTITY(1,1) PRIMARY KEY ,fr_Firma_FID int,fr_Kullanici_FID int,kv_Kasa_FID int,kv_Depolar_FID int,kv_KullaniciYazicisi nvarchar(100),kv_Plasiyer_FID int,kv_Sube_FID int,kv_PerakendeCariKart_FID int,kv_FaturaYazdirma bit,k_RAPORDEGISTIR bit,k_TEMAADI nvarchar(50))
    declare @kullaniciTablosuTemp table (ID int IDENTITY(1,1) PRIMARY KEY,k_RAPORDEGISTIR bit,k_TEMAADI nvarchar(50))
    declare @FirmaYetkisiTablosuTemp table (ID int IDENTITY(1,1) PRIMARY KEY,f_Firma_FID int,f_Kullanici_FID int)
    insert into @kullaniciTablosuTemp select k.RAPORDEGISTIR,k.TEMAADI from KULLANICI as k where k.Kullanici_ID in (select TOP 1 fr.Kullanici_FID from FIRMAYETKISI as fr where fr.Kullanici_FID in(SELECT Kullanici_ID FROM KULLANICI WHERE PAROLA =@PAROLA) and (fr.Yetkisi=1)  ORDER BY fr.FirmaYetkisi_ID desc)
    insert into @FirmaYetkisiTablosuTemp select TOP 1 fr.Firma_FID,fr.Kullanici_FID from FIRMAYETKISI as fr where fr.Kullanici_FID in(SELECT Kullanici_ID FROM KULLANICI WHERE PAROLA =@PAROLA) and (fr.Yetkisi=1) ORDER BY fr.FirmaYetkisi_ID DESC
    insert into @gonderilecekTablo (kv_Kasa_FID ,kv_Depolar_FID ,kv_KullaniciYazicisi ,kv_Plasiyer_FID ,kv_Sube_FID ,kv_PerakendeCariKart_FID ,kv_FaturaYazdirma)  select TOP 1 k.Kasa_FID,k.Depolar_FID,k.KullaniciYazicisi,k.Plasiyer_FID,k.Sube_FID,k.PerakendeCariKart_FID,k.FaturaYazdirma from KULLANICIVARSAYILAN as k where k.Kullanici_FID in (select frt.f_Kullanici_FID from  @FirmaYetkisiTablosuTemp as frt ) ORDER BY k.Kullanici_FID DESC
    update @gonderilecekTablo set k_TEMAADI=(select kt.k_TEMAADI from @kullaniciTablosuTemp as kt) , k_RAPORDEGISTIR=(select kt.k_RAPORDEGISTIR from @kullaniciTablosuTemp as kt)
    update @gonderilecekTablo set fr_Firma_FID=(select fr.f_Firma_FID from @FirmaYetkisiTablosuTemp as fr) , fr_Kullanici_FID=(select fr.f_Kullanici_FID from @FirmaYetkisiTablosuTemp as fr)
    select * from @gonderilecekTablo
    end
    if(@HangiBolum=2)
    begin
    insert into @gonderilecekTablo (kv_PerakendeCariKart_FID) select k.PerakendeCariKart_FID from KULLANICIVARSAYILAN k where k.Kullanici_FID=@KullaniciID
    select * from @gonderilecekTablo
    end
    else if(@HangiBolum=1)
    begin
    update KULLANICI set TEMAADI=@TemaAdi where Kullanici_ID=@KullaniciID
    end
    else if(@HangiBolum=3)
    begin
    update KULLANICIVARSAYILAN set PerakendeCariKart_FID=@VarsayilanKullanici where Kullanici_FID=@KullaniciID
    end
    else if(@HangiBolum=4)
    begin
    select ISNULL(k.ADISOYADI,'Isim Girilmemis') from KULLANICI k where k.Kullanici_ID=@KullaniciID
    end
    end
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__ParoladanFirmaVeKullaniciIDGetir.md`</small>
