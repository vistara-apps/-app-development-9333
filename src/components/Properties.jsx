import React, { useState } from 'react'
import { Plus, Search, MapPin, DollarSign, Users, Edit, Trash2 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Modal from './ui/Modal'

const Properties = () => {
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const properties = [
    {
      id: 1,
      name: 'Sunset Apartments',
      address: '123 Main St, Portland, OR 97201',
      units: 12,
      occupancy: 10,
      monthlyRevenue: 18000,
      type: 'Apartment Complex'
    },
    {
      id: 2,
      name: 'Downtown Lofts',
      address: '456 Oak Ave, Portland, OR 97204',
      units: 8,
      occupancy: 7,
      monthlyRevenue: 14500,
      type: 'Loft Building'
    },
    {
      id: 3,
      name: 'Riverside Condos',
      address: '789 River Rd, Portland, OR 97210',
      units: 6,
      occupancy: 6,
      monthlyRevenue: 12000,
      type: 'Condominiums'
    }
  ]

  const filteredProperties = properties.filter(property =>
    property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.address.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex-1 max-w-md">
          <Input
            type="text"
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Property</span>
        </Button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-neutral-700">{property.name}</h3>
                <p className="text-sm text-neutral-500 flex items-center mt-1">
                  <MapPin className="h-4 w-4 mr-1" />
                  {property.address}
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="p-1 text-neutral-500 hover:text-primary transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1 text-neutral-500 hover:text-error transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Property Type</span>
                <span className="text-sm font-medium text-neutral-700">{property.type}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500 flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  Occupancy
                </span>
                <span className="text-sm font-medium text-neutral-700">
                  {property.occupancy}/{property.units} units
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500 flex items-center">
                  <DollarSign className="h-4 w-4 mr-1" />
                  Monthly Revenue
                </span>
                <span className="text-sm font-medium text-success">
                  ${property.monthlyRevenue.toLocaleString()}
                </span>
              </div>

              {/* Occupancy Rate Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-neutral-500 mb-1">
                  <span>Occupancy Rate</span>
                  <span>{Math.round((property.occupancy / property.units) * 100)}%</span>
                </div>
                <div className="w-full bg-neutral-100 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(property.occupancy / property.units) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <Button variant="outline" className="w-full">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Property Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Property"
      >
        <form className="space-y-4">
          <Input
            label="Property Name"
            type="text"
            placeholder="Enter property name"
            required
          />
          <Input
            label="Address"
            type="text"
            placeholder="Enter full address"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Number of Units"
              type="number"
              placeholder="0"
              required
            />
            <Input
              label="Property Type"
              type="text"
              placeholder="e.g., Apartment Complex"
              required
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Add Property
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Properties