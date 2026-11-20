# SQL-API

Verim ERP veritabanı bilgi tabanı (`verim-wiki/`): şema belgeleri, notlar, modül planları, SQL doğrulamaları ve karşılaştırma araçları.

Rapor ürünü (API + web + kurulum) **ayrı repoda**: `Verim-Rapor`, yerelde bu klasörün içinde `verim-rapor/` (bu repoya girmez). İleride entegrasyon gibi başka ürünler de aynı wiki'yi kullanır.

## Wiki'yi açmak

```powershell
cd C:\Users\USER\Desktop\SQL-API\verim-wiki
.\.venv\Scripts\mkdocs.exe serve
```

Tarayıcıda: http://127.0.0.1:8000

## Veritabanlarından güncellemek

```powershell
cd C:\Users\USER\Desktop\SQL-API\verim-wiki
$env:VERIM_TEST_SQL_PASSWORD = '...'   # test sunucusu parolası (dosyaya yazılmaz)
.\tools\Update-Wiki.ps1 -Serve
```

Ayrıntılar: `verim-wiki/docs/rehber/kullanim.md`. Yapay zeka ajanları için kurallar: `AGENTS.md`.

## Yapay zeka ajanları

Bütün kurallar **`AGENTS.md`** dosyasında (tek kaynak). Araca özel dosyalar yalnız oraya yönlendirir: `CLAUDE.md` (Claude Code), `GEMINI.md` (Gemini CLI), `.github/copilot-instructions.md` (GitHub Copilot), `.cursor/rules/proje.mdc` (Cursor). Codex ve diğerleri `AGENTS.md`'yi doğrudan okur. Yeni kural `AGENTS.md`'ye eklenir.
