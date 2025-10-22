export default function CompliancePage() {
    return (
      <div className="min-h-screen md:pl-64">
        <main className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold text-[#621616] mb-4">Compliance</h1>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">Legal & Data Protection</h2>
            <p className="text-gray-700 mt-2">
              MyHaki is designed with Kenyan law compliance in mind (Legal Aid Act 2016, Data Protection Act 2019). Sensitive
              personal data is minimized, encrypted at rest, and access-logged. RBAC enforces least-privilege across roles.
            </p>
          </section>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">Accessibility</h2>
            <p className="text-gray-700 mt-2">
              UI meets common accessibility practices (alt text, keyboard nav, color contrast). Use Lighthouse to continuously
              monitor accessibility regressions.
            </p>
          </section>
  
          <section className="mb-6">
            <h2 className="text-xl font-semibold">Audit & Reporting</h2>
            <p className="text-gray-700 mt-2">
              LSK admin panels provide compliance reports, case verification logs and tamper-evident audit trails for review.
            </p>
          </section>
        </main>
      </div>
    );
  }