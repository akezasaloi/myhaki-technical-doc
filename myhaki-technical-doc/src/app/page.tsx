import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Home</h1>
        <p className="text-sm text-gray-600 mb-6">This is the Home placeholder page for MyHaki Docs. Replace with your dashboard or landing content.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-2">Welcome</h2>
          <p className="text-gray-700">
            Welcome to the MyHaki documentation site. Use this page as the main entry point. Replace this content with your real homepage components.
          </p>
        </section>
      </div>
    </main>
  )
}