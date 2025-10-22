import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">AI System</h1>
        <p className="text-sm text-gray-600 mb-6">Placeholder for AI System documentation. Add model details, inference flow and performance notes here.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-2">Model overview</h2>
          <p className="text-gray-700">High-level architecture, inputs/outputs and any operational considerations (latency, batching, monitoring).</p>
        </section>
      </div>
    </main>
  )
}