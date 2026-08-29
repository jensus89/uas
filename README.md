# UAS OPS Manager

Dronebeheerplatform voor een Belgische politiedienst (DJI Matrice 4TD-vloot).

## Status van de build

Dit project wordt gefaseerd opgebouwd. Momenteel zijn **Fase 1, 2 en 3** afgerond:

- ✅ Project-skelet (Next.js 15, TypeScript, TailwindCSS, Shadcn-stijl componenten)
- ✅ Volledig Supabase-schema (10 tabellen, indexen, Row Level Security) — `supabase/migrations/0001_init.sql`
- ✅ Authenticatie (Supabase Auth) + Role Based Access Control (5 rollen)
- ✅ Dashboard met de 7 KPI-kaarten op basis van live data
- ✅ Operaties: CRUD, automatisch missienummer, Mapbox-kaartweergave
- ✅ SORA-Light wizard met risicoscore-engine (Initial GRC → Residual GRC → SAIL)
- ✅ Preflight checklist met automatische GO / CONDITIONAL GO / NO GO-bepaling
- ✅ Vluchtlog met automatische duurberekening en bijwerken van dronevlieguren
- ✅ Incidentenregistratie
- ⏳ Dronevloot, Opleidingen, PDF-rapportage, Rapportage-grafieken, export, audit-trail UI, Docker/Vercel-deployment → volgende fases (placeholders staan al klaar in de navigatie)

## Vereisten

- Node.js 20+
- Een gratis [Supabase](https://supabase.com)-project
- (vanaf Fase 2) een [Mapbox](https://mapbox.com)-token

## Installatie

1. **Dependencies installeren**

   ```bash
   npm install
   ```

2. **Supabase-project aanmaken**

   Maak een nieuw project aan op [supabase.com](https://supabase.com/dashboard) en noteer de Project URL en de `anon`- en `service_role`-sleutels (Project Settings → API).

3. **Database migreren**

   Open de SQL Editor in je Supabase-project en voer de inhoud uit van:

   ```
   supabase/migrations/0001_init.sql
   ```

   (Of gebruik de Supabase CLI: `supabase db push` als je lokaal met de CLI werkt.)

4. **Environment-variabelen instellen**

   ```bash
   cp .env.example .env.local
   ```

   Vul `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `SUPABASE_SERVICE_ROLE_KEY` in.

5. **(Optioneel) Demo-data seeden**

   Maakt 3 testgebruikers (admin/coordinator/pilot, wachtwoord `Wachtwoord123!`) en 2 demo-drones aan:

   ```bash
   npm run seed
   ```

6. **Development-server starten**

   ```bash
   npm run dev
   ```

   Ga naar [http://localhost:3000](http://localhost:3000) — je wordt doorgestuurd naar `/login`.

## Rollen en toegang

| Rol | Toegang |
|---|---|
| Pilot | Dashboard, Operaties, Preflight, Vluchtlog, Incidenten |
| Observer | Idem als Pilot |
| Coordinator | Alles behalve Rapportage en Beheer |
| Management | Alles behalve Beheer, wel Rapportage |
| Admin | Volledige toegang, inclusief Beheer |

RBAC wordt afgedwongen in `src/middleware.ts` (route-niveau) én via Supabase Row Level Security-policies (data-niveau) in `supabase/migrations/0001_init.sql`.

## Projectstructuur

```
/src
  /app
    /(app)          # Geauthenticeerde modules, delen sidebar + header layout
      /dashboard
      /operations   # Fase 2
      /sora         # Fase 2
      /preflight    # Fase 3
      /flights      # Fase 3
      /incidents    # Fase 3
      /fleet        # Fase 4
      /training     # Fase 4
      /reports      # Fase 5
      /admin        # Fase 5
    /login
  /components
    /ui             # Basiscomponenten (Button, Card, Input, Label)
    /layout         # Sidebar, Header
    /dashboard      # KPI-kaart
  /lib
    /supabase       # Browser-, server- en middleware-clients
    /services       # Servicelaag (dashboardService, later operationsService, ...)
    /actions        # Server actions (auth)
  /types            # Rollen + database-types
/supabase
  /migrations       # SQL-schema
  /seed             # Seed-script voor demo-data
```

## Volgende fases

Zie `UAS-OPS-MANAGER-BUILD-INSTRUCTIONS.md` (indien meegeleverd) voor de volledige fase-indeling met acceptatiecriteria:

- **Fase 2** — Operaties (CRUD + Mapbox) en SORA-Light wizard met risicoscore-engine
- **Fase 3** — Preflight checklist, Vluchtlog, Incidenten
- **Fase 4** — Dronevloot, Opleidingen, PDF-rapportage-engine (pdf-lib)
- **Fase 5** — Rapportage (Recharts), globale zoekfunctie, export (PDF/Excel/CSV), audit-trail UI, Docker/Vercel-deployment

## Tech stack

Next.js 15 · TypeScript · TailwindCSS · Shadcn/UI-stijl · Supabase (PostgreSQL, Auth, RLS) · Recharts · Mapbox · pdf-lib · Vercel
