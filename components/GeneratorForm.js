'use client'

import { useState, useEffect } from 'react'
import { isValidIP, generateFileName, generateFileContent, downloadTextFile } from '@/lib/utils'

const PACKAGE_OPTIONS = [
  'Paket 1: LOOPSTREAM | Lengkap Fitur Jadwal Live',
  'Paket 2: LOOPSTREAM | Lengkap Fitur Jadwal Live',
]

export default function GeneratorForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    packageType: PACKAGE_OPTIONS[0],
    customerName: '',
    ipAddress: '',
    expiryDate: '',
  })

  const [errors, setErrors] = useState({})
  const [notification, setNotification] = useState(null)

  // Listen untuk event load dari history
  useEffect(() => {
    const handleLoadHistory = (e) => {
      const data = e.detail
      setFormData({
        packageType: data.packageType,
        customerName: data.customerName,
        ipAddress: data.ipAddress.replace(':5000', ''), // Remove port
        expiryDate: data.expiryDate,
      })
    }

    window.addEventListener('load-history-data', handleLoadHistory)
    return () => window.removeEventListener('load-history-data', handleLoadHistory)
  }, [])

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error saat user mulai ketik
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  // Validasi form
  const validateForm = () => {
    const newErrors = {}

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Nama pemesan wajib diisi'
    }

    if (!formData.ipAddress.trim()) {
      newErrors.ipAddress = 'IP Server wajib diisi'
    } else if (!isValidIP(formData.ipAddress)) {
      newErrors.ipAddress = 'Format IP tidak valid (contoh: 192.168.1.1)'
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Tanggal kadaluarsa wajib diisi'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle generate
  const handleGenerate = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      showNotification('Mohon lengkapi semua field dengan benar', 'error')
      return
    }

    try {
      // Generate file content
      const content = generateFileContent(formData)
      const fileName = generateFileName(formData.customerName)

      // Download file
      downloadTextFile(content, fileName)

      // Simpan ke history via callback
      onSuccess({
        ...formData,
        generatedAt: Date.now(),
      })

      // Reset form
      handleCancel()

      showNotification('File konfigurasi berhasil di-generate!', 'success')
    } catch (error) {
      showNotification('Gagal generate file. Coba lagi.', 'error')
      console.error('Generate error:', error)
    }
  }

  // Handle cancel
  const handleCancel = () => {
    setFormData({
      packageType: PACKAGE_OPTIONS[0],
      customerName: '',
      ipAddress: '',
      expiryDate: '',
    })
    setErrors({})
  }

  // Show notification
  const showNotification = (message, type) => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Notification */}
      {notification && (
        <div className={`mb-4 p-4 rounded-lg ${
          notification.type === 'success'
            ? 'bg-green-900/50 border border-green-700 text-green-100'
            : 'bg-red-900/50 border border-red-700 text-red-100'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Instruksi */}
      <div className="mb-6 p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
        <p className="text-sm text-blue-100">
          <strong>Cara Pakai:</strong> Isi semua field di bawah, lalu klik tombol <strong>Generate LoopStream</strong>.
          File konfigurasi .txt akan otomatis terdownload dan bisa langsung dikirim ke customer.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleGenerate} className="bg-dark-card p-6 rounded-lg border border-dark-border">
        <h2 className="text-2xl font-bold mb-6 text-gray-100">Generate Konfigurasi LoopStream</h2>

        {/* Package Type */}
        <div className="mb-4">
          <label htmlFor="packageType" className="block text-sm font-medium text-gray-300 mb-2">
            Pilih Paket <span className="text-red-500">*</span>
          </label>
          <select
            id="packageType"
            name="packageType"
            value={formData.packageType}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {PACKAGE_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {/* Customer Name */}
        <div className="mb-4">
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-300 mb-2">
            Nama Pemesan <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Contoh: Budi Santoso"
            className={`w-full px-4 py-2 bg-dark-bg border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 ${
              errors.customerName ? 'border-red-500' : 'border-dark-border'
            }`}
          />
          {errors.customerName && (
            <p className="mt-1 text-sm text-red-400">{errors.customerName}</p>
          )}
        </div>

        {/* IP Address */}
        <div className="mb-4">
          <label htmlFor="ipAddress" className="block text-sm font-medium text-gray-300 mb-2">
            IP Server <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="ipAddress"
            name="ipAddress"
            value={formData.ipAddress}
            onChange={handleChange}
            placeholder="Contoh: 192.168.1.100"
            className={`w-full px-4 py-2 bg-dark-bg border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 ${
              errors.ipAddress ? 'border-red-500' : 'border-dark-border'
            }`}
          />
          <p className="mt-1 text-xs text-gray-400">Port 5000 akan ditambahkan otomatis</p>
          {errors.ipAddress && (
            <p className="mt-1 text-sm text-red-400">{errors.ipAddress}</p>
          )}
        </div>

        {/* Expiry Date */}
        <div className="mb-6">
          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-300 mb-2">
            Tanggal Kadaluarsa <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className={`w-full px-4 py-2 bg-dark-bg border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 ${
              errors.expiryDate ? 'border-red-500' : 'border-dark-border'
            }`}
          />
          {errors.expiryDate && (
            <p className="mt-1 text-sm text-red-400">{errors.expiryDate}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Generate LoopStream
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
