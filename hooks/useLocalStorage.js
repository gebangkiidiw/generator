'use client'

import { useState, useEffect } from 'react'

/**
 * Custom hook untuk sinkronisasi state dengan localStorage
 * Handle SSR dengan aman (localStorage hanya tersedia di client)
 *
 * @param {string} key - Key untuk localStorage
 * @param {*} initialValue - Nilai default jika localStorage kosong
 * @returns {[*, Function]} - [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  // State untuk menyimpan value
  const [storedValue, setStoredValue] = useState(initialValue)
  const [isClient, setIsClient] = useState(false)

  // Pastikan kode hanya jalan di client-side
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Load data dari localStorage saat component mount
  useEffect(() => {
    if (!isClient) return

    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item))
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error)
    }
  }, [key, isClient])

  // Function untuk update value
  const setValue = (value) => {
    try {
      // Allow value to be a function (sama seperti useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value

      setStoredValue(valueToStore)

      // Simpan ke localStorage jika di client-side
      if (isClient) {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  return [storedValue, setValue]
}
