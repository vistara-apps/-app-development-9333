import React, { useState } from 'react'
import { DollarSign, Calendar, Search, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const Payments = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const payments = [
    {
      id: 1,
      tenant: 'John Smith',
      unit: '4B - Sunset Apartments',
      amount: 1500,
      dueDate: '2024-01-01',
      paidDate: '2024-01-01',
      status: 'paid',
      method: 'ACH Transfer',
      lateFee: 0
    },
    {
      id: 2,
      tenant: 'Sarah Johnson',
      unit: '1C - Downtown Lofts',
      amount: 1800,
      dueDate: '2024-01-01',
      paidDate: '2024-01-02',
      status: 'paid',
      method: 'Credit Card',
      lateFee: 0
    },
    {
      id: 3,
      tenant: 'Michael Brown',
      unit: '3D - Riverside Condos',
      amount: 2000,
      dueDate: '2024-01-01',
      paidDate: null,
      status: 'overdue',
      method: null,
      lateFee: 100
    },
    {
      id: 4,
      tenant: 'Emily Davis',
      unit: '2A - Sunset Apartments',
      amount: 1400,
      dueDate: '2024-01-15',
      paidDate: null,
      status: 'pending',
      method: null,
      lateFee: 0
    }
  ]

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.unit.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status) => {
    const badges = {
      paid: { color: 'bg-success', text: 'Paid', icon: CheckCircle },
      pending: { color: 'bg-warning', text: 'Pending', icon: Clock },
      overdue: { color: 'bg-error', text: 'Overdue', icon: AlertTriangle }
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

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const overdueAmount = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount + p.lateFee, 0)
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      {/* Revenue Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Collected This Month</p>
              <p className="text-2xl font-bold text-success">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Pending Payments</p>
              <p className="text-2xl font-bold text-warning">${pendingAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-warning rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Overdue Amount</p>
              <p className="text-2xl font-bold text-error">${overdueAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-error rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 max-w-md">
            <Input
              type="text"
              placeholder="Search payments..."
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
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </Card>

      {/* Payments Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Tenant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Unit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-border">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-neutral-700">{payment.tenant}</div>
                    {payment.method && (
                      <div className="text-xs text-neutral-500">via {payment.method}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">
                    {payment.unit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-neutral-700">
                      ${payment.amount.toLocaleString()}
                    </div>
                    {payment.lateFee > 0 && (
                      <div className="text-xs text-error">+${payment.lateFee} late fee</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-600">
                      {new Date(payment.dueDate).toLocaleDateString()}
                    </div>
                    {payment.paidDate && (
                      <div className="text-xs text-neutral-500">
                        Paid: {new Date(payment.paidDate).toLocaleDateString()}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(payment.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {payment.status === 'overdue' && (
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Send Reminder
                        </Button>
                        <Button variant="danger" size="sm">
                          Apply Late Fee
                        </Button>
                      </div>
                    )}
                    {payment.status === 'pending' && (
                      <Button variant="outline" size="sm">
                        Send Reminder
                      </Button>
                    )}
                    {payment.status === 'paid' && (
                      <Button variant="outline" size="sm">
                        View Receipt
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-700 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span>Send Payment Reminders</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Generate Monthly Report</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Apply Late Fees</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>Export Payment Data</span>
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Payments