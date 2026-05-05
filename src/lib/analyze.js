// Analisi automatica delle email tramite Claude
import { callClaude, extractText } from './anthropic.js'
import { load, save, KEYS } from './storage.js'

// Estrae il primo blocco JSON valido dalla stringa
function parseJson(text) {
  try { return JSON.parse(text) } catch {}
  const m = text.match(/\{[\s\S]*\}/)
  if (m) {
    try { return JSON.parse(m[0]) } catch {}
  }
  return null
}

// Analizza una singola email; ritorna { urgency, requiresReply, hasAppointmentRequest, suggestedReply, suggestedSlots }
export async function analyzeEmail(email, { signal } = {}) {
  const cache = load(KEYS.analyses, {})
  if (cache[email.id]) return cache[email.id]

  const prompt = [
    'Analizza la seguente email e rispondi SOLO con JSON valido nello schema richiesto.',
    `Mittente: ${email.from.name} <${email.from.email}>`,
    `Oggetto: ${email.subject}`,
    `Corpo:\n${email.body}`
  ].join('\n')

  const res = await callClaude({
    messages: [{ role: 'user', content: prompt }],
    signal,
    maxTokens: 600
  })
  const text = extractText(res)
  const parsed = parseJson(text) || {
    urgency: 'normale',
    requiresReply: false,
    hasAppointmentRequest: false,
    suggestedReply: '',
    suggestedSlots: []
  }
  cache[email.id] = parsed
  save(KEYS.analyses, cache)
  return parsed
}

// Pulisce la cache analisi
export function clearAnalysisCache() {
  save(KEYS.analyses, {})
}
