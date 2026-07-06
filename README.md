# Reseks

Webbplats för Reservofficerare vid Eksjö garnison: nyheter och ett dokumentarkiv för föreningens medlemmar.

Byggd med [Astro](https://astro.build/) v6 och [Tailwind CSS](https://tailwindcss.com/) v4, baserad på [AstroWind](https://github.com/onwidget/astrowind).

## Utveckling

```bash
pnpm install
pnpm dev       # startar utvecklingsservern
pnpm build     # bygger produktionsversionen till dist/
pnpm check     # typkontroll, lint och formattering
```

## Innehåll

- **Nyheter** (`src/data/post/`) – blogginlägg i Markdown/MDX. Lägg en ny `.md`/`.mdx`-fil i mappen för att publicera ett inlägg. Se `.agents/skills/add-blog-post.md`.
- **Dokument** (`src/data/documents/`) – PDF-metadata; själva PDF-filerna ligger i `public/documents/`. Lägg till en ny `.md`-fil med `title`, `date`, `category` och `file` (sökväg till PDF:en) för att publicera ett nytt dokument.
- **Sidor** (`src/pages/`) – Hem, Om oss, Kontakt m.fl.

Båda innehållsmapparna är för närvarande tomma (exempelinnehållet har tagits bort) – webbplatsen bygger och visar tomma listor tills riktiga inlägg/dokument läggs till.

> Om ett borttaget eller ändrat inlägg/dokument inte verkar slå igenom i en `pnpm build`: rensa Astros cache med `rm -rf node_modules/.astro .astro` och bygg igen. Innehållslagret kan annars behålla borttagna poster i sin cache.

## Att göra innan lansering

- [ ] Ersätt platshållardomänen `reseks.se` i `src/config.yaml` med den riktiga domänen.
- [ ] Ersätt platshållar-e-posten `kontakt@reseks.se` på kontaktsidan.
- [ ] Ersätt textlogotypen i `src/components/Logo.astro` och favicon i `src/assets/favicons/` med en riktig logotyp.
- [ ] Lägg till riktiga nyhetsinlägg i `src/data/post/` och dokument i `src/data/documents/` (+ PDF-filer i `public/documents/`).
- [ ] Koppla repot till Cloudflare Pages (byggkommando `pnpm build`, katalog `dist`).
