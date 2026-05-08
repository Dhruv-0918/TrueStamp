'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: string
  type: ToastType
  message: string
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(100)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
    const duration = 4000
    const step = 100 / (duration / 50)
    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        if (p <= 0) {
          clearInterval(intervalRef.current!)
          setVisible(false)
          setTimeout(() => onDismiss(toast.id), 300)
          return 0
        }
        return p - step
      })
    }, 50)
    return () => clearInterval(intervalRef.current!)
  }, [toast.id, onDismiss])

  const config = {
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-white shrink-0" />,
      bg: 'bg-[#0A7A4B]',
      bar: 'bg-white/40',
    },
    error: {
      icon: <XCircle className="w-5 h-5 text-white shrink-0" />,
      bg: 'bg-[#CC2200]',
      bar: 'bg-white/40',
    },
    info: {
      icon: <Info className="w-5 h-5 text-white shrink-0" />,
      bg: 'bg-[#028090]',
      bar: 'bg-white/40',
    },
  }[toast.type]

  return (
    <div
      className={`${config.bg} text-white rounded-xl shadow-xl overflow-hidden w-80 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      role="alert"
    >
      <div className="flex items-center gap-3 px-4 py-3">
        {config.icon}
        <p className="text-sm font-medium flex-1 leading-relaxed">{toast.message}</p>
        <button
          onClick={() => {
            setVisible(false)
            setTimeout(() => onDismiss(toast.id), 300)
          }}
          className="p-0.5 rounded hover:bg-white/20 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="h-1 bg-white/10">
        <div
          className={`h-full ${config.bar} transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { id, type, message }])
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 items-end"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
