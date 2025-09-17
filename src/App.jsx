import React, { useState } from 'react'
import { Building2, Users, DollarSign, Wrench, BarChart3, Settings, User, Bell } from 'lucide-react'
import Dashboard from './components/Dashboard'
import Properties from './components/Properties'
import Tenants from './components/Tenants'
import Payments from './components/Payments'
import Maintenance from './components/Maintenance'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'properties', name: 'Properties', icon: Building2 },
    { id: 'tenants', name: 'Tenants', icon: Users },
    { id: 'payments', name: 'Payments', icon: DollarSign },
    { id: 'maintenance', name: 'Maintenance', icon: Wrench },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'properties':
        return <Properties />
      case 'tenants':
        return <Tenants />
      case 'payments':
        return <Payments />
      case 'maintenance':
        return <Maintenance />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold text-neutral-700">PropSmart AI</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary text-white'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-700">John Doe</p>
              <p className="text-xs text-neutral-500">Property Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-surface border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-neutral-700 capitalize">
              {activeTab === 'dashboard' ? 'Property Management' : activeTab}
            </h1>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-neutral-500 hover:text-neutral-700 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-neutral-500 hover:text-neutral-700 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default App