import React, { useEffect, useState } from 'react'
import Button from '../ui/Button.jsx'
import { sendEmail } from '../../lib/gmail.js'
import { load, save, KEYS } from '../../lib/storage.js'
import { useToast } from '../../hooks/useToast.js'

// Editor della risposta. Salva bozza in localStorage.
export default function ReplyEditor({ email, draft, onChange, onSent }) {
  const [sending, setSending] = useState(false)
  const toast = useToast()

  // Carica bozza salvata (se presente) all'apertura
  useEffect(() => {
    if (!email) return
    const saved = load(KEYS.drafts, {})[email.id]
    if (saved && !draft) onChange(saved)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email?.id])

  // Salva bozza ad ogni modifica
  useEffect(() => {
    if (!email) return
    const all = load(KEYS.drafts, {})
    if (draft) all[email.id] = draft; else delete all[email.id]
    save(KEYS.drafts, all)
  }, [draft, email])

  const handleSend = async () => {
    if (!email || !draft.trim()) return
    setSending(true)
    try {
      await sendEmail({
        to: email.from.email,
        subject: 'Re: ' + email.subject,
        body: draft,
        threadId: email.id
      })
      toast.push('Email inviata ✓')
      const all = load(KEYS.drafts, {})
      delete all[email.id]
      save(KEYS.drafts, all)
      onSent && onSent()
    } catch (e) {
      toast.push('Errore invio email', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <textarea
        value={draft}
        onChange={e => onChange(e.target.value)}
        rows={8}
        placeholder="Scrivi la tua risposta…"
        className="w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent resize-y"
      />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={() => onChange('')}>Pulisci</Button>
        <Button onClick={handleSend} disabled={sending || !draft.trim()}>
          {sending ? 'Invio…' : 'Modifica & Invia'}
        </Button>
      </div>
    </div>
  )
}
