'use client'

import { useState } from 'react'
import { Check, Circle, AlertTriangle, Edit2, Save, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Milestone {
  id: string
  date: string
  status: string
  completed: boolean
  note?: string
}

interface TimelineProps {
  milestones: Milestone[]
  onUpdate?: (milestones: Milestone[]) => void
  isDelayed?: boolean
}

export function Timeline({ milestones, onUpdate, isDelayed }: TimelineProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editNote, setEditNote] = useState('')

  const handleToggleComplete = (id: string) => {
    if (!onUpdate) return
    const updated = milestones.map(m => 
      m.id === id ? { ...m, completed: !m.completed } : m
    )
    onUpdate(updated)
  }

  const handleEditNote = (id: string, currentNote: string = '') => {
    setEditingId(id)
    setEditNote(currentNote)
  }

  const handleSaveNote = (id: string) => {
    if (!onUpdate) return
    const updated = milestones.map(m => 
      m.id === id ? { ...m, note: editNote } : m
    )
    onUpdate(updated)
    setEditingId(null)
    setEditNote('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditNote('')
  }

  return (
    <div className="relative">
      {isDelayed && (
        <div className="flex items-center gap-2 mb-4 p-2 bg-error/10 border border-error/30 rounded-md">
          <AlertTriangle className="w-4 h-4 text-error" />
          <span className="text-xs font-medium text-error">Shipment delayed - revised delivery date</span>
        </div>
      )}
      <div className="space-y-0">
        {milestones.map((milestone, index) => (
          <div key={milestone.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <button
                onClick={() => handleToggleComplete(milestone.id)}
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center border transition-colors',
                  milestone.completed 
                    ? 'bg-success border-success text-bg-base' 
                    : 'border-border-strong text-text-tertiary hover:border-accent'
                )}
              >
                {milestone.completed ? <Check className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              </button>
              {index < milestones.length - 1 && (
                <div className={cn(
                  'w-px flex-1 my-1',
                  milestone.completed ? 'bg-success/50' : 'bg-border-default'
                )} />
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className={cn(
                    'text-sm font-medium',
                    milestone.completed ? 'text-text-primary' : 'text-text-secondary'
                  )}>
                    {milestone.status}
                  </p>
                  <p className="text-xs text-text-tertiary tabular-nums">{milestone.date}</p>
                </div>
                {onUpdate && editingId !== milestone.id && (
                  <button
                    onClick={() => handleEditNote(milestone.id, milestone.note)}
                    className="p-1 hover:bg-bg-hover rounded transition-colors"
                  >
                    <Edit2 className="w-3 h-3 text-text-tertiary" />
                  </button>
                )}
              </div>
              {editingId === milestone.id ? (
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={editNote}
                    onChange={(e) => setEditNote(e.target.value)}
                    className="flex-1 bg-bg-base border border-border-default rounded px-2 py-1 text-xs text-text-primary focus:border-accent focus:outline-none"
                    placeholder="Add note..."
                  />
                  <button
                    onClick={() => handleSaveNote(milestone.id)}
                    className="p-1 bg-accent hover:bg-accent-hover rounded text-bg-base"
                  >
                    <Save className="w-3 h-3" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="p-1 bg-bg-hover hover:bg-bg-active rounded text-text-secondary"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : milestone.note ? (
                <p className="mt-1 text-xs text-text-secondary italic">{milestone.note}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}