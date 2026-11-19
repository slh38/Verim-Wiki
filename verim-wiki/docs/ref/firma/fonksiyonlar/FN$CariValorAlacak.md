# FN$CariValorAlacak

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> FN$CariValor'un alacak (tedarikçi) yönlü sürümü.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Cari_ID` | int |  |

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

- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `ALACAK, CariKart_FID, DOVIZALACAK, DOVIZBORC, TARIH, VADESI`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `BORC, CariKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 38da58f8bb)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$CariValorAlacak](@Cari_ID as Int)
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
    	@CariBorc Decimal(18,6),
    	@ADurum VarChar(1),
    	@VDurum VarChar(1),
    	@Gecikengun int,
    	@Don int,
    	@Geciken_Bakiye Decimal(18,6),
    	@Ortalama_Geciken_Toplam Decimal(18,6),
    	@V_int int,
    	@T_int int,
    	@Tarih DateTime
    
    
    DECLARE CARIKARTLAR CURSOR FOR SELECT dbo.CARIKART.CariKart_ID,BORC FROM dbo.CARIKART Where CariKart_ID=@Cari_ID
    
    --DECLARE DETAY CURSOR FOR SELECT @Borc = Borc,@VADE = VADESI ,@ISLEMTARIHI=TARIH FROM CARIEXTR  WHERE CariKart_FID = @cariKart_ID and BORC>0
    
    
    OPEN CARIKARTLAR
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariBorc
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    DECLARE DETAY CURSOR FOR SELECT Carikart_FID,DOVIZALACAK,VADESI,TARIH FROM CARIEXTR Where CariKart_FID=@CariKart_ID and ALACAK>0 order by VADESI
    
    
    OPEN DETAY
    SET @Tarih= GETDATE()
    SET @F_say= 0
    SET @Don=0
    SET @Geciken_Bakiye=0
    SET @Gecikengun=0
    SET @Ortalama_Geciken_Toplam=0
    SET @toplamAlacak=0
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@Alacak,@VADE,@ISLEMTARIHI
    WHILE @@FETCH_STATUS <>-1
    BEGIN
    	SET @ADurum=''
    	SET @VDurum=''
    
      IF @VADE='01.01.1900'
    	SET @VADE= @ISLEMTARIHI
    
     SET @toplamAlacak=@Alacak+@toplamAlacak
    
     IF COALESCE(@toplamAlacak,0) >COALESCE(@CariBorc, 0)
    	BEGIN
    	Set @ADurum='-'
    			IF @VADE <@Tarih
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
    		SET @Geciken_Bakiye =@toplamAlacak-COALESCE(@CariBorc, 0)
    			IF @Don =1
    				BEGIN
    				SET @Ortalama_Geciken_Toplam=@Geciken_Bakiye*@Gecikengun
    				END
    					ELSE
    						BEGIN
    						SET @Ortalama_Geciken_Toplam=@Ortalama_Geciken_Toplam +(@Alacak*@Gecikengun)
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
    
    
    FETCH NEXT FROM DETAY INTO @CariKart_ID,@Alacak,@VADE,@ISLEMTARIHI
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
    
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID,@CariBorc
    END
    CLOSE CARIKARTLAR
    
    --INSERT INTO @CARI_VALOR (CariKart_FID,GunSayisi)
    
    RETURN
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariValorAlacak.md`</small>
