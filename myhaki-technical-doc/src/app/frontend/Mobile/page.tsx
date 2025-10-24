import React from "react";

export default function LawyerOnboardingSection() {
  return (
    <section className="bg-white text-[#490f0f] px-6 py-8 rounded-lg shadow border border-gray-100 max-w-4xl mx-auto mt-12">
          <div className="max-w-6xl mx-auto px-6 py-8 bg-white">
  
      <h1 className="text-xl font-semibold text-[#86443a] mb-6">
        Case Application & Tracking (Android App)
      </h1>

      <ul className="space-y-5 mb-8">
        <li>
          <strong className="text-gray-900">Accessible Case Submission:</strong>
          <p className="mt-1 text-gray-800">
            Detainees and their families submit case applications via the Android app, entering personal details, case descriptions, and supporting documents.
          </p>
        </li>
        <li>
          <strong className="text-gray-900">Eligibility & Verification:</strong>
          <p className="mt-1 text-gray-800">
            The app guides users through basic eligibility checks and captures proof for legal aid.
          </p>
        </li>
        <li>
          <strong className="text-gray-900">Status Updates & Notifications:</strong>
          <p className="mt-1 text-gray-800">
            Users receive real-time notifications for every case event—verification, assignment, in-progress, and resolution.
          </p>
        </li>
        <li>
          <strong className="text-gray-900">Secure Messaging:</strong>
          <p className="mt-1 text-gray-800">
            Communicate directly with assigned lawyers inside the app.
          </p>
        </li>
        <li>
          <strong className="text-gray-900">Low-End Device Support:</strong>
          <p className="mt-1 text-gray-800">
            Optimized for informal settlements and low-income users.
          </p>
        </li>
      </ul>

      <div className="bg-[#5e2b2b] rounded-xl p-4 shadow-lg overflow-hidden">
        <div className="flex justify-center items-center">
          <img
            src="/images/screens.png" 
            alt="Android App Screenshots: Case Submission Flow"
            className="max-w-full h-auto rounded-lg object-contain"
            style={{ maxHeight: '400px' }}
          />
       
        </div>
      </div>
    </div>
      <div>
        <h2 className="text-lg md:text-xl font-bold text-[#490f0f] mb-1">A. Lawyer Onboarding (Android App)</h2>
        <ul className="list-disc pl-6 mb-4 text-base text-gray-900">
          <li>
            <span className="font-semibold">Fields:</span> Practice Number, First Name, Last Name, Email Address, Password
          </li>
        </ul>
      </div>

      <div className="mb-3 font-semibold text-[#490f0f]">API Endpoint:</div>
      <div className="bg-[#611212] text-white rounded-lg px-4 py-2 font-mono text-base mb-4 w-fit max-w-full">
        POST /register-lawyer/
      </div>

      <div className="mb-2 font-semibold text-[#490f0f]">Sample Request (from Swagger):</div>
      <pre className="bg-[#611212] text-white rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
{`{
  "practice_number": "LSK/2025/008989",
  "first_name": "Loice",
  "last_name": "Nekesa",
  "email": "loice.lawyer@example.com",
  "password": "Password123@"
}`}
      </pre>

      <div className="mb-2 font-semibold text-[#490f0f]">Sample Response:</div>
      <pre className="bg-[#611212] text-white rounded-lg p-4 font-mono text-sm mb-6 overflow-x-auto">
{`{
  "practice_number": "LSK/2025/008989",
  "first_name": "Loice",
  "last_name": "Nekesa",
  "email": "loice.lawyer@example.com",
  "verified": true
}`}
      </pre>


      <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12">
        <div className="flex flex-col items-center">
          <img
            src="/images/lawyer-signup.png"
            alt="Lawyer Sign Up Phone"
            className="w-48 h-auto rounded-lg border shadow-lg mb-2"
          />
          <span className="text-xs text-gray-600 mt-1">Lawyer Sign Up</span>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/images/lawyer-signin.png"
            alt="Lawyer Sign In Phone"
            className="w-48 h-auto rounded-lg border shadow-lg mb-2"
          />
          <span className="text-xs text-gray-600 mt-1">Lawyer Sign In</span>
        </div>
      </div>
      <div>
        <h2 className="text-lg md:text-xl font-bold mb-1 text-[#865030]">
          B. Applicant/Detainee Onboarding (Android App)
        </h2>
        <ul className="list-disc pl-6 mb-4 text-base text-black">
          <li>
            <span className="font-semibold">Fields:</span> First Name, Last Name, Email, Password, Role
          </li>
        </ul>
      </div>

      <div className="mb-3 font-semibold text-[#683929]">API Endpoint:</div>
      <div className="bg-[#651a17] text-white rounded-lg px-4 py-2 font-mono text-base mb-4 w-fit max-w-full">
        POST /signup/
      </div>

      <div className="mb-2 font-semibold">Sample Request (from Swagger):</div>
      <pre className="bg-[#651a17] text-white rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
{`{
  "first_name": "Fiona",
  "last_name": "Wesonga",
  "email": "fiona.applicant@example.com",
  "password": "Password123@",
  "role": "applicant"
}`}
      </pre>

      <div className="mb-2 font-semibold">Sample Response:</div>
      <pre className="bg-[#651a17] text-white rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
{`{
  "id": 11,
  "first_name": "Fiona",
  "last_name": "Wesonga",
  "email": "fiona.applicant@example.com",
  "role": "applicant",
  "created_at": "2025-10-01T20:41:01Z"
}`}
      </pre>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12">
        <div className="flex flex-col items-center">
          <img
            src="/images/applicant-signup.png"
            alt="Lawyer Sign Up Phone"
            className="w-48 h-auto rounded-lg border shadow-lg mb-2"
          />
          <span className="text-xs text-gray-600 mt-1">Applicant Sign Up</span>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/images/applicant-signin.png"
            alt="Lawyer Sign In Phone"
            className="w-48 h-auto rounded-lg border shadow-lg mb-2"
          />
          <span className="text-xs text-gray-600 mt-1">Applicant Sign In</span>
        </div>
      </div>
      <h1 className="text-3xl font-light text-gray-700 mb-2 border-b border-gray-200 pb-1">
        Code Standards
      </h1>
      <div>
        <h2 className="text-xl md:text-2xl font-semibold text-[#86443a] mb-2">
          Mobile (Android, Jetpack Compose, Kotlin)
        </h2>
        <ul className="list-disc pl-6 text-base text-gray-900 space-y-3">
          <li>
            <span className="font-bold">Architecture:</span> MVVM, repository pattern, Koin for DI.
          </li>
          <li>
            <span className="font-bold">Naming:</span>
            <ul className="list-disc pl-6 space-y-0.5">
              <li>camelCase for variables and methods</li>
              <li>PascalCase for classes, composables, ViewModels</li>
              <li>SCREAMING_SNAKE_CASE for constants</li>
            </ul>
          </li>
          <li>
            <span className="font-bold">File Structure:</span> Group by feature, separate data/model/viewmodel/ui.
          </li>
          <li>
            <span className="font-bold">Testing:</span> Use JUnit, MockK for unit tests; Compose Test for UI.
          </li>
          <li>
            <span className="font-bold">Dependency Injection:</span> Always inject dependencies via Koin modules.
          </li>
          <li>
            <span className="font-bold">Secure Storage:</span> Use EncryptedSharedPreferences for sensitive data.
          </li>
          <li>
            <span className="font-bold">Accessibility:</span> Use Compose’s accessibility APIs for labels, hints, focus.
          </li>
        </ul>
      </div>
    </section>
  );

  
}
