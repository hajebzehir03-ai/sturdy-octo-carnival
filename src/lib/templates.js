// Template email intelligenti. Ogni template costruisce un prompt che
// chiede a Claude di generare il corpo della mail in italiano,
// adattandolo all'email selezionata e al contesto calendar.

export const TEMPLATES = [
  {
    id: 'conferma',
    label: 'Conferma appuntamento',
    icon: '📅',
    build: (email, ctx) => [
      "Genera una breve email di conferma appuntamento in italiano, tono professionale e cordiale.",
      "Usa i dettagli dell'evento del calendario forniti (data, ora, luogo se presente).",
      `Email a cui rispondere — Mittente: ${email?.from?.name || ''}\nOggetto: ${email?.subject || ''}\n${email?.body || ''}`,
      `Evento calendario: ${JSON.stringify(ctx?.event || {})}`
    ].join('\n\n')
  },
  {
    id: 'proposta',
    label: 'Proposta disponibilità',
    icon: '⏱️',
    build: (email, ctx) => [
      "Genera in italiano una risposta che propone 3 slot di disponibilità.",
      "Formattali come elenco puntato leggibile (giorno, data, ora).",
      `Slot liberi disponibili: ${JSON.stringify(ctx?.slots || [])}`,
      `Email originale:\nMittente: ${email?.from?.name || ''}\nOggetto: ${email?.subject || ''}\n${email?.body || ''}`
    ].join('\n\n')
  },
  {
    id: 'posticipo',
    label: 'Posticipo / disdetta',
    icon: '↪️',
    build: (email, ctx) => [
      "Genera in italiano una mail che declina o posticipa l'incontro proposto, con scuse cortesi e proposta di rescheduling.",
      "Includi 2-3 date alternative dagli slot liberi se disponibili.",
      `Slot alternativi: ${JSON.stringify(ctx?.slots || [])}`,
      `Email originale:\n${email?.body || ''}`
    ].join('\n\n')
  },
  {
    id: 'followup',
    label: 'Follow-up',
    icon: '🔁',
    build: (email) => [
      "Genera in italiano un follow-up cortese per un'email senza risposta da oltre 48 ore.",
      "Tono leggero, senza pressione, ricorda gentilmente il tema.",
      `Email originale:\nOggetto: ${email?.subject || ''}\n${email?.body || ''}`
    ].join('\n\n')
  }
]
