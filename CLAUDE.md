# Astro — project instructions for AI agents

Astrology app: offline ephemeris, interactive SVG chart wheels, Placidus
houses, transits/synastry/composites, multi-style psychological
interpretations. Local-first PWA (no server code, no accounts).

**Start Claude Code sessions in THIS directory** (`~/Projects/private/astro`),
not in the Finance repo — this project has its own conventions, tracker and
preview servers.

## Build & test

```bash
npm install
npm test             # vitest: 138 golden/unit tests (must stay green)
npm run typecheck    # tsc --noEmit (must stay clean)
npm run dev          # vite dev server on :8322 (see .claude/launch.json)
npm run build        # static dist/ incl. ephemeris packs + gazetteer

# Python tooling (dev-only; pyswisseph is AGPL and never ships):
python3 -m venv .venv && .venv/bin/pip install pyswisseph numpy
.venv/bin/python tools/golden_refs.py    # regenerate golden references
.venv/bin/python tools/make_packs.py     # asteroid packs from JPL Horizons
.venv/bin/python tools/make_gazetteer.py # place index from GeoNames
```

## Architecture (one paragraph)

`src/ephemeris/` supplies positions behind the `EphemerisProvider`
interface (astronomy-engine for Sun–Pluto; committed Chebyshev packs in
`data/packs/` for Chiron/Ceres/Pallas/Juno/Vesta/Eris; analytic
Node/Lilith). `src/chart/` computes charts: time/civil (IANA zones via
Intl), Placidus houses (Porphyry fallback above polar circles), aspects
with standard orbs, and `relate.ts` for cross-chart work (transits,
synastry, midpoint composites, Ebertin midpoints). `src/interpret/` is
the reading engine: theme-vector composer, authored library + template
fallback (four styles: jungian/mundane/energy/minimal), per-context
voices (natal/transit/synastry/composite — never shared verbatim,
enforced by test), themed dossiers. `src/render/` + `src/ui/` are the
SVG wheel (own tunable glyph kit in `glyphset.ts`) and Svelte 5
components. `docs/DESIGN.md` is the design of record;
`docs/research/` holds sourced conventions.

## Conventions

- One deployment: fairflow.co.uk/astro (auto-deployed on merge to
  `main`, standalone orrery at `retrograde/`), plus the local test server
  on :8322, restarted on `main` after each merge. The claude.ai artifact
  and the GitHub Pages copy were retired on 2026-10-17 (DEVELOPMENT.md,
  "Where the app is deployed"); do not republish them. A staging copy
  (staging.fairflow.co.uk/astro, own database; DEVELOPMENT.md, "Staging")
  deploys from a push to the `staging` branch, never from `main`.
- Positions are validated against golden references (Swiss Ephemeris,
  held-out JPL Horizons samples) — never weaken tolerances to pass.
- Birth data is the source of truth; computed positions are recomputed,
  not trusted from storage.
- Interpretation texts carry `source: authored | template`; the UI
  badges them. Keep the four styles genuinely distinct in register.
- Licensing: bundle only MIT/public-domain-data. Swiss Ephemeris
  (AGPL/commercial) and its `.se1` files are dev-side only
  (`*.se1` is gitignored).
- Issue tracking: GitHub issues on fairflow/astro (bd on this machine
  currently binds to the Finance workspace DB; revisit per-repo beads).
- Do not commit or push without being asked; report status instead
  (refines push-1).

## Serving / testing locally

`.claude/launch.json` defines preview servers. The built `dist/` is a
plain static bundle — any static host or `python3 -m http.server` works.


## Beads

A `.beads/` folder exists here, but issue tracking is GitHub issues (above).
Which of the two astro uses is open (conflict C2 in the rulebook migration,
fairflow/gtd `rules/`). bd's general rules live in gtd `rules/tools/beads.md`.

<!-- The bd init "BEADS INTEGRATION" block was replaced by this section
     (rulebook migration, 2026-12-12). Re-running `bd init` or `bd setup`
     would write it back; don't, without Matthew's say. -->
