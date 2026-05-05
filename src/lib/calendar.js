// Wrapper Google Calendar. In demo usa mockEvents.
import { mockEvents } from '../data/mockEvents.js'

const HAS_KEY = !!import.meta.env.VITE_ANTHROPIC_API_KEY
let events = [...mockEvents]

// Ritorna eventi nel range
export async function listEvents(rangeStart, rangeEnd) {
  return events.filter(e => {
    const s = new Date(e.start).getTime()
    return s >= rangeStart.getTime() && s <= rangeEnd.getTime()
  })
}

// Crea un evento (locale in demo, MCP in reale)
export async function createEvent(ev) {
  const created = { ...ev, id: 'ev-' + Date.now() }
  events = [...events, created]
  if (HAS_KEY) {
    // TODO: chiamare Claude con tool MCP calendar per creare evento reale
  }
  return created
}

// Verifica conflitto temporale
export async function hasConflict(startISO, endISO) {
  const s = new Date(startISO).getTime()
  const e = new Date(endISO).getTime()
  return events.some(ev => {
    const es = new Date(ev.start).getTime()
    const ee = new Date(ev.end).getTime()
    return s < ee && e > es
  })
}

// Trova fino a `count` slot liberi nei prossimi `days` giorni,
// orari lavorativi 9-18, durata `minutes`.
export async function findFreeSlots({ days = 7, count = 3, minutes = 30 } = {}) {
  const slots = []
  const start = new Date()
  start.setMinutes(0, 0, 0)
  start.setHours(start.getHours() + 1)

  for (let d = 0; d < days && slots.length < count; d++) {
    for (let h = 9; h < 18 && slots.length < count; h++) {
      for (let m = 0; m < 60 && slots.length < count; m += 30) {
        const s = new Date(start)
        s.setDate(s.getDate() + d)
        s.setHours(h, m, 0, 0)
        if (s < new Date()) continue
        const e = new Date(s.getTime() + minutes * 60000)
        const conflict = events.some(ev => {
          const es = new Date(ev.start).getTime()
          const ee = new Date(ev.end).getTime()
          return s.getTime() < ee && e.getTime() > es
        })
        if (!conflict) {
          slots.push({ start: s.toISOString(), end: e.toISOString() })
          break // un solo slot per giorno per varietà
        }
      }
    }
  }
  return slots
}
