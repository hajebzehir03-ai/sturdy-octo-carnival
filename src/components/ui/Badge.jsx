import React from 'react'

// Mappa tipo → colore + emoji
const STYLES = {
  urgent:      { dot: '🔴', cls: 'bg-red-950/40 text-red-300 border-red-900/60' },
  reply:       { dot: '🟡', cls: 'bg-yellow-950/40 text-yellow-200 border-yellow-900/60' },
  appointment: { dot: '🔵', cls: 'bg-indigo-950/40 text-indigo-200 border-indigo-900/60' },
  info:        { dot: '⚪', cls: 'bg-panel text-muted border-border' }
}

export default function Badge({ kind = 'info', children }) {
  const s = STYLES[kind] || STYLES.info
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] ${s.cls}`}>
      <span>{s.dot}</span>
      <span className="leading-none">{children}</span>
    </span>
  )
}
