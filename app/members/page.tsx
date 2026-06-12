'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus, Search, Edit2, Trash2 } from 'lucide-react'

export default function MembersPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')

  const members = [
    { id: 1, name: 'Roni Pratama', email: 'roni@email.com', phone: '081234567890', plan: 'Premium', joinDate: '2024-01-15', status: 'active' },
    { id: 2, name: 'Siti Nurhaliza', email: 'siti@email.com', phone: '082345678901', plan: 'VIP', joinDate: '2024-01-14', status: 'active' },
    { id: 3, name: 'Budi Santoso', email: 'budi@email.com', phone: '083456789012', plan: 'Regular', joinDate: '2024-01-13', status: 'active' },
    { id: 4, name: 'Dewi Lestari', email: 'dewi@email.com', phone: '084567890123', plan: 'VIP', joinDate: '2024-01-12', status: 'active' },
    { id: 5, name: 'Adi Wicaksono', email: 'adi@email.com', phone: '085678901234', plan: 'Regular', joinDate: '2024-01-11', status: 'active' },
    { id: 6, name: 'Tika Ramadani', email: 'tika@email.com', phone: '086789012345', plan: 'Premium', joinDate: '2024-01-10', status: 'inactive' },
    { id: 7, name: 'Hendra Wijaya', email: 'hendra@email.com', phone: '087890123456', plan: 'VIP', joinDate: '2024-01-09', status: 'active' },
    { id: 8, name: 'Nita Kusuma', email: 'nita@email.com', phone: '088901234567', plan: 'Premium', joinDate: '2024-01-08', status: 'active' },
  ]

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.back()}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Members</h1>
              <p className="text-slate-400 text-sm">Manage billiard members</p>
            </div>
          </div>
          <button 
            onClick={() => alert('Add Member feature coming soon')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Member
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search members by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Members Table */}
        <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-800 bg-slate-800/50">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Email</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Phone</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Plan</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Join Date</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6 text-sm font-medium text-white">{member.name}</td>
                    <td className="py-4 px-6 text-sm text-slate-300">{member.email}</td>
                    <td className="py-4 px-6 text-sm text-slate-400">{member.phone}</td>
                    <td className="py-4 px-6 text-sm">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        member.plan === 'VIP'
                          ? 'bg-purple-600/10 text-purple-500'
                          : member.plan === 'Premium'
                          ? 'bg-blue-600/10 text-blue-500'
                          : 'bg-slate-700 text-slate-300'
                      }`}>
                        {member.plan}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-400">{member.joinDate}</td>
                    <td className="py-4 px-6 text-sm">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        member.status === 'active'
                          ? 'bg-green-600/10 text-green-500'
                          : 'bg-yellow-600/10 text-yellow-500'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-800 rounded transition-colors">
                        <Edit2 className="w-4 h-4 text-slate-400 hover:text-white" />
                      </button>
                      <button className="p-2 hover:bg-slate-800 rounded transition-colors">
                        <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredMembers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-slate-400">No members found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
