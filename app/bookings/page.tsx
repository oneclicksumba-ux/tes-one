'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus, Calendar } from 'lucide-react'

export default function BookingsPage() {
  const router = useRouter()

  const bookings = [
    { id: 1, member: 'Roni Pratama', table: 'Table 1', date: '2024-01-20', time: '19:00 - 21:00', status: 'confirmed' },
    { id: 2, member: 'Siti Nurhaliza', table: 'Table 4', date: '2024-01-20', time: '20:00 - 22:00', status: 'confirmed' },
    { id: 3, member: 'Budi Santoso', table: 'Table 2', date: '2024-01-21', time: '18:00 - 20:00', status: 'confirmed' },
    { id: 4, member: 'Dewi Lestari', table: 'Table 5', date: '2024-01-21', time: '19:00 - 21:00', status: 'completed' },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.back()} className="p-2 hover:bg-slate-800 rounded-lg">
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Bookings</h1>
              <p className="text-slate-400 text-sm">Manage table bookings</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
            <Plus className="w-4 h-4" />
            New Booking
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white">{booking.member}</h3>
                  <div className="flex items-center gap-4 mt-2 text-slate-400 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {booking.date}
                    </div>
                    <span>{booking.time}</span>
                    <span>→ {booking.table}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  booking.status === 'confirmed'
                    ? 'bg-blue-600/10 text-blue-500'
                    : 'bg-green-600/10 text-green-500'
                }`}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
