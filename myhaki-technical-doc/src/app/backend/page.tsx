import React from 'react'

export default function Page() {
  return (
    <main className="p-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Backend API</h1>
        <p className="text-sm text-gray-600 mb-6">Placeholder for Backend API docs. Add endpoints, authentication, and example requests here.</p>

        <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-2">Example endpoint</h2>
          <pre className="bg-gray-50 p-3 rounded-md text-sm text-gray-800 overflow-auto">
            <code>
{`GET /api/v1/users
Response: 200 OK
[
  { "id": 1, "name": "Alice" },
  { "id": 2, "name": "Bob" }
]`}
            </code>
          </pre>
        </section>
      </div>
    </main>
  )
}