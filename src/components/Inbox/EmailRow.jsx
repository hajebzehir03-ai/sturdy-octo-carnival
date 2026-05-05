import React from 'react'
import Badge from '../ui/Badge.jsx'
import Skeleton from '../ui/Skeleton.jsx'

// Formattazione relativa tipo "2h fa"
function relTime(iso) {
  const ms = Date.now() - new Date(iso).getTime()
  const h = Math.floor(ms / 3600000)
  if (h < 1) return 'adesso'
  if (h < 24) return `${h}h fa`
  return `${Math.floor(h / 24)}g fa`
}

// Determina i badge dall'analisi AI
function badgesFromAnalysis(a) {
  if (!a) return []
  const out = []
  if (a.urgency === 'urgente') out.push({ kind: 'urgent', label: 'Urgente' })
  if (a.hasAppointmentRequest) out.push({ kind: 'appointment', label: 'Appuntamento' })
  if (a.requiresReply && a.urgency !== 'urgente') out.push({ kind: 'reply', label: 'Risposta' })
  if (out.length === 0) out.push({ kind: 'info', label: 'Info' })
  return out
}

export default function EmailRow({ email, analysis, loading, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={
        'w-full text-left px-5 py-3 border-b border-border transition flex flex-col gap-1.5 ' +
        (active ? 'bg-panel' : 'hover:bg-panel/50')
      }
    >
      <div className="flex items-center gap-2">
        <div className="font-medium text-sm truncate flex-1">{email.from.name}</div>
        <div className="text-[11px] text-muted shrink-0">{relTime(email.date)}</div>
      </div>
      <div className="text-sm truncate">{email.subject}</div>
      <div className="text-xs text-muted truncate">{email.preview}</div>
      <div className="flex items-center gap-1.5 mt-1">
        {loading
          ? <Skeleton className="h-4 w-20" />
          : badgesFromAnalysis(analysis).map((b, i) => (
              <Badge key={i} kind={b.kind}>{b.label}</Badge>
            ))}
      </div>
    </button>
  )
}
