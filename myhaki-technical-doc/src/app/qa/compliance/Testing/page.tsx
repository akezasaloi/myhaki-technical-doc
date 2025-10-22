export default function TestingPage() {
    return (
      <div className="min-h-screen md:pl-64">
        <main className="max-w-6xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold text-[#621616] mb-4">QA & Testing</h1>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">Test Strategy</h2>
            <p className="text-gray-700 mt-2">
              Testing covers functional flows, API integration, AI model evaluation, performance and security compliance.
            </p>
            <ul className="list-disc pl-6 mt-3 text-gray-700">
              <li>Unit tests: Pytest (backend), Jest (frontend)</li>
              <li>Integration: Postman collections, API contract tests</li>
              <li>E2E: Cypress for user flows</li>
              <li>Performance: k6 / Gatling for load testing</li>
            </ul>
          </section>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">Sample Test Cases</h2>
            <ol className="list-decimal pl-6 text-gray-700 mt-3">
              <li>TC-FUNC-001 — Submit case (applicant) → assigned by AI or LSK</li>
              <li>TC-INT-001 — API flow: create case → call AI filter → create assignment</li>
              <li>TC-SEC-001 — Ensure sensitive fields are encrypted & access controlled</li>
            </ol>
          </section>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">CI Integration</h2>
            <p className="text-gray-700 mt-2">Run unit, integration and lint checks in GitHub Actions before merge and deploy.</p>
          </section>
        </main>
      </div>
    );
  }