'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus, CreditCard, Download } from 'lucide-react'

export default function PaymentsPage() {
  const router = useRouter()

  const payments = [
    { id: 1, member: 'Roni Pratama', amount: 600000, method: 'Transfer', date: '2024-01-20', status: 'completed', receipt: 'RCP-20240120-001' },
    { id: 2, member: 'Siti Nurhaliza', amount: 1000000, method: 'Cash', date: '2024-01-19', status: 'completed', receipt: 'RCP-20240119-002' },
    { id: 3, member: 'Budi Santoso', amount: 300000, method: 'QRIS', date: '2024-01-18', status: 'pending', receipt: 'RCP-20240118-003' },
    { id: 4, member: 'Dewi Lestari', amount: 1000000, method: 'Card', date: '2024-01-18', status: 'completed', receipt: 'RCP-20240118-004' },
  ]

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount)
  }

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
              <h1 className="text-2xl font-bold text-white">Payments</h1>
              <p className="text-slate-400 text-sm">Manage member payments</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
            <Plus className="w-4 h-4" />
            Add Payment
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <p className="text-slate-400 text-sm font-medium">Total Revenue</p>
            <p className="text-2xl font-bold text-white mt-2">{formatCurrency(totalRevenue)}</p>
            <p className="text-xs text-green-500 mt-2">Completed payments</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <p className="text-slate-400 text-sm font-medium">Completed</p>
            <p className="text-2xl font-bold text-white mt-2">{payments.filter(p => p.status === 'completed').length}</p>
            <p className="text-xs text-slate-500 mt-2">Successful transactions</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <p className="text-slate-400 text-sm font-medium">Pending</p>
            <p className="text-2xl font-bold text-white mt-2">{payments.filter(p => p.status === 'pending').length}</p>
            <p className="text-xs text-yellow-500 mt-2">Awaiting confirmation</p>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-800 bg-slate-800/50">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Member</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Method</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Receipt</th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6 text-sm font-medium text-white">{payment.member}</td>
                    <td className="py-4 px-6 text-sm text-white font-semibold">{formatCurrency(payment.amount)}</td>
                    <td className="py-4 px-6 text-sm text-slate-300">{payment.method}</td>
                    <td className="py-4 px-6 text-sm text-slate-400">{payment.date}</td>
                    <td className="py-4 px-6 text-sm">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        payment.status === 'completed'
                          ? 'bg-green-600/10 text-green-500'
                          : 'bg-yellow-600/10 text-yellow-500'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-400 font-mono">{payment.receipt}</td>
                    <td className="py-4 px-6 text-sm">
                      <button className="p-2 hover:bg-slate-800 rounded transition-colors">
                        <Download className="w-4 h-4 text-slate-400 hover:text-white" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
