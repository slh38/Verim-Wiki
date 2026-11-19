# FN$CariValorTarih

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> FN$CariValor'un belirli bir vade tarihine göre hesaplayan sürümü.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Cari_ID` | int |  |
| 2 | `@VadeTarih` | datetime |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CariKart_FID` | int | ✓ |  |
| 2 | `Borc` | decimal(18,6) | ✓ |  |
| 3 | `Alacak` | decimal(18,6) | ✓ |  |
| 4 | `Geciken_Bakiye` | decimal(18,6) | ✓ |  |
| 5 | `Geciken_Gun` | int | ✓ |  |
| 6 | `Ortalama_Geciken_Toplam` | decimal(18,6) | ✓ |  |
| 7 | `Say` | int | ✓ |  |
| 8 | `RaporTarihi` | datetime | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC, TARIH, VADESI`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, CariKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-08-01 18:52:22 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-08-01 18:52:18 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4f456eeed3)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$CariValorTarih](@Cari_ID as Int,@VadeTarih as datetime)
    RETURNS @CARI_VALOR TABLE
    (CariKart_FID int,
    Borc decimal(18,6),
    Alacak decimal(18,6),
    Geciken_Bakiye decimal(18,6),
    Geciken_Gun int,
    Ortalama_Geciken_Toplam Decimal(18,6),
    Say int,
    RaporTarihi DateTime)
    
    
    BEGIN
    	DECLARE
    	@cariKart_ID	int,
    	@toplamBorc Decimal(18,6),
    	@toplamAlacak Decimal(18,6),
    	@Borc Decimal(18,6),
    	@Alacak Decimal (18,6),
    	@VADE DateTime,
    	@ISLEMTARIHI DateTime,
    	@F_Say int,
    	@CariAlacak Decimal(18,6),
    	@ADurum VarChar(1),
    	@VDurum VarChar(1),
    	@Gecikengun int,
    	@Don int,
    	@Geciken_Bakiye Decimal(18,6),
    	@Ortalama_Geciken_Toplam Decimal(18,6),
    	@V_int int,
    	@T_int int,
    	@Tarih DateTime
    
    
    DECLARE CARIKARTLAR CURSOR FOR SELECT dbo.CARIKART.CariKart_ID,ALACAK FROM dbo.CARIKART Where CariKart_ID=@Cari_ID
    
    --DECLARE DETAY CURSOR FOR SELECT @Borc = Borc,@VADE = VADESI ,@ISLEMTARIHI=TARIH FROM CARIEXTR  WHERE CariKart_FID = @cariKart_ID and BORC>0
    
    
    OPEN CARIKARTLAR
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariAlacak
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    DECLARE DETAY CURSOR FOR SELECT Carikart_FID,DOVIZBORC,VADESI,TARIH FROM CARIEXTR Where CariKart_FID=@CariKart_ID and DOVIZBORC>0 order by VADESI
    
    
    OPEN DETAY
    SET @Tarih= @VadeTarih
    SET @F_say= 0
    SET @Don=0
    SET @Geciken_Bakiye=0
    SET @Gecikengun=0
    SET @Ortalama_Geciken_Toplam=0
    SET @toplamBorc=0
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@BORC,@VADE,@ISLEMTARIHI
    WHILE @@FETCH_STATUS <>-1
    BEGIN
    	SET @ADurum=''
    	SET @VDurum=''
    
      IF @VADE='01.01.1900'
    	SET @VADE= @ISLEMTARIHI
    
     SET @toplamborc=@BORC+@toplamborc
    
     IF COALESCE(@toplamBorc,0) >COALESCE(@CariAlacak, 0)
    	BEGIN
    	Set @ADurum='-'
    			IF @ISLEMTARIHI <@Tarih
    				BEGIN
    				SET @VDurum='-'
    				SET @V_int =Cast(@VADE as Integer)
    				SET @T_int =Cast(@Tarih as Integer)
    
    				SET @Gecikengun=@V_int-@T_int
    				END
    	END
    
      -- if toplamborc > <Carikart."ALACAK"> then
         --        begin
           --      adurum:='-';
          --         if vade < buguntarih then
            --  begin
              --     vdurum:='-';
                --   gecikengun:=vade-buguntarih;
            --  end;
    	IF @ADurum='-' AND @VDurum='-'
    		BEGIN
    		SET @Don = @Don+1
    		SET @Geciken_Bakiye =@toplamBorc-COALESCE(@CariAlacak, 0)
    			IF @Don =1
    				BEGIN
    				SET @Ortalama_Geciken_Toplam=@Geciken_Bakiye*@Gecikengun
    				END
    					ELSE
    						BEGIN
    						SET @Ortalama_Geciken_Toplam=@Ortalama_Geciken_Toplam +(@Borc*@Gecikengun)
    						END
    		END
    
        --if (adurum='-') and (vdurum='-') then
          -- begin
          -- don:=don+1;
          -- gecikenbakiye:=toplamborc-<Carikart."ALACAK">;
          -- if don=1 then
           -- ortgecikentop:=gecikenbakiye*gecikengun
           -- else
           -- ortgecikentop:=ortgecikentop+(<Cari_Extre."BORC">*gecikengun);
         -- end;
    
    
      --if  <Cari_Extre."VADESI"> ='01.01.1900' then
        --   vade:=<Cari_Extre."TARIH"> else vade:=<Cari_Extre."VADESI">;
        SET @F_say = @F_say + 1
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@BORC,@VADE,@ISLEMTARIHI
    END
    CLOSE DETAY
    DEALLOCATE DETAY
    
    SELECT	@toplamBorc		= SUM(DOVIZBORC),
    		@toplamAlacak	= SUM(DOVIZALACAK)
    		FROM CARIEXTR WHERE CariKart_FID = @cariKart_ID
    
    if @Geciken_Bakiye > 0
    SET @Gecikengun=@Ortalama_Geciken_Toplam/@Geciken_Bakiye
    ELSE SET @Gecikengun = 0
    
    	INSERT INTO @CARI_VALOR (CariKart_FID,Borc,Alacak,Geciken_Bakiye,Geciken_gun,Ortalama_geciken_Toplam,Say,RaporTarihi)
    	Select @CariKart_ID,@toplamBorc,@toplamAlacak,@Geciken_Bakiye,@Gecikengun,@Ortalama_Geciken_Toplam, @F_Say,@Tarih
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariAlacak
    END
    CLOSE CARIKARTLAR
    
    --INSERT INTO @CARI_VALOR (CariKart_FID,GunSayisi)
    
    RETURN
    
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash b96ea9d6c5)"

    ````sql
    
    CREATE FUNCTION [FN$CariValorTarih](@Cari_ID as Int,@VadeTarih as datetime)
    RETURNS @CARI_VALOR TABLE
    (CariKart_FID int,
    Borc decimal(18,6),
    Alacak decimal(18,6),
    Geciken_Bakiye decimal(18,6),
    Geciken_Gun int,
    Ortalama_Geciken_Toplam Decimal(18,6),
    Say int,
    RaporTarihi DateTime)
    
    
    BEGIN
    	DECLARE
    	@cariKart_ID	int,
    	@toplamBorc Decimal(18,6),
    	@toplamAlacak Decimal(18,6),
    	@Borc Decimal(18,6),
    	@Alacak Decimal (18,6),
    	@VADE DateTime,
    	@ISLEMTARIHI DateTime,
    	@F_Say int,
    	@CariAlacak Decimal(18,6),
    	@ADurum VarChar(1),
    	@VDurum VarChar(1),
    	@Gecikengun int,
    	@Don int,
    	@Geciken_Bakiye Decimal(18,6),
    	@Ortalama_Geciken_Toplam Decimal(18,6),
    	@V_int int,
    	@T_int int,
    	@Tarih DateTime
    
    
    DECLARE CARIKARTLAR CURSOR FOR SELECT dbo.CARIKART.CariKart_ID,ALACAK FROM dbo.CARIKART Where CariKart_ID=@Cari_ID
    
    --DECLARE DETAY CURSOR FOR SELECT @Borc = Borc,@VADE = VADESI ,@ISLEMTARIHI=TARIH FROM CARIEXTR  WHERE CariKart_FID = @cariKart_ID and BORC>0
    
    
    OPEN CARIKARTLAR
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariAlacak
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    DECLARE DETAY CURSOR FOR SELECT Carikart_FID,DOVIZBORC,VADESI,TARIH FROM CARIEXTR Where CariKart_FID=@CariKart_ID and DOVIZBORC>0
    
    
    OPEN DETAY
    SET @Tarih= @VadeTarih
    SET @F_say= 0
    SET @Don=0
    SET @Geciken_Bakiye=0
    SET @Gecikengun=0
    SET @Ortalama_Geciken_Toplam=0
    SET @toplamBorc=0
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@BORC,@VADE,@ISLEMTARIHI
    WHILE @@FETCH_STATUS <>-1
    BEGIN
    	SET @ADurum=''
    	SET @VDurum=''
    
      IF @VADE='01.01.1900'
    	SET @VADE= @ISLEMTARIHI
    
     SET @toplamborc=@BORC+@toplamborc
    
     IF COALESCE(@toplamBorc,0) >COALESCE(@CariAlacak, 0)
    	BEGIN
    	Set @ADurum='-'
    			IF @ISLEMTARIHI <@Tarih
    				BEGIN
    				SET @VDurum='-'
    				SET @V_int =Cast(@VADE as Integer)
    				SET @T_int =Cast(@Tarih as Integer)
    
    				SET @Gecikengun=@V_int-@T_int
    				END
    	END
    
      -- if toplamborc > <Carikart."ALACAK"> then
         --        begin
           --      adurum:='-';
          --         if vade < buguntarih then
            --  begin
              --     vdurum:='-';
                --   gecikengun:=vade-buguntarih;
            --  end;
    	IF @ADurum='-' AND @VDurum='-'
    		BEGIN
    		SET @Don = @Don+1
    		SET @Geciken_Bakiye =@toplamBorc-COALESCE(@CariAlacak, 0)
    			IF @Don =1
    				BEGIN
    				SET @Ortalama_Geciken_Toplam=@Geciken_Bakiye*@Gecikengun
    				END
    					ELSE
    						BEGIN
    						SET @Ortalama_Geciken_Toplam=@Ortalama_Geciken_Toplam +(@Borc*@Gecikengun)
    						END
    		END
    
        --if (adurum='-') and (vdurum='-') then
          -- begin
          -- don:=don+1;
          -- gecikenbakiye:=toplamborc-<Carikart."ALACAK">;
          -- if don=1 then
           -- ortgecikentop:=gecikenbakiye*gecikengun
           -- else
           -- ortgecikentop:=ortgecikentop+(<Cari_Extre."BORC">*gecikengun);
         -- end;
    
    
      --if  <Cari_Extre."VADESI"> ='01.01.1900' then
        --   vade:=<Cari_Extre."TARIH"> else vade:=<Cari_Extre."VADESI">;
        SET @F_say = @F_say + 1
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@BORC,@VADE,@ISLEMTARIHI
    END
    CLOSE DETAY
    DEALLOCATE DETAY
    
    SELECT	@toplamBorc		= SUM(DOVIZBORC),
    		@toplamAlacak	= SUM(DOVIZALACAK)
    		FROM CARIEXTR WHERE CariKart_FID = @cariKart_ID
    
    if @Geciken_Bakiye > 0
    SET @Gecikengun=@Ortalama_Geciken_Toplam/@Geciken_Bakiye
    ELSE SET @Gecikengun = 0
    
    	INSERT INTO @CARI_VALOR (CariKart_FID,Borc,Alacak,Geciken_Bakiye,Geciken_gun,Ortalama_geciken_Toplam,Say,RaporTarihi)
    	Select @CariKart_ID,@toplamBorc,@toplamAlacak,@Geciken_Bakiye,@Gecikengun,@Ortalama_Geciken_Toplam, @F_Say,@Tarih
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariAlacak
    END
    CLOSE CARIKARTLAR
    
    --INSERT INTO @CARI_VALOR (CariKart_FID,GunSayisi)
    
    RETURN
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariValorTarih.md`</small>
