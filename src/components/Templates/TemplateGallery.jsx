import React, { useState } from 'react'
import { TEMPLATES } from '../../lib/templates.js'
import { callClaude, extractText } from '../../lib/anthropic.js'
import Button from '../ui/Button.jsx'
import { useToast } from '../../hooks/useToast.js'

// Galleria di template; al click invoca Claude per generare il corpo e lo applica.
export default function TemplateGallery({ email, slots = [], onApply }) {
  const [busy, setBusy] = useState(null)
  const toast = useToast()

  const handleClick = async (tpl) => {
    setBusy(tpl.id)
    try {
      const prompt = tpl.build(email, { slots, event: null })
      const res = await callClaude({
        messages: [{ role: 'user', content: prompt }],
        maxTokens: 600
      })
      const text = extractText(res)
      onApply(text)
      toast.push(`Template "${tpl.label}" applicato`)
    } catch {
      toast.push('Errore generazione template', 'error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <h3 className="font-display text-sm font-semibold mb-2">Template intelligenti</h3>
      <div className="grid grid-cols-2 gap-2">
        {TEMPLATES.map(t => (
          <button
            key={t.id}
            onClick={() => handleClick(t)}
            disabled={busy === t.id || !email}
            className="flex items-center gap-2 rounded-md border border-border bg-panel hover:border-accent/60 px-3 py-2 text-left text-sm disabled:opacity-50 transition"
          >
            <span>{t.icon}</span>
            <span className="flex-1">{t.label}</span>
            {busy === t.id && <span className="text-xs text-muted">…</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
