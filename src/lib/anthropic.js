// Client per Anthropic API con MCP server Gmail + Calendar
// NB: in produzione queste chiamate devono passare da un proxy backend
// per non esporre la API key. In dev si può usare VITE_ANTHROPIC_API_KEY.

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-20250514'

// Configurazione MCP server (Gmail + Calendar)
export const MCP_SERVERS = [
  { type: 'url', url: 'https://gmailmcp.googleapis.com/mcp/v1', name: 'gmail' },
  { type: 'url', url: 'https://calendarmcp.googleapis.com/mcp/v1', name: 'calendar' }
]

// System prompt unificato
export const SYSTEM_PROMPT =
  "Sei un assistente email e calendario professionale. Hai accesso a Gmail e Google Calendar dell'utente. " +
  "Quando analizzi email, rispondi sempre in JSON strutturato con: " +
  "{ urgency, requiresReply, hasAppointmentRequest, suggestedReply, suggestedSlots }. " +
  "Quando l'utente chiede azioni, eseguile direttamente tramite i tool disponibili e conferma il risultato."

// Chiamata generica all'API Anthropic
export async function callClaude({ messages, system = SYSTEM_PROMPT, signal, maxTokens = 1024 }) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) {
    // Modalità demo: ritorna risposta simulata
    return mockResponse(messages)
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    signal,
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'mcp-client-2025-04-04'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system,
      mcp_servers: MCP_SERVERS,
      messages
    })
  })
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`Anthropic API ${res.status}: ${txt}`)
  }
  return res.json()
}

// Risposta simulata per modalità demo (senza API key)
function mockResponse(messages) {
  const last = messages[messages.length - 1]?.content || ''
  const text = typeof last === 'string' ? last : JSON.stringify(last)
  if (text.includes('analizza')) {
    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          urgency: 'normale',
          requiresReply: true,
          hasAppointmentRequest: text.toLowerCase().includes('vederci'),
          suggestedReply: 'Ciao, grazie per il messaggio. Confermo la mia disponibilità.',
          suggestedSlots: []
        })
      }]
    }
  }
  return {
    content: [{
      type: 'text',
      text: '[Modalità demo] Imposta VITE_ANTHROPIC_API_KEY per chiamate reali.'
    }]
  }
}

// Estrae testo da risposta Claude
export function extractText(response) {
  return (response.content || [])
    .filter(b => b.type === 'text')
    .map(b => b.text)
    .join('\n')
}

// Estrae i tool calls eseguiti (per UI step-by-step)
export function extractToolUses(response) {
  return (response.content || []).filter(b => b.type === 'tool_use' || b.type === 'mcp_tool_use')
}
