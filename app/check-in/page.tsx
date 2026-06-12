'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, QrCode, Users, LogIn, LogOut } from 'lucide-react'
import { toast } from 'sonner'

export default function CheckInPage() {
  const router = useRouter()
  const [memberId, setMemberId] = useState('')
  const [checkIns, setCheckIns] = useState([
    { id: 1, member: 'Roni Pratama', table: 'Table 1', checkIn: '18:30', checkOut: '20:45', status: 'checked-out' },
    { id: 2, member: 'Siti Nurhaliza', table: 'Table 4', checkIn: '19:00', checkOut: null, status: 'active' },
  ])

  const handleCheckIn = () => {
    if (!memberId.trim()) {
      toast.error('Please enter member ID')
      return
    }
    toast.success(`Member ${memberId} checked in successfully`)
    setMemberId('')
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.back()} className="p-2 hover:bg-slate-800 rounded-lg">
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Check-in</h1>
              <p className="text-slate-400 text-sm">Member check-in management</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg">
            <Users className="w-5 h-5 text-slate-400" />
            <span className="text-white font-medium">2 Active</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Check-in Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-white mb-6">Quick Check-in</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Member ID / QR Code</label>
                <input
                  type="text"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleCheckIn()}
                  placeholder="Scan or type member ID..."
                  className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
              </div>
              <button
                onClick={handleCheckIn}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Check In
              </button>
              <button
                onClick={() => {
                  toast.success('Member checked out successfully')
                  setMemberId('')
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Check Out
              </button>
            </div>
          </div>

          {/* Check-in History */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-white mb-6">Today's Activity</h2>
            <div className="space-y-4">
              {checkIns.map((checkIn) => (
                <div key={checkIn.id} className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-white">{checkIn.member}</p>
                      <p className="text-sm text-slate-400 mt-1">{checkIn.table}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      checkIn.status === 'active'
                        ? 'bg-green-600/10 text-green-500'
                        : 'bg-slate-700 text-slate-300'
                    }`}>
                      {checkIn.status === 'active' ? 'Active' : 'Completed'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <span>In: {checkIn.checkIn}</span>
                    {checkIn.checkOut && <span>Out: {checkIn.checkOut}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
