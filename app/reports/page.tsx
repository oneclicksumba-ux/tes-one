'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Download, Calendar, TrendingUp } from 'lucide-react'

export default function ReportsPage() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState({ from: '2024-01-01', to: '2024-01-31' })

  const stats = [
    { label: 'Total Revenue', value: 'Rp 18.6M', change: '+12%', icon: '💰' },
    { label: 'Total Members', value: '248', change: '+8%', icon: '👥' },
    { label: 'Active Sessions', value: '1,542', change: '+15%', icon: '📊' },
    { label: 'Avg Revenue/Member', value: 'Rp 75K', change: '+3%', icon: '📈' },
  ]

  const membershipData = [
    { month: 'Week 1', active: 62, inactive: 8, suspended: 2 },
    { month: 'Week 2', active: 72, inactive: 6, suspended: 2 },
    { month: 'Week 3', active: 85, inactive: 5, suspended: 1 },
    { month: 'Week 4', active: 89, inactive: 4, suspended: 0 },
  ]

  const revenueData = [
    { month: 'Week 1', revenue: 4500000, expenses: 500000, profit: 4000000 },
    { month: 'Week 2', revenue: 5100000, expenses: 520000, profit: 4580000 },
    { month: 'Week 3', revenue: 5900000, expenses: 540000, profit: 5360000 },
    { month: 'Week 4', revenue: 6200000, expenses: 560000, profit: 5640000 },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.back()} className="p-2 hover:bg-slate-800 rounded-lg">
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Reports</h1>
              <p className="text-slate-400 text-sm">Business analytics and insights</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
                  <p className="text-xs text-green-500 mt-2">{stat.change} this month</p>
                </div>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Membership Data Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-white mb-4">Member Activity</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Period</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Active</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Inactive</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Suspended</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {membershipData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-3 text-white font-medium">{row.month}</td>
                      <td className="py-3 px-3 text-green-400">{row.active}</td>
                      <td className="py-3 px-3 text-yellow-400">{row.inactive}</td>
                      <td className="py-3 px-3 text-red-400">{row.suspended}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Revenue Data Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-white mb-4">Financial Summary</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Period</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Revenue</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Expenses</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-400">Profit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {revenueData.map((row, idx) => {
                    const formatCurrency = (val: number) => `Rp ${(val / 1000000).toFixed(1)}M`
                    return (
                      <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                        <td className="py-3 px-3 text-white font-medium">{row.month}</td>
                        <td className="py-3 px-3 text-blue-400">{formatCurrency(row.revenue)}</td>
                        <td className="py-3 px-3 text-red-400">{formatCurrency(row.expenses)}</td>
                        <td className="py-3 px-3 text-green-400 font-semibold">{formatCurrency(row.profit)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              <span className="font-medium text-white">Date Range:</span>
            </div>
            <div className="flex gap-2">
              <input
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-slate-400">to</span>
              <input
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
