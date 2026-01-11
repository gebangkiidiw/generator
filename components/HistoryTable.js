'use client'

import { formatTimestamp, formatDate } from '@/lib/utils'

export default function HistoryTable({ history, onRegenerate }) {
  if (history.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-8">
        <div className="bg-dark-card p-6 rounded-lg border border-dark-border text-center">
          <p className="text-gray-400">Belum ada riwayat generate. Generate file pertama kamu sekarang!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <h3 className="text-xl font-bold mb-4 text-gray-100">Riwayat Generate</h3>

      <div className="bg-dark-card rounded-lg border border-dark-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-dark-bg border-b border-dark-border">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Paket
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  IP Address
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Expired
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Generated At
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {history.map((item, index) => (
                <tr key={index} className="hover:bg-dark-bg/50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-300">
                    {item.packageType.split(':')[0]}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-100 font-medium">
                    {item.customerName}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-300 font-mono">
                    {item.ipAddress}:5000
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-300">
                    {formatDate(item.expiryDate)}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">
                    {formatTimestamp(item.generatedAt)}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => onRegenerate(item)}
                      className="text-red-400 hover:text-red-300 font-medium transition-colors"
                    >
                      Generate Lagi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Riwayat disimpan di browser kamu (localStorage). Data akan hilang jika cache dibersihkan.
      </p>
    </div>
  )
}
