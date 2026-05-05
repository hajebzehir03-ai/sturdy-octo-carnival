// Wrapper Gmail. In modalità demo usa mockEmails; con API key delegherebbe
// a Claude tramite MCP. Le funzioni sono async per uniformità.
import { mockEmails } from '../data/mockEmails.js'

const HAS_KEY = !!import.meta.env.VITE_ANTHROPIC_API_KEY

// Lista degli ultimi N thread
export async function listThreads(limit = 20) {
  if (!HAS_KEY) {
    return mockEmails.slice(0, limit)
  }
  // TODO: invocare Claude con prompt "lista ultimi N thread Gmail"
  // e parsare il risultato dal tool MCP gmail.
  return mockEmails.slice(0, limit)
}

// Invio email tramite Gmail MCP
export async function sendEmail({ to, subject, body, threadId }) {
  if (!HAS_KEY) {
    // simulazione invio
    await new Promise(r => setTimeout(r, 400))
    return { ok: true, id: 'sent-' + Date.now() }
  }
  // TODO: chiamare Claude con istruzione "invia email" + tool MCP gmail
  return { ok: true, id: 'sent-' + Date.now() }
}

// Marca come letta
export async function markRead(id) {
  if (!HAS_KEY) return { ok: true }
  return { ok: true }
}
