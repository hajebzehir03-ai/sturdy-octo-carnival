import React, { useEffect, useRef, useState } from 'react'
import ChatMessage from './ChatMessage.jsx'
import Button from '../ui/Button.jsx'
import { callClaude, extractText, extractToolUses } from '../../lib/anthropic.js'
import { load, save, KEYS } from '../../lib/storage.js'

// Pannello laterale chat. Manda l'intera history a Claude con i due MCP server.
export default function ChatPanel() {
  const [messages, setMessages] = useState(() => load(KEYS.chat, []))
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const ctrlRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => { save(KEYS.chat, messages) }, [messages])
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    const next = [...messages, { role: 'user', content: text }]
    setMessages(next); setInput(''); setLoading(true)

    ctrlRef.current?.abort()
    ctrlRef.current = new AbortController()
    try {
      const res = await callClaude({
        messages: next.map(m => ({ role: m.role, content: m.content })),
        signal: ctrlRef.current.signal,
        maxTokens: 1500
      })
      const reply = extractText(res) || '(nessuna risposta)'
      const tools = extractToolUses(res)
      setMessages(curr => [...curr, { role: 'assistant', content: reply, tools }])
    } catch (e) {
      if (e.name !== 'AbortError') {
        setMessages(curr => [...curr, { role: 'assistant', content: 'Errore: ' + e.message }])
      }
    } finally {
      setLoading(false)
    }
  }

  const reset = () => { setMessages([]); save(KEYS.chat, []) }

  return (
    <aside className="w-[380px] shrink-0 border-l border-border bg-sidebar flex flex-col">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <div>
          <div className="font-display text-sm font-semibold">Assistente</div>
          <div className="text-[11px] text-muted">Gmail + Calendar via MCP</div>
        </div>
        <button onClick={reset} className="text-[11px] text-muted hover:text-textPrimary">Reset</button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="text-xs text-muted px-2">
            Prova a chiedere:<br />
            • "Trova le email non lette degli ultimi 3 giorni"<br />
            • "Crea un appuntamento con Luca venerdì alle 10"<br />
            • "Sposta l'appuntamento delle 15 a domani"
          </div>
        )}
        {messages.map((m, i) => (
          <ChatMessage key={i} role={m.role} text={typeof m.content === 'string' ? m.content : ''} tools={m.tools} />
        ))}
        {loading && (
          <div className="text-xs text-muted">L'assistente sta elaborando…</div>
        )}
      </div>

      <div className="p-3 border-t border-border flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Chiedi qualcosa…"
          className="flex-1 bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent"
        />
        <Button onClick={send} disabled={loading || !input.trim()}>Invia</Button>
      </div>
    </aside>
  )
}
