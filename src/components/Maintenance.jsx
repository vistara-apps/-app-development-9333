import React, { useState } from 'react'
import { Plus, Search, AlertTriangle, Clock, CheckCircle, Wrench, Calendar } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Modal from './ui/Modal'

const Maintenance = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  const maintenanceRequests = [
    {
      id: 1,
      tenant: 'John Smith',
      unit: '4B - Sunset Apartments',
      description: 'Kitchen faucet is leaking water continuously',
      priority: 'medium',
      status: 'in_progress',
      submittedDate: '2024-01-15',
      assignedVendor: 'ABC Plumbing',
      estimatedCompletion: '2024-01-17'
    },
    {
      id: 2,
      tenant: 'Sarah Johnson',
      unit: '1C - Downtown Lofts',
      description: 'Heating system not working properly',
      priority: 'high',
      status: 'open',
      submittedDate: '2024-01-14',
      assignedVendor: null,
      estimatedCompletion: null
    },
    {
      id: 3,
      tenant: 'Michael Brown',
      unit: '3D - Riverside Condos',
      description: 'Dishwasher making loud noises during operation',
      priority: 'low',
      status: 'completed',
      submittedDate: '2024-01-10',
      assignedVendor: 'ProFix Appliances',
      estimatedCompletion: '2024-01-12'
    },
    {
      id: 4,
      tenant: 'Emily Davis',
      unit: '2A - Sunset Apartments',
      description: 'Bathroom light fixture not working',
      priority: 'medium',
      status: 'open',
      submittedDate: '2024-01-16',
      assignedVendor: null,
      estimatedCompletion: null
    }
  ]

  const filteredRequests = maintenanceRequests.filter(request => {
    const matchesSearch = request.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status) => {
    const badges = {
      open: { color: 'bg-warning', text: 'Open', icon: AlertTriangle },
      in_progress: { color: 'bg-primary', text: 'In Progress', icon: Clock },
      completed: { color: 'bg-success', text: 'Completed', icon: CheckCircle }
    }
    const badge = badges[status] || badges.open
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    )
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-error',
      medium: 'bg-warning',
      low: 'bg-neutral-500'
    }
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${colors[priority]}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    )
  }

  const openRequests = maintenanceRequests.filter(r => r.status === 'open').length
  const inProgressRequests = maintenanceRequests.filter(r => r.status === 'in_progress').length
  const completedThisMonth = maintenanceRequests.filter(r => r.status === 'completed').length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Open Requests</p>
              <p className="text-2xl font-bold text-warning">{openRequests}</p>
            </div>
            <div className="w-12 h-12 bg-warning rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">In Progress</p>
              <p className="text-2xl font-bold text-primary">{inProgressRequests}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Completed This Month</p>
              <p className="text-2xl font-bold text-success">{completedThisMonth}</p>
            </div>
            <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="flex-1 max-w-md">
              <Input
                type="text"
                placeholder="Search maintenance requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Request</span>
          </Button>
        </div>
      </Card>

      {/* Maintenance Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-neutral-700">{request.tenant}</h3>
                <p className="text-sm text-neutral-500">{request.unit}</p>
              </div>
              <div className="flex flex-col items-end space-y-2">
                {getStatusBadge(request.status)}
                {getPriorityBadge(request.priority)}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-neutral-700 mb-1">Description</p>
                <p className="text-sm text-neutral-600">{request.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-neutral-500">Submitted</p>
                  <p className="text-sm font-medium text-neutral-700">
                    {new Date(request.submittedDate).toLocaleDateString()}
                  </p>
                </div>
                {request.estimatedCompletion && (
                  <div>
                    <p className="text-xs text-neutral-500">Est. Completion</p>
                    <p className="text-sm font-medium text-neutral-700">
                      {new Date(request.estimatedCompletion).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>

              {request.assignedVendor && (
                <div>
                  <p className="text-xs text-neutral-500">Assigned Vendor</p>
                  <p className="text-sm font-medium text-neutral-700 flex items-center">
                    <Wrench className="h-4 w-4 mr-1" />
                    {request.assignedVendor}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-border flex space-x-2">
              {request.status === 'open' && (
                <>
                  <Button variant="outline" className="flex-1">
                    Assign Vendor
                  </Button>
                  <Button variant="primary" className="flex-1">
                    Start Work
                  </Button>
                </>
              )}
              {request.status === 'in_progress' && (
                <>
                  <Button variant="outline" className="flex-1">
                    Update Status
                  </Button>
                  <Button variant="success" className="flex-1">
                    Mark Complete
                  </Button>
                </>
              )}
              {request.status === 'completed' && (
                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Add Maintenance Request Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Maintenance Request"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Tenant"
              type="text"
              placeholder="Select tenant"
              required
            />
            <Input
              label="Unit"
              type="text"
              placeholder="Select unit"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Description
            </label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
              placeholder="Describe the maintenance issue..."
              required
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Priority
              </label>
              <select className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <Input
              label="Estimated Cost"
              type="number"
              placeholder="0"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Request
            </Button>
          </div>
        </form>
      </Modal>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-700 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <Wrench className="h-4 w-4" />
            <span>Assign Vendors</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Schedule Inspections</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Priority Alerts</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>Generate Report</span>
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Maintenance