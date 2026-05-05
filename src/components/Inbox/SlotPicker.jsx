import React from 'react'

// Renderizza 3 slot proposti
function fmt(iso) {
  const d = new Date(iso)
  return d.toLocaleString('it-IT', {
    weekday: 'short', day: '2-digit', month: 'short',
    hour: '2-digit', minute: '2-digit'
  })
}

export default function SlotPicker({ slots = [], onPick, picked }) {
  if (!slots.length) return null
  return (
    <div className="rounded-md border border-border bg-panel p-3">
      <div className="text-[11px] uppercase tracking-wide text-muted mb-2">Slot proposti</div>
      <div className="flex flex-col gap-1.5">
        {slots.map(s => {
          const isPicked = picked && picked.start === s.start
          return (
            <button
              key={s.start}
              onClick={() => onPick && onPick(s)}
              className={
                'text-left text-sm rounded-md px-3 py-2 border transition ' +
                (isPicked
                  ? 'bg-accent/20 border-accent text-textPrimary'
                  : 'bg-bg border-border hover:border-accent/60')
              }
            >
              {fmt(s.start)} → {new Date(s.end).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
            </button>
          )
        })}
      </div>
    </div>
  )
}
