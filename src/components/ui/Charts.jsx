import React from 'react'
import { TrendingUp, BarChart3 } from 'lucide-react'

export const Line = () => {
  return (
    <div className="flex flex-col items-center justify-center text-neutral-500">
      <TrendingUp className="h-12 w-12 mb-2" />
      <p className="text-sm">Revenue trend chart</p>
      <p className="text-xs text-neutral-400">Chart visualization would go here</p>
    </div>
  )
}

export const Bar = () => {
  return (
    <div className="flex flex-col items-center justify-center text-neutral-500">
      <BarChart3 className="h-12 w-12 mb-2" />
      <p className="text-sm">Property performance chart</p>
      <p className="text-xs text-neutral-400">Chart visualization would go here</p>
    </div>
  )
}