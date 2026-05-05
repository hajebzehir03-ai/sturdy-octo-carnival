# Claude Email & Calendar Dashboard

Dashboard React + Tailwind (dark, stile Linear/Notion) che integra l'API
Anthropic (`claude-sonnet-4-20250514`) con due MCP server — Gmail e Google
Calendar — per offrire:

- **Inbox intelligente** con analisi automatica (urgenza, sentiment,
  richieste di appuntamento) e badge colorati.
- **Assistente risposta** che genera bozze contestuali, propone 3 slot di
  disponibilità dal calendar, oppure produce un rifiuto educato con
  alternative.
- **Gestione agenda** con vista settimanale, form nuovo appuntamento
  assistito e rilevamento conflitti.
- **Chat assistant laterale** che esegue azioni reali via MCP Gmail/Calendar
  e mostra step-by-step i tool calls.
- **Template email** intelligenti (conferma, proposta disponibilità,
  posticipo, follow-up) adattati al contesto dell'email selezionata.

## Avvio

```bash
npm install
npm run dev
```

L'app gira a `http://localhost:5173`. Senza API key viene avviata in
**modalità demo** con dataset mock di email ed eventi calendar.

## Configurazione API

Crea un file `.env.local`:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

Le chiamate sono inoltrate a `https://api.anthropic.com/v1/messages` con i
seguenti MCP server attivi:

```js
mcp_servers: [
  { type: 'url', url: 'https://gmailmcp.googleapis.com/mcp/v1', name: 'gmail' },
  { type: 'url', url: 'https://calendarmcp.googleapis.com/mcp/v1', name: 'calendar' }
]
```

> ⚠️ Per produzione, instrada le chiamate tramite un proxy backend per non
> esporre la API key nel browser.

## Struttura

```
src/
  lib/        client API, wrapper Gmail/Calendar, template, analisi, storage
  hooks/      useLocalStorage, useToast, useDebounce
  components/ Sidebar, Topbar, Inbox/*, Calendar/*, Chat/*, Templates/*, ui/*
  data/       mock email + eventi
```

Layout desktop-first (min-width 1024px).

## Deploy su Netlify

Il repo include un `netlify.toml` con build command e publish dir, quindi
Netlify autorileva la configurazione.

1. Vai su https://app.netlify.com → **Add new site** → **Import an existing
   project** → **GitHub** (autorizza se richiesto).
2. Seleziona `hajebzehir03-ai/sturdy-octo-carnival`, branch `main`.
3. Conferma i preset (Build: `npm run build`, Publish: `dist`) e clicca
   **Deploy**.
4. (Opzionale) In **Site settings → Environment variables** aggiungi
   `VITE_ANTHROPIC_API_KEY` per attivare le chiamate reali. **Attenzione**:
   essendo un prefisso `VITE_*`, la chiave finirà nel bundle client; per una
   demo pubblica conviene lasciarla vuota e mantenere la modalità demo.

Ogni push su `main` triggererà un nuovo deploy automatico.
