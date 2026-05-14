# lifelog-web

Frontend SPA de **Lifelog** — Vue 3 + Vuetify 3 + Vite + Pinia + Vue Router + TanStack Query + Supabase Auth.

> Documentación de producto y diseño en el repo de planificación: ver `docs/04-design.md`, `docs/05-architecture.md`.

## Requisitos

- Node.js 20+
- pnpm 9+

## Setup local

```bash
# 1. Instalar dependencias
pnpm install

# 2. Copiar variables de entorno
cp .env.example .env.local
# (rellenar VITE_API_URL, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)

# 3. Arrancar en modo desarrollo
pnpm dev
```

La app queda disponible en `http://localhost:5173`.

## Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `pnpm dev` | Vite con HMR. |
| `pnpm build` | Build de producción a `dist/`. |
| `pnpm preview` | Sirve el build localmente. |
| `pnpm lint` / `lint:fix` | ESLint. |
| `pnpm format` | Prettier. |
| `pnpm typecheck` | `vue-tsc --noEmit`. |
| `pnpm test` | Vitest. |
| `pnpm generate:api-types` | Regenera `src/types/api.d.ts` desde el OpenAPI del backend. |

## Estructura

```
src/
├── main.ts                 # bootstrap (Pinia, Router, Vuetify, Query)
├── App.vue                 # shell con transición page-flip
├── env.d.ts
├── router/                 # Vue Router con guard de auth
├── views/                  # una vista por ruta
├── components/             # ui, nav, habits, objectives, diary
├── stores/                 # Pinia (auth, ui, profile)
├── api/                    # cliente axios + hooks vue-query
├── composables/
├── plugins/                # vuetify, query, supabase
├── lib/                    # utilidades (fechas, validaciones)
├── styles/                 # tokens, fonts, reset, glass
└── types/
```

## Sistema de diseño

- Tipografía: **Mrs Saint Delafield** (Google Fonts) en toda la UI.
- Paleta: tema **Papel** (claro, default) y **Cuero** (oscuro). Tokens en `src/styles/tokens.css`.
- Chrome flotante: clase `.glass` (`backdrop-filter: blur`).

## Autenticación

`@supabase/supabase-js` gestiona registro, login, refresh y logout en el cliente. El `access_token` se inyecta automáticamente en cada petición a la API NestJS vía el interceptor de axios (`src/api/client.ts`).

## Despliegue (Vercel)

1. Crear proyecto en Vercel apuntando a este repo.
2. Framework: Vite (autodetectado).
3. Configurar variables de entorno (`VITE_*`).
4. Deploy automático en cada push a `main`.

## Licencia

UNLICENSED.
