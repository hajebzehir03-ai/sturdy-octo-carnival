import React from 'react'

// Badge di conflitto orario
export default function ConflictBadge({ show }) {
  if (!show) return null
  return (
    <div className="rounded-md border border-yellow-900/60 bg-yellow-950/40 text-yellow-200 px-3 py-2 text-xs">
      ⚠ Conflitto: nel range scelto esiste già un evento.
    </div>
  )
}
