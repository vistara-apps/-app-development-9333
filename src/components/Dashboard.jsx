import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, Home, Users, AlertTriangle } from 'lucide-react'
import Card from './ui/Card'
import { Line, Bar } from './ui/Charts'

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Revenue',
      value: '$74,400',
      change: '+12.5%',
      trend: 'up',
      color: 'bg-blue-500'
    },
    {
      title: 'Occupancy Rate',
      value: '89.2%',
      change: '+2.1%',
      trend: 'up',
      color: 'bg-green-500'
    },
    {
      title: 'Monthly Income',
      value: '$28,150',
      change: '+5.4%',
      trend: 'up',
      color: 'bg-yellow-500'
    },
    {
      title: 'Overdue Rent',
      value: '$3,200',
      change: '-15.2%',
      trend: 'down',
      color: 'bg-red-500'
    }
  ]

  const recentActivity = [
    { type: 'payment', message: 'Rent payment received from John Smith - Unit 4B', time: '2 hours ago' },
    { type: 'maintenance', message: 'Maintenance request submitted for Unit 2A - Leaky faucet', time: '4 hours ago' },
    { type: 'lease', message: 'New lease signed for Unit 1C - Sarah Johnson', time: '1 day ago' },
    { type: 'payment', message: 'Late fee applied to Unit 3D - Michael Brown', time: '2 days ago' }
  ]

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">{metric.title}</p>
                <p className="text-2xl font-bold text-neutral-700 mt-1">{metric.value}</p>
                <div className="flex items-center mt-2">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-success mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-error mr-1" />
                  )}
                  <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-success' : 'text-error'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-700 mb-4">Revenue Trend</h3>
          <div className="h-64 flex items-center justify-center bg-neutral-100 rounded-md">
            <Line />
          </div>
        </Card>

        {/* Occupancy Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-700 mb-4">Property Performance</h3>
          <div className="h-64 flex items-center justify-center bg-neutral-100 rounded-md">
            <Bar />
          </div>
        </Card>
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-700 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-neutral-100 rounded-md">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-700">{activity.message}</p>
                  <p className="text-xs text-neutral-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-700 mb-4">Portfolio Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-neutral-100 rounded-md">
              <div className="flex items-center space-x-3">
                <Home className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-neutral-700">Total Properties</span>
              </div>
              <span className="text-lg font-bold text-neutral-700">24</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-100 rounded-md">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-neutral-700">Active Tenants</span>
              </div>
              <span className="text-lg font-bold text-neutral-700">89</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-100 rounded-md">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <span className="text-sm font-medium text-neutral-700">Pending Requests</span>
              </div>
              <span className="text-lg font-bold text-neutral-700">7</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard