import React, { useState } from 'react'
import { Plus, Search, Mail, Phone, CheckCircle, XCircle, Clock, User } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Modal from './ui/Modal'

const Tenants = () => {
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedTenant, setSelectedTenant] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const tenants = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      unit: '4B - Sunset Apartments',
      leaseStart: '2024-01-15',
      leaseEnd: '2024-12-15',
      rent: 1500,
      status: 'active',
      screeningStatus: 'approved'
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.j@email.com',
      phone: '(555) 987-6543',
      unit: '1C - Downtown Lofts',
      leaseStart: '2024-02-01',
      leaseEnd: '2025-01-31',
      rent: 1800,
      status: 'active',
      screeningStatus: 'approved'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'mike.brown@email.com',
      phone: '(555) 456-7890',
      unit: '3D - Riverside Condos',
      leaseStart: '2024-03-01',
      leaseEnd: '2025-02-28',
      rent: 2000,
      status: 'late_payment',
      screeningStatus: 'approved'
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@email.com',
      phone: '(555) 321-0987',
      unit: 'Pending Assignment',
      leaseStart: null,
      leaseEnd: null,
      rent: 0,
      status: 'pending',
      screeningStatus: 'in_progress'
    }
  ]

  const filteredTenants = tenants.filter(tenant =>
    `${tenant.firstName} ${tenant.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.unit.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status) => {
    const badges = {
      active: { color: 'bg-success', text: 'Active', icon: CheckCircle },
      late_payment: { color: 'bg-warning', text: 'Late Payment', icon: Clock },
      pending: { color: 'bg-neutral-500', text: 'Pending', icon: Clock }
    }
    const badge = badges[status] || badges.pending
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    )
  }

  const getScreeningBadge = (status) => {
    const badges = {
      approved: { color: 'bg-success', text: 'Approved', icon: CheckCircle },
      in_progress: { color: 'bg-warning', text: 'In Progress', icon: Clock },
      rejected: { color: 'bg-error', text: 'Rejected', icon: XCircle }
    }
    const badge = badges[status] || badges.in_progress
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex-1 max-w-md">
          <Input
            type="text"
            placeholder="Search tenants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Tenant</span>
        </Button>
      </div>

      {/* Tenants Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTenants.map((tenant) => (
          <Card key={tenant.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-700">
                    {tenant.firstName} {tenant.lastName}
                  </h3>
                  <p className="text-sm text-neutral-500">{tenant.unit}</p>
                </div>
              </div>
              <div className="text-right space-y-1">
                {getStatusBadge(tenant.status)}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-neutral-600">
                <Mail className="h-4 w-4 mr-2 text-neutral-500" />
                {tenant.email}
              </div>
              <div className="flex items-center text-sm text-neutral-600">
                <Phone className="h-4 w-4 mr-2 text-neutral-500" />
                {tenant.phone}
              </div>

              {tenant.leaseStart && (
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-xs text-neutral-500">Lease Start</p>
                    <p className="text-sm font-medium text-neutral-700">
                      {new Date(tenant.leaseStart).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">Monthly Rent</p>
                    <p className="text-sm font-medium text-success">
                      ${tenant.rent.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500">Screening Status</span>
                  {getScreeningBadge(tenant.screeningStatus)}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex space-x-2">
              <Button variant="outline" className="flex-1">
                View Details
              </Button>
              <Button 
                variant="primary" 
                className="flex-1"
                onClick={() => setSelectedTenant(tenant)}
              >
                {tenant.status === 'pending' ? 'Process Application' : 'Manage'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Tenant Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Tenant"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="Enter first name"
              required
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Enter last name"
              required
            />
          </div>
          <Input
            label="Email"
            type="email"
            placeholder="Enter email address"
            required
          />
          <Input
            label="Phone"
            type="tel"
            placeholder="Enter phone number"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Unit"
              type="text"
              placeholder="Select unit"
              required
            />
            <Input
              label="Monthly Rent"
              type="number"
              placeholder="0"
              required
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Add Tenant
            </Button>
          </div>
        </form>
      </Modal>

      {/* Tenant Details Modal */}
      {selectedTenant && (
        <Modal
          isOpen={!!selectedTenant}
          onClose={() => setSelectedTenant(null)}
          title={`${selectedTenant.firstName} ${selectedTenant.lastName} - Actions`}
        >
          <div className="space-y-4">
            {selectedTenant.screeningStatus === 'in_progress' && (
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-md">
                <h4 className="font-medium text-warning mb-2">Screening in Progress</h4>
                <p className="text-sm text-neutral-600 mb-3">
                  Background and credit check results will be available shortly.
                </p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    View Application
                  </Button>
                  <Button size="sm">
                    Approve Application
                  </Button>
                </div>
              </div>
            )}

            {selectedTenant.status === 'late_payment' && (
              <div className="p-4 bg-error/10 border border-error/20 rounded-md">
                <h4 className="font-medium text-error mb-2">Late Payment Alert</h4>
                <p className="text-sm text-neutral-600 mb-3">
                  Rent payment is overdue. Consider sending a reminder or applying late fees.
                </p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    Send Reminder
                  </Button>
                  <Button variant="danger" size="sm">
                    Apply Late Fee
                  </Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline">
                Send Message
              </Button>
              <Button variant="outline">
                View Lease
              </Button>
              <Button variant="outline">
                Payment History
              </Button>
              <Button variant="outline">
                Maintenance Requests
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Tenants