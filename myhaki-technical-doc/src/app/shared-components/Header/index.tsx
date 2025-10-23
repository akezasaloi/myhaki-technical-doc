'use client'

import React, { useState } from 'react'
import { IoNotifications } from 'react-icons/io5'
import { useRouter } from 'next/navigation'
import { useSidebar } from '@/app/context/SidebarContext'

export default function Header() {
  const { collapsed } = useSidebar()
  const [localQuery, setLocalQuery] = useState('')
  const router = useRouter()

  const onSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const q = localQuery.trim()
    if (!q) return
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <p className="text-lg font-semibold text-gray-900 leading-none">MyHaki Documentation</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {collapsed ? (
              <>
                <form onSubmit={onSubmit} className="flex items-center">
                  <div className="flex items-center bg-gray-50 border border-gray-200 rounded-md px-3 py-1 text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                      <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18A7.5 7.5 0 1010.5 3a7.5 7.5 0 000 15z" />
                    </svg>

                    <input
                      aria-label="Search site"
                      placeholder="Search documentation..."
                      value={localQuery}
                      onChange={(e) => setLocalQuery(e.target.value)}
                      className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400"
                      style={{ width: 320 }}
                    />
                  </div>
                </form>
                <button aria-label="notifications" className={`p-1 rounded-md hover:bg-gray-50`}>
                  <IoNotifications size={18} />
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}