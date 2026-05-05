import React from 'react'

// Barra superiore con ricerca e stato connessione
export default function Topbar({ query, onQuery }) {
  const hasKey = !!import.meta.env.VITE_ANTHROPIC_API_KEY
  return (
    <div className="h-14 border-b border-border bg-bg/70 backdrop-blur flex items-center px-5 gap-4">
      <input
        value={query}
        onChange={e => onQuery(e.target.value)}
        placeholder="Cerca nelle email…"
        className="flex-1 max-w-xl bg-panel border border-border rounded-md px-3 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-accent"
      />
      <div className="ml-auto flex items-center gap-2 text-[11px] text-muted">
        <span className={'h-1.5 w-1.5 rounded-full ' + (hasKey ? 'bg-emerald-400' : 'bg-yellow-400')} />
        {hasKey ? 'API connessa' : 'Modalità demo'}
      </div>
    </div>
  )
}
