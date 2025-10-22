'use client'

import React, { useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { pagesIndex } from './index'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const q = (searchParams?.get('q') || '').trim().toLowerCase()

  const results = useMemo(() => {
    if (!q) return []
    return pagesIndex
      .map((p) => {
        const score =
          (p.title.toLowerCase().includes(q) ? 2 : 0) +
          (p.content.toLowerCase().includes(q) ? 1 : 0)
        return { ...p, score }
      })
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
  }, [q])

  return (
    <main className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-2xl font-semibold mb-4">Search results</h1>

        {!q ? (
          <p className="text-gray-600">Enter a query in the search box and press Enter.</p>
        ) : results.length === 0 ? (
          <p className="text-gray-600">No results for &ldquo;{q}&rdquo;.</p>
        ) : (
          <ul className="space-y-4">
            {results.map((r) => (
              <li key={r.path} className="bg-white border border-gray-100 rounded-md p-4 shadow-sm">
                <Link href={r.path} className="text-lg font-medium text-gray-900">
                  {r.title}
                </Link>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">{r.content}</p>
                <div className="mt-2">
                  <Link href={r.path} className="text-sm text-blue-600 hover:underline">
                    Open page →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}