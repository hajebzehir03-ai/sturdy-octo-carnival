// Eventi calendar simulati. Date riferite al lunedì della settimana corrente.
function startOfWeek(d = new Date()) {
  const x = new Date(d)
  const day = (x.getDay() + 6) % 7 // lunedì = 0
  x.setHours(0, 0, 0, 0)
  x.setDate(x.getDate() - day)
  return x
}

const M = startOfWeek()
const at = (dayOffset, h, m = 0) => {
  const d = new Date(M)
  d.setDate(d.getDate() + dayOffset)
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

export const mockEvents = [
  { id: 'ev1', title: 'Standup team', start: at(0, 9, 30), end: at(0, 10), attendees: ['team@azienda.it'] },
  { id: 'ev2', title: 'Call cliente Acme', start: at(1, 11), end: at(1, 12), attendees: ['acme@cliente.com'] },
  { id: 'ev3', title: 'Pranzo con Luca', start: at(2, 13), end: at(2, 14), attendees: ['luca@partner.dev'] },
  { id: 'ev4', title: 'Review sprint', start: at(3, 14, 30), end: at(3, 16), attendees: ['team@azienda.it'] },
  { id: 'ev5', title: 'Demo prodotto', start: at(4, 10), end: at(4, 11), attendees: [] }
]
