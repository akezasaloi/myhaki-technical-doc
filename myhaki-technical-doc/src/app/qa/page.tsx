import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">QA Process</h1>
        <p className="text-sm text-gray-600 mb-6">Placeholder for QA Process. Add test strategies, CI steps, and reporting guidelines here.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-2">Testing checklist</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Unit tests in CI</li>
            <li>Integration tests for critical flows</li>
            <li>Manual acceptance criteria</li>
          </ul>
        </section>
      </div>
    </main>
  )
}