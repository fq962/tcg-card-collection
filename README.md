# TCG Card Collection

App para explorar cartas de Pokémon TCG, agregarlas a una wishlist y organizarlas en folders.

## Scripts

```bash
npm run dev     # servidor de desarrollo
npm run build   # build de producción
npm run lint    # ESLint
npm run sync:m5 # Regenera los datos del set M5 (Abyss Eye) desde TCGdex
npm run sync:m2a # Regenera los datos del set M2a (MEGA Dream ex)
npm run check:images # Revisa cobertura de imágenes de todos los sets
```

## Datos de cartas

Los sets se guardan como snapshot JSON en `src/features/cards/data/sets/` y se registran
en `src/features/cards/data/sets/index.ts`. Los nombres que no se traducen solos
(Entrenadores, Pokémon de entrenador) van en `<set>.names.json`. Los snapshots se
generan con `scripts/sync-tcgdex-set.mjs` a partir de la base de datos pública de
[TCGdex](https://github.com/tcgdex/cards-database) (nombres en inglés vía [PokeAPI](https://pokeapi.co)).
Las imágenes se cargan desde el CDN de Limitless TCG (respaldo: `assets.tcgdex.net`).
`npm run check:images` revisa cuántas imágenes tiene cada fuente.

## Estructura

```
src/
├── app/                      # Solo routing (App Router): pages, layouts, loading, error
│   ├── (collection)/         # Route group con layout compartido (no afecta la URL)
│   │   ├── cards/            # /cards  y  /cards/[cardId]
│   │   ├── wishlist/         # /wishlist
│   │   └── folders/          # /folders  y  /folders/[folderId]
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── features/                 # Lógica de dominio, un módulo por feature
│   ├── cards/                # components/ hooks/ services/ (+ types.ts, actions.ts)
│   ├── wishlist/
│   └── folders/
├── components/
│   ├── ui/                   # Componentes genéricos y reutilizables (Button, Modal…)
│   └── layout/               # Header, Sidebar, Footer
├── hooks/                    # Hooks compartidos entre features
├── lib/
│   └── api/                  # Clientes HTTP (p. ej. Pokémon TCG API)
├── types/                    # Tipos globales compartidos
└── config/                   # Constantes y configuración (env, rutas)
```

### Convenciones

- `app/` solo compone: las pages importan desde `features/*`; la lógica no vive en las rutas.
- Cada feature es autocontenida. Si algo lo usan 2+ features, se mueve a `components/`, `hooks/` o `lib/`.
- Imports absolutos con `@/` → `src/` (p. ej. `import { CardGrid } from "@/features/cards/components/card-grid"`).
- Archivos en `kebab-case`, componentes exportados en `PascalCase`.
