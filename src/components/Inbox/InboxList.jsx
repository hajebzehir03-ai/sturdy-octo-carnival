import React, { useEffect, useState } from 'react'
import EmailRow from './EmailRow.jsx'
import { analyzeEmail } from '../../lib/analyze.js'

// Lista email + analisi automatica in background con debounce
export default function InboxList({ emails, query, selectedId, onSelect }) {
  const [analyses, setAnalyses] = useState({})
  const [loadingIds, setLoadingIds] = useState(new Set())

  useEffect(() => {
    const ctrl = new AbortController()
    let cancelled = false

    const run = async () => {
      for (const email of emails) {
        if (cancelled) break
        if (analyses[email.id]) continue
        setLoadingIds(s => new Set(s).add(email.id))
        try {
          const a = await analyzeEmail(email, { signal: ctrl.signal })
          if (cancelled) break
          setAnalyses(curr => ({ ...curr, [email.id]: a }))
        } catch (_) {
          // ignora errori singoli (autenticazione, abort, ecc.)
        } finally {
          setLoadingIds(s => {
            const n = new Set(s); n.delete(email.id); return n
          })
        }
        // piccolo delay per non saturare l'API
        await new Promise(r => setTimeout(r, 120))
      }
    }
    run()
    return () => { cancelled = true; ctrl.abort() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emails])

  const filtered = emails.filter(e => {
    if (!query) return true
    const q = query.toLowerCase()
    return (
      e.subject.toLowerCase().includes(q) ||
      e.from.name.toLowerCase().includes(q) ||
      e.preview.toLowerCase().includes(q)
    )
  })

  return (
    <div className="flex-1 overflow-y-auto">
      {filtered.map(e => (
        <EmailRow
          key={e.id}
          email={e}
          analysis={analyses[e.id]}
          loading={loadingIds.has(e.id) && !analyses[e.id]}
          active={selectedId === e.id}
          onClick={() => onSelect(e.id)}
        />
      ))}
      {filtered.length === 0 && (
        <div className="text-center text-muted text-sm py-12">Nessuna email trovata</div>
      )}
    </div>
  )
}
