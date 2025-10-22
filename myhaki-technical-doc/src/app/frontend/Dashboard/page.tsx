import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Dashboard (Next.js)</h1>
        <p className="text-sm text-gray-600 mb-6">Placeholder for the Dashboard (Next.js) documentation. Add walkthroughs, routes and component notes here.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-2">Quick start</h2>
          <p className="text-gray-700 mb-4">Steps to run the Dashboard locally:</p>
          <pre className="bg-gray-50 p-3 rounded-md text-sm text-gray-800 overflow-auto">
            <code>
{`# install dependencies
npm install

# run locally
npm run dev`}
            </code>
          </pre>
        </section>
      </div>
    </main>
  )
}