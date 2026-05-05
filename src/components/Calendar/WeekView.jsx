import React, { useEffect, useState } from 'react'
import { listEvents } from '../../lib/calendar.js'

const DAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']

function startOfWeek(d = new Date()) {
  const x = new Date(d)
  const day = (x.getDay() + 6) % 7
  x.setHours(0, 0, 0, 0)
  x.setDate(x.getDate() - day)
  return x
}

// Vista settimanale con griglia oraria 8-19
export default function WeekView({ refreshKey = 0 }) {
  const [events, setEvents] = useState([])
  const start = startOfWeek()
  const end = new Date(start); end.setDate(end.getDate() + 7)

  useEffect(() => {
    listEvents(start, end).then(setEvents)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey])

  const HOURS = Array.from({ length: 11 }, (_, i) => 8 + i)

  return (
    <div className="flex-1 overflow-auto p-5">
      <div className="grid grid-cols-[60px_repeat(7,1fr)] border border-border rounded-md overflow-hidden text-xs">
        <div className="bg-panel border-b border-border" />
        {DAYS.map((d, i) => {
          const date = new Date(start); date.setDate(date.getDate() + i)
          return (
            <div key={d} className="bg-panel border-b border-l border-border px-2 py-2 text-center">
              <div className="text-muted">{d}</div>
              <div className="font-medium">{date.getDate()}</div>
            </div>
          )
        })}
        {HOURS.map(h => (
          <React.Fragment key={h}>
            <div className="border-t border-border px-2 py-1 text-muted">{h}:00</div>
            {DAYS.map((_, di) => {
              const cellDate = new Date(start); cellDate.setDate(cellDate.getDate() + di); cellDate.setHours(h)
              const cellEvents = events.filter(ev => {
                const s = new Date(ev.start)
                return s.getDay() === cellDate.getDay() && s.getHours() === h
              })
              return (
                <div key={di} className="relative border-t border-l border-border h-12">
                  {cellEvents.map(ev => (
                    <div
                      key={ev.id}
                      className="absolute inset-x-1 top-1 bottom-1 rounded bg-accent/25 border-l-2 border-accent px-1.5 py-0.5 text-[11px] truncate"
                      title={ev.title}
                    >
                      {new Date(ev.start).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} {ev.title}
                    </div>
                  ))}
                </div>
              )
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
