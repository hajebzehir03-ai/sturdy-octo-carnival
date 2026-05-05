import React, { useEffect, useState } from 'react'
import Button from '../ui/Button.jsx'
import Skeleton from '../ui/Skeleton.jsx'
import Badge from '../ui/Badge.jsx'
import SlotPicker from './SlotPicker.jsx'
import ReplyEditor from './ReplyEditor.jsx'
import TemplateGallery from '../Templates/TemplateGallery.jsx'
import { analyzeEmail } from '../../lib/analyze.js'
import { findFreeSlots, createEvent, hasConflict } from '../../lib/calendar.js'
import { callClaude, extractText } from '../../lib/anthropic.js'
import { useToast } from '../../hooks/useToast.js'

// Mostra dettaglio + bozza AI + azioni
export default function EmailDetail({ email }) {
  const [analysis, setAnalysis] = useState(null)
  const [slots, setSlots] = useState([])
  const [pickedSlot, setPickedSlot] = useState(null)
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [refusing, setRefusing] = useState(false)
  const toast = useToast()

  useEffect(() => {
    if (!email) return
    const ctrl = new AbortController()
    setDraft(''); setSlots([]); setPickedSlot(null); setAnalysis(null)
    setLoading(true)
    ;(async () => {
      try {
        const a = await analyzeEmail(email, { signal: ctrl.signal })
        setAnalysis(a)
        if (a.suggestedReply) setDraft(a.suggestedReply)
        if (a.hasAppointmentRequest) {
          const free = await findFreeSlots({ days: 7, count: 3 })
          setSlots(free)
        }
      } catch (e) {
        toast.push('Errore analisi email', 'error')
      } finally {
        setLoading(false)
      }
    })()
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email?.id])

  if (!email) {
    return (
      <div className="flex-1 grid place-items-center text-muted text-sm">
        Seleziona un'email per vederne i dettagli
      </div>
    )
  }

  const handleRefusal = async () => {
    setRefusing(true)
    try {
      const free = slots.length ? slots : await findFreeSlots({ days: 7, count: 3 })
      setSlots(free)
      const res = await callClaude({
        messages: [{
          role: 'user',
          content: 'Genera in italiano un rifiuto educato all\'email seguente, proponendo come alternativa questi slot: ' +
            JSON.stringify(free) + '\n\nEmail:\n' + email.body
        }],
        maxTokens: 500
      })
      setDraft(extractText(res))
    } catch {
      toast.push('Errore generazione risposta', 'error')
    } finally {
      setRefusing(false)
    }
  }

  const handleConfirmAppointment = async () => {
    if (!pickedSlot) return
    const conflict = await hasConflict(pickedSlot.start, pickedSlot.end)
    await createEvent({
      title: 'Incontro con ' + email.from.name,
      start: pickedSlot.start,
      end: pickedSlot.end,
      attendees: [email.from.email],
      description: 'Creato dall\'email: ' + email.subject
    })
    toast.push(conflict ? 'Evento creato (⚠ conflitto rilevato)' : 'Appuntamento creato ✓')
  }

  const applyTemplate = (text) => setDraft(text)

  return (
    <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
      <div>
        <div className="text-xs text-muted">{new Date(email.date).toLocaleString('it-IT')}</div>
        <h2 className="font-display text-xl font-semibold mt-1">{email.subject}</h2>
        <div className="text-sm text-muted mt-0.5">
          Da <span className="text-textPrimary">{email.from.name}</span> &lt;{email.from.email}&gt;
        </div>
        {analysis && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {analysis.urgency === 'urgente' && <Badge kind="urgent">Urgente</Badge>}
            {analysis.requiresReply && <Badge kind="reply">Risposta richiesta</Badge>}
            {analysis.hasAppointmentRequest && <Badge kind="appointment">Appuntamento</Badge>}
          </div>
        )}
      </div>

      <div className="rounded-md border border-border bg-panel/40 p-4 text-sm whitespace-pre-line">
        {email.body}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold">Bozza assistita</h3>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleRefusal} disabled={refusing}>
              {refusing ? 'Genero…' : 'Rifiuto educato'}
            </Button>
          </div>
        </div>
        {loading
          ? <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-4 w-3/4" /></div>
          : <ReplyEditor email={email} draft={draft} onChange={setDraft} />
        }
      </div>

      {slots.length > 0 && (
        <div className="flex flex-col gap-2">
          <SlotPicker slots={slots} onPick={setPickedSlot} picked={pickedSlot} />
          <div className="flex justify-end">
            <Button variant="subtle" onClick={handleConfirmAppointment} disabled={!pickedSlot}>
              Crea appuntamento dallo slot scelto
            </Button>
          </div>
        </div>
      )}

      <TemplateGallery email={email} slots={slots} onApply={applyTemplate} />
    </div>
  )
}
