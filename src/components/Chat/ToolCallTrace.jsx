import React from 'react'

// Visualizza i tool calls effettuati da Claude (mcp_tool_use)
export default function ToolCallTrace({ tools = [] }) {
  if (!tools.length) return null
  return (
    <div className="mt-2 flex flex-col gap-1">
      {tools.map((t, i) => (
        <div key={i} className="text-[11px] text-muted bg-bg border border-border rounded px-2 py-1 font-mono">
          → {t.server_name || t.name}: <span className="text-textPrimary">{t.name}</span>
          {t.input && <span className="text-muted"> {JSON.stringify(t.input).slice(0, 120)}</span>}
        </div>
      ))}
    </div>
  )
}
