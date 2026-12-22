# Pokemon Collection | بوكيمون — Stremio addon

Personal catalog-only Stremio addon collecting all Pokemon in one place:

- **بوكيمون — المسلسلات** (14 series): main anime (1997), Horizons, Chronicles, Origins, Generations, Twilight Wings, Evolutions, Concierge, Hisuian Snow, Paldean Winds, The Arceus Chronicles, Mega Evolution, Pokétoon, Ranger: Guardian Signs.
- **بوكيمون — الأفلام** (25 movies): the 23 numbered animated films (Black/White Victini counted as two releases = 24) + Detective Pikachu, in release order.

Catalog only — no streams. Entries use IMDb `tt` IDs (verified against Cinemeta/IMDb/Wikipedia, Dec 2026) so Cinemeta resolves metadata and existing stream addons provide playback.

## Run
```
npm start        # listens on process.env.PORT (default 7000)
```

## Install in Stremio
Addons → paste the deployed `…/manifest.json` URL → Install.

Hosted on Render free tier: first load after idle can take ~1 minute (service sleep).
