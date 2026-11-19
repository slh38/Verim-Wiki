# __StokAktarimKontrol

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun hangi kanallarda aktif olduğuna bakıp __AKTARIM'a gerekli insert/update işlerini açar (elle senkron tetikleme).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md) — kolonlar: `Aktarim, Durum, Kart_Id, Oncelik, Tur`

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, WebStokKart_ID, WebteYayinla`
- [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__EPTT_STOK](../tablolar/__EPTT_STOK.md) — kolonlar: `StokKart_FID, UrunDurumu`
- [__HB_STOK](../tablolar/__HB_STOK.md) — kolonlar: `StokKart_ID, hbAktif`
- [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__N11_STOK](../tablolar/__N11_STOK.md) — kolonlar: `N11_Aktif, N11_Aktif_2, N11_ID, N11_UstUrunID, StokKart_ID`
- [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__TY_STOK](../tablolar/__TY_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__WOO_STOK](../tablolar/__WOO_STOK.md) — kolonlar: `StokKart_FID, WooAktif`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b837fe1f6c)"

    ````sql
    CREATE PROCEDURE [dbo].[__StokAktarimKontrol]
    	-- Add the parameters for the stored procedure here
    	@StokKart_ID int
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
        -- Insert statements for procedure here
    	declare @WebStokKart_ID int, @WebteYayinla bit, @WebIdYeni int, @N11Aktif bit, @N11Aktif_2 bit
    declare @hbAktif bit, @epttAktif bit, @tyAktif bit, @csAktif bit, @mnAktif bit, @wooAktif bit, @smAktif bit, @pzrmAktif bit, @idefixAktif bit, @amazonAktif bit
    select @StokKart_ID = StokKart_ID, @WebStokKart_ID = WebStokKart_ID, @WebteYayinla = WebteYayinla, @WebIdYeni = WebStokKart_ID from STOKKART with(nolock) where STOKKART.StokKart_ID = @StokKart_ID
    select @N11Aktif=N11_Aktif, @N11Aktif_2=N11_Aktif_2  from __N11_STOK with(nolock) where StokKart_ID=@StokKart_ID
    select @hbAktif = hbAktif from __HB_STOK with(nolock) where StokKart_ID = @StokKart_ID
    select @epttAktif = UrunDurumu from __EPTT_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @tyAktif = Aktif from __TY_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @mnAktif = Aktif from __MODANISA_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @smAktif = Aktif from __SEFAMERVE_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @wooAktif = WooAktif from __WOO_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @csAktif = Aktif from __CICEKSEPETISTOK with(nolock) where StokKart_FID = @StokKart_ID
    select @pzrmAktif = Aktif from __PAZARAMA_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @idefixAktif = Aktif from __IDEFIX_STOK with(nolock) where StokKart_FID = @StokKart_ID
    select @amazonAktif = Aktif from __AMAZONSTOK with(nolock) where StokKart_FID = @StokKart_ID
    
    if ((@WebteYayinla = 1))
    	begin
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'ticimax'))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'ticimax' and Aktarim=1)))
    			begin
    				insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 9, 'update', 'ticimax')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'ticimax' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'ticimax')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'ticimax'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'ticimax')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 9, 'insert', 'ticimax')
    		end
    	end
      if(@N11Aktif=1 or @N11Aktif_2 = 1)
    	begin
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'n11'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'n11' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'n11')
    
    			if exists(select * from __N11_STOK where StokKart_ID=@StokKart_ID and N11_UstUrunID is not null)
    			BEGIN
    				update __AKTARIM set Aktarim = 1 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'n11'
    
    				update __AKTARIM set Aktarim = 0 where Kart_Id=(select StokKart_ID from __N11_STOK where N11_ID= (select N11_UstUrunID from __N11_STOK where StokKart_ID=@StokKart_ID) and N11_UstUrunID is null) and Tur='n11' and Durum='update'
    				IF @@ROWCOUNT = 0
    				insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur, Aktarim)values((select StokKart_ID from __N11_STOK where N11_ID=(select N11_UstUrunID from __N11_STOK where StokKart_ID=@StokKart_ID) and N11_UstUrunID is null), 0, 'update', 'n11', 0)
    
    			END
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'n11' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'n11')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'n11'
    
    			if exists(select * from __N11_STOK where StokKart_ID=@StokKart_ID and N11_UstUrunID is not null)
    			BEGIN
    				update __AKTARIM set Aktarim = 1 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'n11'
    
    				update __AKTARIM set Aktarim = 0 where Kart_Id=(select StokKart_ID from __N11_STOK where N11_ID= (select N11_UstUrunID from __N11_STOK where StokKart_ID=@StokKart_ID) and N11_UstUrunID is null) and Tur='n11' and Durum='update'
    				IF @@ROWCOUNT = 0
    				insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur, Aktarim)values((select StokKart_ID from __N11_STOK where N11_ID=(select N11_UstUrunID from __N11_STOK where StokKart_ID=@StokKart_ID) and N11_UstUrunID is null), 0, 'update', 'n11', 0)
    
    			END
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'n11')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'n11')
    		end
    	end
    	if(@hbAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'HB'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'HB' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'HB')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'HB' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'HB')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'HB'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'HB')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'HB')
    		end
    		--
    	end
    
    	if(@epttAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'EPTT'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'EPTT' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'EPTT')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'EPTT' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'EPTT')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'EPTT'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'EPTT')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'EPTT')
    		end
    		--
    	end
    
    	if(@tyAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'TRENDYOL'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'TRENDYOL' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'TRENDYOL')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'TRENDYOL' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'TRENDYOL')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'TRENDYOL'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'TRENDYOL')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'TRENDYOL')
    		end
    		--
    	end
    
    	if(@csAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'CICEKSEPETI'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'CICEKSEPETI' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'CICEKSEPETI')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'CICEKSEPETI' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'CICEKSEPETI')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'CICEKSEPETI'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'CICEKSEPETI')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'CICEKSEPETI')
    		end
    		--
    	end
    
    	if(@mnAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'MODANISA'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'MODANISA' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'MODANISA')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'MODANISA' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'MODANISA')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'MODANISA'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'MODANISA')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'MODANISA')
    		end
    		--
    	end
    
    	if(@wooAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'woo'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'woo' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 9, 'update', 'woo')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'woo' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'woo')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'update' and Tur = 'woo'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 9 and Durum = 'insert' and Tur = 'woo')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 9, 'insert', 'woo')
    		end
    		--
    	end
    
    	if(@smAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'SFMRV'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'SFMRV' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'SFMRV')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'SFMRV' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'SFMRV')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'SFMRV'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'SFMRV')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'SFMRV')
    		end
    		--
    	end
    
    	if(@pzrmAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'PAZARAMA'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'PAZARAMA' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'PAZARAMA')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'PAZARAMA' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'PAZARAMA')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'PAZARAMA'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'PAZARAMA')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'PAZARAMA')
    		end
    		--
    	end
    
    	if(@idefixAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'IDEFIX'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'IDEFIX' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'IDEFIX')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'IDEFIX' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'IDEFIX')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'IDEFIX'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'IDEFIX')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'IDEFIX')
    		end
    		--
    	end
    
    	if(@amazonAktif = 1)
    	begin
    		--
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'AMAZON'))
    				and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'AMAZON' and Aktarim=1)))
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'update', 'AMAZON')
    		end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'AMAZON' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'AMAZON')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'AMAZON'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'AMAZON')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 0, 'insert', 'AMAZON')
    		end
    		--
    	end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StokAktarimKontrol.md`</small>
