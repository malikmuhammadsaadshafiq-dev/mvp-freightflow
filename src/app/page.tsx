'use client'

import { useState, useEffect } from 'react'
import { 
  Package, 
  Plus, 
  Search, 
  Settings, 
  LayoutDashboard, 
  Home, 
  TrendingUp, 
  DollarSign, 
  Truck, 
  Clock,
  Download,
  Moon,
  Sun,
  User,
  ChevronDown,
  X
} from 'lucide-react'
import { ShipmentCard } from '@/components/ShipmentCard'
import { StatsCard } from '@/components/StatsCard'
import { Toast } from '@/components/Toast'
import { cn, formatCurrency, calculateShippingCost } from '@/lib/utils'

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

const initialShipments: Shipment[] = [
  {
    id: '1',
    trackingNumber: '1Z999AA10123456784',
    carrier: 'UPS',
    origin: 'New York, NY',
    destination: 'Los Angeles, CA',
    weight: 2.5,
    dimensions: { length: 12, width: 9, height: 6 },
    cost: 24.50,
    status: 'in-transit',
    customerName: 'Sarah Chen',
    orderDate: '2024-03-15',
    estimatedDelivery: '2024-03-20',
    milestones: [
      { id: 'm1', date: 'Mar 15, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 16, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 17, 2024', status: 'In Transit', completed: true },
      { id: 'm4', date: 'Mar 20, 2024', status: 'Out for Delivery', completed: false },
    ],
    notes: 'Fragile electronics, handle with care'
  },
  {
    id: '2',
    trackingNumber: '794612345678',
    carrier: 'FedEx',
    origin: 'Chicago, IL',
    destination: 'Miami, FL',
    weight: 12,
    dimensions: { length: 18, width: 14, height: 10 },
    cost: 45.20,
    status: 'delivered',
    customerName: 'Marcus Johnson',
    orderDate: '2024-03-12',
    estimatedDelivery: '2024-03-14',
    milestones: [
      { id: 'm1', date: 'Mar 12, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 13, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 14, 2024', status: 'Delivered', completed: true, note: 'Left at front door' },
    ],
    notes: 'Home goods shipment'
  },
  {
    id: '3',
    trackingNumber: '9400111899223456789012',
    carrier: 'USPS',
    origin: 'Austin, TX',
    destination: 'Seattle, WA',
    weight: 5,
    dimensions: { length: 10, width: 8, height: 4 },
    cost: 18.75,
    status: 'pending',
    customerName: 'Emily Rodriguez',
    orderDate: '2024-03-18',
    estimatedDelivery: '2024-03-22',
    milestones: [
      { id: 'm1', date: 'Mar 18, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 19, 2024', status: 'Awaiting Pickup', completed: false },
    ],
    notes: 'Books and educational materials'
  },
  {
    id: '4',
    trackingNumber: '1234567890',
    carrier: 'DHL',
    origin: 'Boston, MA',
    destination: 'Denver, CO',
    weight: 3,
    dimensions: { length: 14, width: 10, height: 8 },
    cost: 32.00,
    status: 'in-transit',
    customerName: 'David Kim',
    orderDate: '2024-03-16',
    estimatedDelivery: '2024-03-19',
    milestones: [
      { id: 'm1', date: 'Mar 16, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 17, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 18, 2024', status: 'In Transit', completed: true },
      { id: 'm4', date: 'Mar 19, 2024', status: 'Out for Delivery', completed: false },
    ],
    notes: 'Clothing items'
  },
  {
    id: '5',
    trackingNumber: '1Z888BB20234567890',
    carrier: 'UPS',
    origin: 'Portland, OR',
    destination: 'Atlanta, GA',
    weight: 8,
    dimensions: { length: 24, width: 18, height: 12 },
    cost: 67.80,
    status: 'delayed',
    customerName: 'Lisa Thompson',
    orderDate: '2024-03-10',
    estimatedDelivery: '2024-03-14',
    milestones: [
      { id: 'm1', date: 'Mar 10, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 11, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 13, 2024', status: 'Delayed in Transit', completed: true, note: 'Weather delay in Memphis hub' },
      { id: 'm4', date: 'Mar 16, 2024', status: 'In Transit', completed: false },
    ],
    notes: 'Fragile art pieces, extra padding required'
  },
  {
    id: '6',
    trackingNumber: '794623456789',
    carrier: 'FedEx',
    origin: 'Detroit, MI',
    destination: 'Phoenix, AZ',
    weight: 25,
    dimensions: { length: 30, width: 20, height: 15 },
    cost: 89.99,
    status: 'delivered',
    customerName: 'James Wilson',
    orderDate: '2024-03-08',
    estimatedDelivery: '2024-03-11',
    milestones: [
      { id: 'm1', date: 'Mar 8, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 9, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 11, 2024', status: 'Delivered', completed: true, note: 'Signed by J. Wilson' },
    ],
    notes: 'Auto parts shipment'
  },
  {
    id: '7',
    trackingNumber: '9400111899223456789013',
    carrier: 'USPS',
    origin: 'San Diego, CA',
    destination: 'New York, NY',
    weight: 1.5,
    dimensions: { length: 8, width: 6, height: 4 },
    cost: 15.20,
    status: 'in-transit',
    customerName: 'Anna Martinez',
    orderDate: '2024-03-17',
    estimatedDelivery: '2024-03-21',
    milestones: [
      { id: 'm1', date: 'Mar 17, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 18, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 20, 2024', status: 'In Transit', completed: true },
    ],
    notes: 'Cosmetics and beauty products'
  },
  {
    id: '8',
    trackingNumber: '1234567891',
    carrier: 'DHL',
    origin: 'Houston, TX',
    destination: 'Chicago, IL',
    weight: 45,
    dimensions: { length: 36, width: 24, height: 18 },
    cost: 124.50,
    status: 'pending',
    customerName: 'Robert Chen',
    orderDate: '2024-03-19',
    estimatedDelivery: '2024-03-23',
    milestones: [
      { id: 'm1', date: 'Mar 19, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 20, 2024', status: 'Awaiting Pickup', completed: false },
    ],
    notes: 'Industrial tools and equipment'
  },
  {
    id: '9',
    trackingNumber: '794634567890',
    carrier: 'FedEx',
    origin: 'San Francisco, CA',
    destination: 'Miami, FL',
    weight: 0.5,
    dimensions: { length: 6, width: 4, height: 3 },
    cost: 42.00,
    status: 'delivered',
    customerName: 'Jennifer Lee',
    orderDate: '2024-03-13',
    estimatedDelivery: '2024-03-15',
    milestones: [
      { id: 'm1', date: 'Mar 13, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 14, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 15, 2024', status: 'Delivered', completed: true, note: 'Secure dropbox' },
    ],
    notes: 'High-value jewelry, signature required'
  },
  {
    id: '10',
    trackingNumber: '1Z999CC30345678901',
    carrier: 'UPS',
    origin: 'Seattle, WA',
    destination: 'Boston, MA',
    weight: 18,
    dimensions: { length: 28, width: 22, height: 16 },
    cost: 78.30,
    status: 'in-transit',
    customerName: 'Michael Brown',
    orderDate: '2024-03-14',
    estimatedDelivery: '2024-03-18',
    milestones: [
      { id: 'm1', date: 'Mar 14, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 15, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 17, 2024', status: 'In Transit', completed: true },
      { id: 'm4', date: 'Mar 18, 2024', status: 'Out for Delivery', completed: false },
    ],
    notes: 'Furniture parts, flat packed'
  },
  {
    id: '11',
    trackingNumber: '9400111899223456789014',
    carrier: 'USPS',
    origin: 'Denver, CO',
    destination: 'Los Angeles, CA',
    weight: 7,
    dimensions: { length: 16, width: 12, height: 8 },
    cost: 28.90,
    status: 'delayed',
    customerName: 'Amanda White',
    orderDate: '2024-03-11',
    estimatedDelivery: '2024-03-13',
    milestones: [
      { id: 'm1', date: 'Mar 11, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 12, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 13, 2024', status: 'Delayed', completed: true, note: 'Sorting facility backlog' },
      { id: 'm4', date: 'Mar 15, 2024', status: 'In Transit', completed: false },
    ],
    notes: 'Sports equipment'
  },
  {
    id: '12',
    trackingNumber: '1234567892',
    carrier: 'DHL',
    origin: 'Baltimore, MD',
    destination: 'Dallas, TX',
    weight: 4,
    dimensions: { length: 12, width: 10, height: 6 },
    cost: 56.40,
    status: 'in-transit',
    customerName: 'Christopher Davis',
    orderDate: '2024-03-16',
    estimatedDelivery: '2024-03-19',
    milestones: [
      { id: 'm1', date: 'Mar 16, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 17, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 18, 2024', status: 'In Transit', completed: true },
    ],
    notes: 'Medical supplies, temperature controlled'
  },
  {
    id: '13',
    trackingNumber: '1Z999DD40456789012',
    carrier: 'UPS',
    origin: 'Philadelphia, PA',
    destination: 'San Jose, CA',
    weight: 9,
    dimensions: { length: 20, width: 16, height: 12 },
    cost: 52.10,
    status: 'delivered',
    customerName: 'Jessica Taylor',
    orderDate: '2024-03-09',
    estimatedDelivery: '2024-03-12',
    milestones: [
      { id: 'm1', date: 'Mar 9, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 10, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 12, 2024', status: 'Delivered', completed: true, note: 'Handed to resident' },
    ],
    notes: 'Kitchenware and dining sets'
  },
  {
    id: '14',
    trackingNumber: '794645678901',
    carrier: 'FedEx',
    origin: 'Las Vegas, NV',
    destination: 'Portland, OR',
    weight: 6,
    dimensions: { length: 14, width: 12, height: 10 },
    cost: 38.75,
    status: 'pending',
    customerName: 'Daniel Anderson',
    orderDate: '2024-03-20',
    estimatedDelivery: '2024-03-24',
    milestones: [
      { id: 'm1', date: 'Mar 20, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 21, 2024', status: 'Awaiting Pickup', completed: false },
    ],
    notes: 'Consumer electronics'
  },
  {
    id: '15',
    trackingNumber: '9400111899223456789015',
    carrier: 'USPS',
    origin: 'Nashville, TN',
    destination: 'Minneapolis, MN',
    weight: 11,
    dimensions: { length: 22, width: 18, height: 14 },
    cost: 41.20,
    status: 'in-transit',
    customerName: 'Michelle Garcia',
    orderDate: '2024-03-17',
    estimatedDelivery: '2024-03-21',
    milestones: [
      { id: 'm1', date: 'Mar 17, 2024', status: 'Order Received', completed: true },
      { id: 'm2', date: 'Mar 18, 2024', status: 'Picked Up', completed: true },
      { id: 'm3', date: 'Mar 19, 2024', status: 'In Transit', completed: true },
      { id: 'm4', date: 'Mar 21, 2024', status: 'Out for Delivery', completed: false },
    ],
    notes: 'Textiles and fabrics'
  }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null)
  const [userName, setUserName] = useState('Alex Mercer')
  const [darkMode, setDarkMode] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  
  const [formData, setFormData] = useState({
    customerName: '',
    origin: '',
    destination: '',
    weight: '',
    length: '',
    width: '',
    height: '',
    carrier: 'UPS',
    notes: ''
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const saved = localStorage.getItem('freightflow_shipments')
    const savedUser = localStorage.getItem('freightflow_user')
    const savedTheme = localStorage.getItem('freightflow_theme')
    
    if (saved) {
      try {
        setShipments(JSON.parse(saved))
      } catch {
        setShipments(initialShipments)
      }
    } else {
      setShipments(initialShipments)
    }
    
    if (savedUser) setUserName(savedUser)
    if (savedTheme) setDarkMode(savedTheme === 'dark')
    
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('freightflow_shipments', JSON.stringify(shipments))
    }
  }, [shipments, loading])

  useEffect(() => {
    localStorage.setItem('freightflow_user', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('freightflow_theme', darkMode ? 'dark' : 'light')
    if (darkMode) {
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
    }
  }, [darkMode])

  const filteredShipments = shipments
    .filter(s => 
      s.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.destination.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      if (sortBy === 'cost') return b.cost - a.cost
      if (sortBy === 'status') return a.status.localeCompare(b.status)
      return 0
    })

  const handleDelete = (id: string) => {
    setShipments(prev => prev.filter(s => s.id !== id))
    setToast({ message: 'Shipment deleted successfully', type: 'success' })
  }

  const handleUpdateShipment = (updated: Shipment) => {
    setShipments(prev => prev.map(s => s.id === updated.id ? updated : s))
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.customerName.trim()) errors.customerName = 'Customer name is required'
    if (!formData.origin.trim()) errors.origin = 'Origin is required'
    if (!formData.destination.trim()) errors.destination = 'Destination is required'
    if (!formData.weight || parseFloat(formData.weight) <= 0) errors.weight = 'Valid weight required'
    if (!formData.length || parseFloat(formData.length) <= 0) errors.length = 'Valid length required'
    if (!formData.width || parseFloat(formData.width) <= 0) errors.width = 'Valid width required'
    if (!formData.height || parseFloat(formData.height) <= 0) errors.height = 'Valid height required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const weight = parseFloat(formData.weight)
    const length = parseFloat(formData.length)
    const width = parseFloat(formData.width)
    const height = parseFloat(formData.height)
    const distance = 1000
    const cost = calculateShippingCost(weight, length, width, height, distance)

    const newShipment: Shipment = {
      id: Date.now().toString(),
      trackingNumber: Math.random().toString(36).substring(2, 15).toUpperCase(),
      carrier: formData.carrier,
      origin: formData.origin,
      destination: formData.destination,
      weight,
      dimensions: { length, width, height },
      cost,
      status: 'pending',
      customerName: formData.customerName,
      orderDate: new Date().toISOString().split('T')[0],
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      milestones: [
        { id: 'm1', date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), status: 'Order Received', completed: true }
      ],
      notes: formData.notes
    }

    setShipments(prev => [newShipment, ...prev])
    setFormData({ customerName: '', origin: '', destination: '', weight: '', length: '', width: '', height: '', carrier: 'UPS', notes: '' })
    setShowAddForm(false)
    setToast({ message: 'Shipment created successfully', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(shipments, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Shipment data copied to clipboard', type: 'success' })
  }

  const stats = {
    total: shipments.length,
    delivered: shipments.filter(s => s.status === 'delivered').length,
    inTransit: shipments.filter(s => s.status === 'in-transit').length,
    delayed: shipments.filter(s => s.status === 'delayed').length,
    totalCost: shipments.reduce((sum, s) => sum + s.cost, 0),
    avgCost: shipments.length > 0 ? shipments.reduce((sum, s) => sum + s.cost, 0) / shipments.length : 0
  }

  const renderSidebar = () => (
    <aside className="w-60 bg-bg-raised border-r border-border-default flex flex-col">
      <div className="h-12 flex items-center px-4 border-b border-border-default">
        <Truck className="w-5 h-5 text-accent mr-2" />
        <span className="font-semibold text-text-primary">FreightFlow</span>
      </div>
      <nav className="flex-1 p-2 space-y-1">
        <button
          onClick={() => setActiveTab('home')}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            activeTab === 'home' 
              ? 'bg-accent/10 text-accent' 
              : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
          )}
        >
          <Home className="w-4 h-4" />
          Shipments
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            activeTab === 'dashboard' 
              ? 'bg-accent/10 text-accent' 
              : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
          )}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            activeTab === 'settings' 
              ? 'bg-accent/10 text-accent' 
              : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
          )}
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </nav>
      <div className="p-4 border-t border-border-default">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold text-xs">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">{userName}</p>
            <p className="text-xs text-text-tertiary">Logistics Coordinator</p>
          </div>
        </div>
      </div>
    </aside>
  )

  const renderHome = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">Shipments</h1>
          <p className="text-sm text-text-secondary">Manage and track your freight shipments</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-bg-base font-medium rounded-md transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          New Shipment
        </button>
      </div>

      {showAddForm && (
        <div className="bg-bg-raised border border-border-default rounded-lg p-4 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-text-primary">Create New Shipment</h2>
            <button onClick={() => setShowAddForm(false)} className="p-1 hover:bg-bg-hover rounded">
              <X className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Customer Name</label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={e => setFormData({...formData, customerName: e.target.value})}
                  className={cn(
                    'w-full bg-bg-base border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                    formErrors.customerName ? 'border-error' : 'border-border-default focus:border-accent'
                  )}
                  placeholder="e.g., Sarah Chen"
                />
                {formErrors.customerName && <p className="text-error text-xs mt-1">{formErrors.customerName}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Carrier</label>
                <select
                  value={formData.carrier}
                  onChange={e => setFormData({...formData, carrier: e.target.value})}
                  className="w-full bg-bg-base border border-border-default rounded-md px-3 py-2 text-sm text-text-primary focus:border-accent focus:outline-none"
                >
                  <option>UPS</option>
                  <option>FedEx</option>
                  <option>USPS</option>
                  <option>DHL</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Origin</label>
                <input
                  type="text"
                  value={formData.origin}
                  onChange={e => setFormData({...formData, origin: e.target.value})}
                  className={cn(
                    'w-full bg-bg-base border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                    formErrors.origin ? 'border-error' : 'border-border-default focus:border-accent'
                  )}
                  placeholder="e.g., New York, NY"
                />
                {formErrors.origin && <p className="text-error text-xs mt-1">{formErrors.origin}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Destination</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={e => setFormData({...formData, destination: e.target.value})}
                  className={cn(
                    'w-full bg-bg-base border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                    formErrors.destination ? 'border-error' : 'border-border-default focus:border-accent'
                  )}
                  placeholder="e.g., Los Angeles, CA"
                />
                {formErrors.destination && <p className="text-error text-xs mt-1">{formErrors.destination}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">Weight (lbs)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={e => setFormData({...formData, weight: e.target.value})}
                  className={cn(
                    'w-full bg-bg-base border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                    formErrors.weight ? 'border-error' : 'border-border-default focus:border-accent'
                  )}
                  placeholder="e.g., 5.5"
                />
                {formErrors.weight && <p className="text-error text-xs mt-1">{formErrors.weight}</p>}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">L (in)</label>
                  <input
                    type="number"
                    value={formData.length}
                    onChange={e => setFormData({...formData, length: e.target.value})}
                    className={cn(
                      'w-full bg-bg-base border rounded-md px-2 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                      formErrors.length ? 'border-error' : 'border-border-default focus:border-accent'
                    )}
                    placeholder="12"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">W (in)</label>
                  <input
                    type="number"
                    value={formData.width}
                    onChange={e => setFormData({...formData, width: e.target.value})}
                    className={cn(
                      'w-full bg-bg-base border rounded-md px-2 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                      formErrors.width ? 'border-error' : 'border-border-default focus:border-accent'
                    )}
                    placeholder="9"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">H (in)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={e => setFormData({...formData, height: e.target.value})}
                    className={cn(
                      'w-full bg-bg-base border rounded-md px-2 py-2 text-sm text-text-primary focus:outline-none transition-colors',
                      formErrors.height ? 'border-error' : 'border-border-default focus:border-accent'
                    )}
                    placeholder="6"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Notes</label>
              <textarea
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                className="w-full bg-bg-base border border-border-default rounded-md px-3 py-2 text-sm text-text-primary focus:border-accent focus:outline-none h-20 resize-none"
                placeholder="Additional handling instructions..."
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-accent hover:bg-accent-hover text-bg-base font-medium rounded-md transition-colors text-sm"
              >
                Calculate & Create
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by customer, tracking #, or destination..."
            className="w-full bg-bg-raised border border-border-default rounded-md pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none"
          />
        </div>
        <div className="relative">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="appearance-none bg-bg-raised border border-border-default rounded-md px-4 py-2 pr-10 text-sm text-text-primary focus:border-accent focus:outline-none cursor-pointer"
          >
            <option value="date">Sort by Date</option>
            <option value="cost">Sort by Cost</option>
            <option value="status">Sort by Status</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none" />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-bg-raised border border-border-default rounded-lg p-4 h-48 skeleton" />
          ))}
        </div>
      ) : filteredShipments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package className="w-12 h-12 text-text-tertiary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No shipments found</h3>
          <p className="text-sm text-text-secondary mb-4">Get started by creating your first shipment</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-bg-base font-medium rounded-md transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Add your first shipment
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredShipments.map(shipment => (
            <ShipmentCard
              key={shipment.id}
              shipment={shipment}
              onDelete={handleDelete}
              onUpdate={handleUpdateShipment}
            />
          ))}
        </div>
      )}
    </div>
  )

  const renderDashboard = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary">Overview of your shipping operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Shipments"
          value={stats.total}
          subtitle="All time"
          icon={<Package className="w-5 h-5" />}
        />
        <StatsCard
          title="Active Shipments"
          value={stats.inTransit}
          subtitle="Currently in transit"
          trend="up"
          trendValue="12% from last week"
          icon={<Truck className="w-5 h-5" />}
        />
        <StatsCard
          title="Delivered"
          value={stats.delivered}
          subtitle="Successfully completed"
          trend="up"
          trendValue="98% success rate"
          icon={<Check className="w-5 h-5" />}
        />
        <StatsCard
          title="Delayed"
          value={stats.delayed}
          subtitle="Require attention"
          trend="down"
          trendValue="2 shipments"
          icon={<Clock className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Cost Analysis</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Total Shipping Costs</span>
              <span className="text-lg font-semibold text-accent tabular-nums">{formatCurrency(stats.totalCost)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Average Cost per Shipment</span>
              <span className="text-lg font-semibold text-text-primary tabular-nums">{formatCurrency(stats.avgCost)}</span>
            </div>
            <div className="h-px bg-border-default my-4" />
            <div className="space-y-2">
              {['UPS', 'FedEx', 'USPS', 'DHL'].map(carrier => {
                const count = shipments.filter(s => s.carrier === carrier).length
                const cost = shipments.filter(s => s.carrier === carrier).reduce((sum, s) => sum + s.cost, 0)
                if (count === 0) return null
                return (
                  <div key={carrier} className="flex justify-between text-sm">
                    <span className="text-text-secondary">{carrier}</span>
                    <span className="text-text-primary tabular-nums">{count} shipments · {formatCurrency(cost)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Status Breakdown</h3>
          <div className="space-y-3">
            {[
              { label: 'Pending', count: shipments.filter(s => s.status === 'pending').length, color: 'bg-warning' },
              { label: 'In Transit', count: shipments.filter(s => s.status === 'in-transit').length, color: 'bg-accent' },
              { label: 'Delivered', count: shipments.filter(s => s.status === 'delivered').length, color: 'bg-success' },
              { label: 'Delayed', count: shipments.filter(s => s.status === 'delayed').length, color: 'bg-error' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color === 'bg-warning' ? '#f0a000' : item.color === 'bg-accent' ? '#3fb950' : item.color === 'bg-success' ? '#30a46c' : '#e5484d' }} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">{item.label}</span>
                    <span className="text-text-primary font-medium tabular-nums">{item.count}</span>
                  </div>
                  <div className="h-1.5 bg-bg-base rounded-full overflow-hidden">
                    <div 
                      className={cn('h-full rounded-full', item.color)}
                      style={{ width: `${shipments.length > 0 ? (item.count / shipments.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {shipments.slice(0, 5).map(shipment => (
            <div key={shipment.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-2 h-2 rounded-full',
                  shipment.status === 'delivered' ? 'bg-success' : 
                  shipment.status === 'delayed' ? 'bg-error' : 
                  shipment.status === 'in-transit' ? 'bg-accent' : 'bg-warning'
                )} />
                <div>
                  <p className="text-sm text-text-primary">{shipment.customerName}</p>
                  <p className="text-xs text-text-tertiary">{shipment.trackingNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary tabular-nums">{formatCurrency(shipment.cost)}</p>
                <p className="text-xs text-text-tertiary">{shipment.carrier}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary">Manage your account preferences</p>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-bg-base rounded-md border border-border-default">
              <User className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-text-primary">Display Name</h3>
              <p className="text-xs text-text-secondary">Used throughout the application</p>
            </div>
          </div>
          <input
            type="text"
            value={userName}
            onChange={e => setUserName(e.target.value)}
            className="bg-bg-base border border-border-default rounded-md px-3 py-2 text-sm text-text-primary focus:border-accent focus:outline-none w-48"
          />
        </div>

        <div className="h-px bg-border-default" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-bg-base rounded-md border border-border-default">
              {darkMode ? <Moon className="w-5 h-5 text-accent" /> : <Sun className="w-5 h-5 text-accent" />}
            </div>
            <div>
              <h3 className="text-sm font-medium text-text-primary">Dark Mode</h3>
              <p className="text-xs text-text-secondary">Toggle between light and dark themes</p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={cn(
              'w-12 h-6 rounded-full transition-colors relative',
              darkMode ? 'bg-accent' : 'bg-bg-hover'
            )}
          >
            <div className={cn(
              'absolute top-1 w-4 h-4 rounded-full bg-bg-base transition-transform',
              darkMode ? 'left-7' : 'left-1'
            )} />
          </button>
        </div>

        <div className="h-px bg-border-default" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-bg-base rounded-md border border-border-default">
              <Download className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-text-primary">Export Data</h3>
              <p className="text-xs text-text-secondary">Download all shipment data as JSON</p>
            </div>
          </div>
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-bg-base hover:bg-bg-hover border border-border-default rounded-md text-sm font-medium text-text-primary transition-colors"
          >
            Export
          </button>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Application Info</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Version</span>
            <span className="text-text-primary">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Shipments Tracked</span>
            <span className="text-text-primary tabular-nums">{shipments.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Data Storage</span>
            <span className="text-text-primary">Local</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-bg-base">
      {renderSidebar()}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </main>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}