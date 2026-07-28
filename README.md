# FicepAI 2.0

Assistente AI interno di **Ficep S.p.A.** — documentazione tecnica, storico assistenza e dati commerciali, in un'unica interfaccia conversazionale.

Costruito con Next.js App Router e AI SDK.

## Stato

Riscrittura in corso della v1. Il piano completo e la sequenza degli stage sono descritti nella pull request di riferimento.

| Stage | Contenuto | Stato |
|---|---|---|
| 1 | Rebranding e persona | ✅ |
| 2 | Sentry | ⏳ |
| 3 | Drizzle su Supabase (schema `app`) | ⏳ |
| 4 | Supabase Auth (sostituisce NextAuth) | ⏳ |
| 5 | Migrazione utenti e storico chat | ⏳ |
| 6 | Multilingua IT/EN | ⏳ |
| 7 | RAG sulla knowledge base | ⏳ |
| 8 | Tool Salesforce | ⏳ |
| 9 | Test | ⏳ |
| 10 | Cutover produzione | ⏳ |

## Architettura

- **Next.js 16** (App Router, React Compiler, `cacheComponents`)
- **AI SDK 6** via [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) — modelli configurati in `lib/ai/models.ts`
- **Postgres** (Supabase, progetto `FicepAI`) con Drizzle ORM
- **Salesforce** per dati macchine, assistenza e documenti commerciali
- **Sentry** per error tracking

## Sviluppo locale

Servono le variabili d'ambiente elencate in [`.env.example`](.env.example), in un file `.env.local`.

> Non committare mai `.env.local`.

```bash
pnpm install
pnpm db:migrate   # applica le migrazioni allo schema `app`
pnpm dev
```

L'app gira su [localhost:3000](http://localhost:3000).

### Comandi utili

```bash
pnpm check     # lint + format (Biome/ultracite)
pnpm fix       # correzione automatica
pnpm build     # build di produzione
pnpm test      # end-to-end (Playwright)
```

> `db:push` è volutamente disabilitato: il database è condiviso con i dati della v1 e `push` li distruggerebbe. Usare sempre `db:generate` + `db:migrate`.

## Licenza

Uso interno Ficep S.p.A.
