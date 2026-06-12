'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, Users, BarChart3, TrendingUp, CreditCard, Settings as SettingsIcon } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [user] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('user')
      return stored ? JSON.parse(stored) : null
    }
    return null
  })

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/login')
  }

  const stats = [
    {
      label: 'Active Members',
      value: '248',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-600/10 text-blue-500',
    },
    {
      label: 'Total Revenue',
      value: 'Rp 45.8M',
      change: '+8%',
      icon: TrendingUp,
      color: 'bg-green-600/10 text-green-500',
    },
    {
      label: 'Bookings Today',
      value: '32',
      change: '+5%',
      icon: BarChart3,
      color: 'bg-purple-600/10 text-purple-500',
    },
    {
      label: 'Pending Payments',
      value: 'Rp 2.1M',
      change: '−2%',
      icon: CreditCard,
      color: 'bg-orange-600/10 text-orange-500',
    },
  ]

  const recentMembers = [
    { id: 1, name: 'Roni Pratama', plan: 'Premium', joinDate: '2024-01-15', status: 'active' },
    { id: 2, name: 'Siti Nurhaliza', plan: 'VIP', joinDate: '2024-01-14', status: 'active' },
    { id: 3, name: 'Budi Santoso', plan: 'Regular', joinDate: '2024-01-13', status: 'active' },
    { id: 4, name: 'Dewi Lestari', plan: 'VIP', joinDate: '2024-01-12', status: 'active' },
  ]

  const tableStatus = [
    { number: 1, type: '8 Ball', status: 'available', rate: '50k/hour' },
    { number: 2, type: '8 Ball', status: 'available', rate: '50k/hour' },
    { number: 3, type: 'Snooker', status: 'occupied', rate: '75k/hour' },
    { number: 4, type: 'Snooker', status: 'available', rate: '75k/hour' },
    { number: 5, type: 'Carom', status: 'maintenance', rate: '60k/hour' },
    { number: 6, type: '8 Ball', status: 'available', rate: '50k/hour' },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Premium Billiard</h1>
            <p className="text-slate-400 text-sm">Member Management Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push('/settings')}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              title="Settings"
            >
              <SettingsIcon className="w-5 h-5 text-slate-400 hover:text-white" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="bg-slate-900 rounded-lg border border-slate-800 p-6 hover:border-slate-700 transition-colors">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
                <p className="text-xs text-green-500 mt-2">{stat.change} this month</p>
              </div>
            )
          })}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Members */}
          <div className="lg:col-span-2 bg-slate-900 rounded-lg border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">Recent Members</h2>
              <button 
                onClick={() => router.push('/members')}
                className="text-blue-500 hover:text-blue-400 text-sm font-medium"
              >
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-3 px-4 text-xs font-medium text-slate-400">Name</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-slate-400">Plan</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-slate-400">Join Date</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-slate-400">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {recentMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 text-sm text-white">{member.name}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{member.plan}</td>
                      <td className="py-3 px-4 text-sm text-slate-400">{member.joinDate}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-600/10 text-green-500">
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-900 rounded-lg border border-slate-800 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {[
                { label: 'Add Member', href: '/members' },
                { label: 'View Bookings', href: '/bookings' },
                { label: 'Check-in', href: '/check-in' },
                { label: 'Payments', href: '/payments' },
                { label: 'Reports', href: '/reports' },
              ].map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => router.push(action.href)}
                  className="w-full px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors text-left"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Billiard Tables */}
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-6">
          <h2 className="text-lg font-bold text-white mb-6">Table Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tableStatus.map((table, idx) => (
              <div key={idx} className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white font-semibold">Table {table.number}</p>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                    table.status === 'available'
                      ? 'bg-green-600/10 text-green-500'
                      : table.status === 'occupied'
                      ? 'bg-blue-600/10 text-blue-500'
                      : 'bg-yellow-600/10 text-yellow-500'
                  }`}>
                    {table.status}
                  </span>
                </div>
                <p className="text-slate-400 text-sm">{table.type}</p>
                <p className="text-slate-500 text-xs mt-2">{table.rate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
