'use client'

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
}

export function Toast({ message, type = 'info', onClose }: ToastProps) {
  const icons = {
    success: <CheckCircle className="w-4 h-4 text-success" />,
    error: <AlertCircle className="w-4 h-4 text-error" />,
    info: <Info className="w-4 h-4 text-accent" />,
  }

  const borderColors = {
    success: 'border-success/30',
    error: 'border-error/30',
    info: 'border-accent/30',
  }

  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-md border bg-bg-raised shadow-lg animate-slide-up',
      borderColors[type]
    )}>
      {icons[type]}
      <span className="text-sm font-medium text-text-primary">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-1 hover:bg-bg-hover rounded transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4 text-text-secondary" />
      </button>
    </div>
  )
}