import React from 'react'

// Voci di navigazione laterali
const ITEMS = [
  { id: 'inbox', label: 'Inbox', icon: '📥' },
  { id: 'calendar', label: 'Calendario', icon: '📅' },
  { id: 'templates', label: 'Template', icon: '✨' },
  { id: 'settings', label: 'Impostazioni', icon: '⚙️' }
]

export default function Sidebar({ active, onChange }) {
  return (
    <aside className="w-[240px] shrink-0 border-r border-border bg-sidebar flex flex-col">
      <div className="px-5 py-5 border-b border-border">
        <div className="font-display text-base font-semibold tracking-tight">
          Claude<span className="text-accent"> Email</span>
        </div>
        <div className="text-[11px] text-muted mt-0.5">Assistant</div>
      </div>
      <nav className="flex-1 px-2 py-3 flex flex-col gap-0.5">
        {ITEMS.map(it => (
          <button
            key={it.id}
            onClick={() => onChange(it.id)}
            className={
              'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition ' +
              (active === it.id
                ? 'bg-panel text-textPrimary'
                : 'text-muted hover:text-textPrimary hover:bg-panel/60')
            }
          >
            <span className="text-base">{it.icon}</span>
            <span>{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="px-4 py-3 border-t border-border text-[11px] text-muted">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          MCP Gmail + Calendar
        </div>
      </div>
    </aside>
  )
}
