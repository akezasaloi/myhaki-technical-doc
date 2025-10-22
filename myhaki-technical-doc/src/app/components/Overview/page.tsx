import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Overview</h1>
        <p className="text-sm text-gray-600 mb-6">High-level overview placeholder. Summarize the product, goals, and quick links here.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm mb-4">
          <h2 className="text-lg font-medium mb-2">What is MyHaki?</h2>
          <p className="text-gray-700">MyHaki is a technical platform. Replace this paragraph with a product overview, architecture summary, or quick links for readers.</p>
        </section>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h3 className="text-md font-medium mb-2">Quick links</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Getting started guide</li>
            <li>API reference</li>
            <li>Developer setup</li>
          </ul>
        </section>
      </div>
    </main>
  )
}