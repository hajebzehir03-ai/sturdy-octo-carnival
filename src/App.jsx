import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import InboxList from './components/Inbox/InboxList.jsx'
import EmailDetail from './components/Inbox/EmailDetail.jsx'
import WeekView from './components/Calendar/WeekView.jsx'
import EventForm from './components/Calendar/EventForm.jsx'
import ChatPanel from './components/Chat/ChatPanel.jsx'
import Button from './components/ui/Button.jsx'
import { listThreads } from './lib/gmail.js'
import { ToastProvider } from './hooks/useToast.jsx'

// Vista principale a 3 colonne: sidebar, contenuto, chat
function Shell() {
  const [section, setSection] = useState('inbox')
  const [emails, setEmails] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [query, setQuery] = useState('')
  const [showEventForm, setShowEventForm] = useState(false)
  const [eventRefresh, setEventRefresh] = useState(0)
  const [eventPrefill, setEventPrefill] = useState(null)

  useEffect(() => {
    listThreads(20).then(list => {
      setEmails(list)
      setSelectedId(list[0]?.id || null)
    })
  }, [])

  const selected = useMemo(
    () => emails.find(e => e.id === selectedId) || null,
    [emails, selectedId]
  )

  return (
    <div className="flex h-full min-w-[1024px]">
      <Sidebar active={section} onChange={setSection} />

      <main className="flex-1 flex flex-col min-w-0">
        <Topbar query={query} onQuery={setQuery} />

        {section === 'inbox' && (
          <div className="flex-1 flex min-h-0">
            <div className="w-[380px] border-r border-border flex flex-col">
              <InboxList
                emails={emails}
                query={query}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>
            <EmailDetail email={selected} />
          </div>
        )}

        {section === 'calendar' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="px-5 py-3 border-b border-border flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold">Settimana corrente</h2>
              <Button onClick={() => { setEventPrefill(null); setShowEventForm(true) }}>
                Nuovo appuntamento
              </Button>
            </div>
            <WeekView refreshKey={eventRefresh} />
          </div>
        )}

        {section === 'templates' && (
          <div className="p-6 text-sm text-muted max-w-2xl">
            <h2 className="font-display text-lg text-textPrimary mb-2">Template intelligenti</h2>
            <p>Apri un'email dall'inbox: i template appariranno nel pannello dettaglio
            e si adatteranno al contenuto e agli slot liberi del calendario.</p>
          </div>
        )}

        {section === 'settings' && (
          <div className="p-6 text-sm text-muted max-w-2xl">
            <h2 className="font-display text-lg text-textPrimary mb-2">Impostazioni</h2>
            <p>Configura <code className="text-textPrimary">VITE_ANTHROPIC_API_KEY</code> in
            un file <code className="text-textPrimary">.env.local</code> per attivare le
            chiamate reali ad Anthropic + MCP Gmail/Calendar.</p>
          </div>
        )}
      </main>

      <ChatPanel />

      {showEventForm && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-40">
          <div className="bg-sidebar border border-border rounded-lg shadow-2xl">
            <EventForm
              prefill={eventPrefill}
              onClose={() => setShowEventForm(false)}
              onCreated={() => { setShowEventForm(false); setEventRefresh(k => k + 1) }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  )
}
