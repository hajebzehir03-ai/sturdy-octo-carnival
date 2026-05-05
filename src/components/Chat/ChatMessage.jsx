import React from 'react'
import ToolCallTrace from './ToolCallTrace.jsx'

// Singolo messaggio (utente / assistente)
export default function ChatMessage({ role, text, tools }) {
  const isUser = role === 'user'
  return (
    <div className={'flex ' + (isUser ? 'justify-end' : 'justify-start')}>
      <div className={
        'max-w-[85%] rounded-lg px-3 py-2 text-sm ' +
        (isUser
          ? 'bg-accent text-white'
          : 'bg-panel border border-border text-textPrimary')
      }>
        <div className="whitespace-pre-line">{text}</div>
        {!isUser && <ToolCallTrace tools={tools} />}
      </div>
    </div>
  )
}
