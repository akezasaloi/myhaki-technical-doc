'use client'

import React, { useState } from 'react'
import Image from 'next/image'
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
    // navigate to /search?q=...
    router.push(`/search?q=${encodeURIComponent(q)}`)
    // keep the input (optional: clear)
  }

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md overflow-hidden flex items-center justify-center bg-white">
              <Image src="/images/myhaki-red-logo.png" alt="MyHaki" width={28} height={28} className="object-contain" />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-900 leading-none">MyHaki Docs</p>
              <p className="text-xs text-gray-500">Technical Documentation</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Show header search ONLY when the sidebar is collapsed */}
            {collapsed ? (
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
            ) : null}

            <button aria-label="notifications" className="p-2 rounded-md hover:bg-gray-50">
              <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5" />
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M13.73 21a2 2 0 01-3.46 0" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}