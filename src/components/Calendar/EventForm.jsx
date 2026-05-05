import React, { useEffect, useState } from 'react'
import Button from '../ui/Button.jsx'
import ConflictBadge from './ConflictBadge.jsx'
import { createEvent, hasConflict, findFreeSlots } from '../../lib/calendar.js'
import { callClaude, extractText } from '../../lib/anthropic.js'
import { useToast } from '../../hooks/useToast.js'

// Form nuovo appuntamento. Accetta `prefill` (es. da email).
export default function EventForm({ prefill, onCreated, onClose }) {
  const [title, setTitle] = useState(prefill?.title || '')
  const [start, setStart] = useState(prefill?.start || '')
  const [end, setEnd] = useState(prefill?.end || '')
  const [attendees, setAttendees] = useState(prefill?.attendees?.join(', ') || '')
  const [description, setDescription] = useState(prefill?.description || '')
  const [conflict, setConflict] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [suggested, setSuggested] = useState([])
  const toast = useToast()

  useEffect(() => {
    findFreeSlots({ days: 7, count: 3 }).then(setSuggested)
  }, [])

  useEffect(() => {
    if (start && end) hasConflict(start, end).then(setConflict)
    else setConflict(false)
  }, [start, end])

  const generateDesc = async () => {
    setGenerating(true)
    try {
      const res = await callClaude({
        messages: [{
          role: 'user',
          content: `Genera in italiano una descrizione breve e professionale per un evento di calendario con titolo "${title}" e partecipanti "${attendees}".`
        }],
        maxTokens: 300
      })
      setDescription(extractText(res))
    } catch {
      toast.push('Errore generazione descrizione', 'error')
    } finally {
      setGenerating(false)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!title || !start || !end) return
    await createEvent({
      title,
      start: new Date(start).toISOString(),
      end: new Date(end).toISOString(),
      attendees: attendees.split(',').map(s => s.trim()).filter(Boolean),
      description
    })
    toast.push(conflict ? 'Evento creato (⚠ conflitto)' : 'Evento creato ✓')
    onCreated && onCreated()
  }

  const pickSuggested = (s) => {
    const toLocal = iso => {
      const d = new Date(iso)
      const pad = n => String(n).padStart(2, '0')
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
    }
    setStart(toLocal(s.start))
    setEnd(toLocal(s.end))
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 p-5 w-full max-w-lg">
      <h2 className="font-display text-lg font-semibold">Nuovo appuntamento</h2>

      <label className="text-xs text-muted">Titolo
        <input value={title} onChange={e => setTitle(e.target.value)}
          className="mt-1 w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent" />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-muted">Inizio
          <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)}
            className="mt-1 w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent" />
        </label>
        <label className="text-xs text-muted">Fine
          <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)}
            className="mt-1 w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent" />
        </label>
      </div>

      {suggested.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[11px] text-muted self-center">Slot liberi:</span>
          {suggested.map(s => (
            <button type="button" key={s.start} onClick={() => pickSuggested(s)}
              className="text-[11px] rounded border border-border bg-panel px-2 py-1 hover:border-accent/60">
              {new Date(s.start).toLocaleString('it-IT', { weekday: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
            </button>
          ))}
        </div>
      )}

      <ConflictBadge show={conflict} />

      <label className="text-xs text-muted">Partecipanti (email, separati da virgola)
        <input value={attendees} onChange={e => setAttendees(e.target.value)}
          className="mt-1 w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent" />
      </label>

      <label className="text-xs text-muted">Descrizione
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4}
          className="mt-1 w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent" />
      </label>
      <div>
        <Button type="button" variant="ghost" onClick={generateDesc} disabled={generating || !title}>
          {generating ? 'Genero…' : '✨ Genera descrizione AI'}
        </Button>
      </div>

      <div className="flex justify-end gap-2 mt-2">
        {onClose && <Button type="button" variant="ghost" onClick={onClose}>Annulla</Button>}
        <Button type="submit">Crea evento</Button>
      </div>
    </form>
  )
}
