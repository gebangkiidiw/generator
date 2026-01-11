'use client'

import { useEffect, useRef } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import GeneratorForm from '@/components/GeneratorForm'
import HistoryTable from '@/components/HistoryTable'

export default function Home() {
  // State untuk history (max 50 entries)
  const [history, setHistory] = useLocalStorage('loopstream-history', [])
  const formRef = useRef(null)

  // Handle success generate
  const handleGenerateSuccess = (data) => {
    setHistory(prev => {
      const newHistory = [data, ...prev]
      // Limit ke 50 entries terakhir
      return newHistory.slice(0, 50)
    })
  }

  // Handle regenerate dari history
  const handleRegenerate = (data) => {
    // Trigger custom event untuk load data ke form
    window.dispatchEvent(new CustomEvent('load-history-data', { detail: data }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-100 mb-2">
            LoopStream Generator
          </h1>
          <p className="text-gray-400">
            Generate file konfigurasi IPTV LoopStream dengan cepat dan mudah
          </p>
        </div>

        {/* Form Generator */}
        <div ref={formRef}>
          <GeneratorForm onSuccess={handleGenerateSuccess} />
        </div>

        {/* History Table */}
        <HistoryTable history={history} onRegenerate={handleRegenerate} />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>LoopStream Generator v1.0 • Made with ❤️ for IPTV Admins</p>
        </footer>
      </div>
    </main>
  )
}
