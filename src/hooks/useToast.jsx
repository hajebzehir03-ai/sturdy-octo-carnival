import { createContext, useCallback, useContext, useState } from 'react'
import React from 'react'

// Context globale per le notifiche toast
const ToastCtx = createContext({ push: () => {} })

export function ToastProvider({ children }) {
  const [items, setItems] = useState([])

  const push = useCallback((msg, type = 'success') => {
    const id = Date.now() + Math.random()
    setItems(curr => [...curr, { id, msg, type }])
    setTimeout(() => {
      setItems(curr => curr.filter(t => t.id !== id))
    }, 3500)
  }, [])

  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        {items.map(t => (
          <div
            key={t.id}
            className={
              'toast min-w-[260px] rounded-lg border px-4 py-3 text-sm shadow-xl ' +
              (t.type === 'error'
                ? 'bg-red-950/80 border-red-800 text-red-100'
                : 'bg-panel border-border text-textPrimary')
            }
          >
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)
