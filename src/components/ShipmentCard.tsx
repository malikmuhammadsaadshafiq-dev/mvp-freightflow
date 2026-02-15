'use client'

import { useState } from 'react'
import { Package, MapPin, Truck, DollarSign, Calendar, Trash2, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'
import { Timeline } from './Timeline'
import { cn, formatCurrency, formatDate } from '@/lib/utils'

interface Milestone {
  id: string
  date: string
  status: string
  completed: boolean
  note?: string
}

interface Shipment {
  id: string
  trackingNumber: string
  carrier: string
  origin: string
  destination: string
  weight: number
  dimensions: { length: number; width: number; height: number }
  cost: number
  status: 'pending' | 'in-transit' | 'delivered' | 'delayed'
  customerName: string
  orderDate: string
  estimatedDelivery: string
  milestones: Milestone[]
  notes: string
}

interface ShipmentCardProps {
  shipment: Shipment
  onDelete: (id: string) => void
  onUpdate: (shipment: Shipment) => void
}

const carrierIcons: Record<string, string> = {
  'UPS': 'UPS',
  'FedEx': 'FedEx',
  'USPS': 'USPS',
  'DHL': 'DHL',
}

const statusColors = {
  'pending': 'bg-warning/10 text-warning border-warning/30',
  'in-transit': 'bg-accent/10 text-accent border-accent/30',
  'delivered': 'bg-success/10 text-success border-success/30',
  'delayed': 'bg-error/10 text-error border-error/30',
}

export function ShipmentCard({ shipment, onDelete, onUpdate }: ShipmentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(shipment.id)
    }, 200)
  }

  const handleUpdateMilestones = (milestones: Milestone[]) => {
    onUpdate({ ...shipment, milestones })
  }

  return (
    <div 
      className={cn(
        'bg-bg-raised border border-border-default rounded-lg overflow-hidden transition-all duration-200',
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100',
        isExpanded && 'border-border-strong'
      )}
    >
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className={cn(
                'px-2 py-0.5 text-xs font-medium rounded-full border',
                statusColors[shipment.status]
              )}>
                {shipment.status.replace('-', ' ').toUpperCase()}
              </span>
              <span className="text-text-tertiary text-xs tabular-nums">#{shipment.trackingNumber}</span>
            </div>
            <h3 className="text-sm font-semibold text-text-primary truncate">{shipment.customerName}</h3>
            <div className="flex items-center gap-1 text-xs text-text-secondary mt-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{shipment.origin} → {shipment.destination}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-accent tabular-nums">{formatCurrency(shipment.cost)}</p>
              <p className="text-xs text-text-tertiary">{shipment.weight} lbs</p>
            </div>
            <button
              onClick={handleDelete}
              className="p-2 hover:bg-error/10 rounded-md transition-colors group"
              aria-label="Delete shipment"
            >
              <Trash2 className="w-4 h-4 text-text-tertiary group-hover:text-error" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border-default">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-text-tertiary" />
            <div>
              <p className="text-xs text-text-tertiary">Carrier</p>
              <p className="text-sm font-medium text-text-primary">{carrierIcons[shipment.carrier] || shipment.carrier}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-text-tertiary" />
            <div>
              <p className="text-xs text-text-tertiary">Est. Delivery</p>
              <p className="text-sm font-medium text-text-primary">{formatDate(shipment.estimatedDelivery)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-text-tertiary" />
            <div>
              <p className="text-xs text-text-tertiary">Dimensions</p>
              <p className="text-sm font-medium text-text-primary tabular-nums">{shipment.dimensions.length}×{shipment.dimensions.width}×{shipment.dimensions.height}"</p>
            </div>
          </div>
        </div>

        {shipment.status === 'delayed' && (
          <div className="mt-3 flex items-center gap-2 p-2 bg-error/5 border border-error/20 rounded">
            <AlertCircle className="w-4 h-4 text-error flex-shrink-0" />
            <p className="text-xs text-error">Delivery delayed. Check timeline for updates.</p>
          </div>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors"
        >
          {isExpanded ? (
            <>Hide Timeline <ChevronUp className="w-3 h-3" /></>
          ) : (
            <>View Timeline <ChevronDown className="w-3 h-3" /></>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-border-default pt-4 bg-bg-base/50">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Tracking Timeline</h4>
          <Timeline 
            milestones={shipment.milestones} 
            onUpdate={handleUpdateMilestones}
            isDelayed={shipment.status === 'delayed'}
          />
          {shipment.notes && (
            <div className="mt-4 pt-4 border-t border-border-default">
              <p className="text-xs text-text-tertiary mb-1">Notes</p>
              <p className="text-sm text-text-secondary">{shipment.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}