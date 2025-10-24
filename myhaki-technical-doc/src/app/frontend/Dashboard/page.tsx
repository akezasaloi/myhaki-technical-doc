import React from "react";

export default function LSKAdminDashboard() {
  return (
    <section className="bg-white px-6 py-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-light text-amber-800 mb-6">
     LSK Admin Dashboard (Web)
      </h1>

      {/* Feature List */}
      <ul className="list-disc pl-6 mb-8 space-y-3 text-gray-800">
        <li>
          <strong>Oversight & Case Monitoring:</strong> LSK administrators view all active cases, assignments, and lawyer activities.
        </li>
        <li>
          <strong>Reporting & Analytics:</strong> Monthly reports, dashboards, and charts show case volumes, resolution times, lawyer performance, and assignment metrics.
        </li>
        <li>
          <strong>Reward Management:</strong> Allocate and manage CPD points for lawyer activities.
        </li>
        <li>
          <strong>Compliance & Audit Logging:</strong> Track all actions for regulatory compliance and transparent governance.
        </li>
      </ul>
      <div className="flex flex-col items-center">
          <img
            src="/images/dashboard.png"
            alt="Lawyer Sign Up Phone"
            className="w-500 h-auto rounded-lg border shadow-lg mb-2"
          />
          <span className="text-xl text-gray-600 mt-1">Lsk dashboard</span>
        </div>
        <h1 className="text-3xl font-light text-gray-700 mb-2 border-b border-gray-200 pb-1">
        Code Standards
      </h1>

      {/* Frontend Standards */}
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-semibold text-[#86443a] mb-2">
          Frontend (Next.js, TypeScript, Tailwind, PWA)
        </h2>
        <ul className="list-disc pl-6 text-base text-gray-900 space-y-3">
          <li>
            <span className="font-bold">Components:</span> Always use functional components for consistency and performance.
          </li>
          <li>
            <span className="font-bold">Naming:</span>
            <ul className="list-disc pl-6 space-y-0.5">
              <li>camelCase for variables and functions</li>
              <li>PascalCase for component names</li>
              <li>SCREAMING_SNAKE_CASE for constants</li>
            </ul>
          </li>
          <li>
            <span className="font-bold">Files:</span> One component per file. Group by feature/module for maintainability.
          </li>
          <li>
            <span className="font-bold">Testing:</span> Use Jest and React Testing Library for unit tests; add tests for each new component or logic.
          </li>
          <li>
            <span className="font-bold">Styling:</span> Tailwind CSS only. Avoid inline styles unless absolutely necessary.
          </li>
          <li>
            <span className="font-bold">Accessibility:</span> All UI should meet WCAG AA standards. Use semantic HTML and aria attributes.
          </li>
        </ul>
        <div className="border-b border-gray-200 mt-8" />
      </div>
    </section>
  );
}