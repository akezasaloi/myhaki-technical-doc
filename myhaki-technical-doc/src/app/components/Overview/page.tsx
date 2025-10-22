// import React from 'react'

// export default function Page() {
//   return (
//     <main className="p-8">
//       <div className="max-w-3xl">
//         <h1 className="text-2xl font-semibold mb-2">Overview</h1>
//         <p className="text-sm text-gray-600 mb-6">High-level overview placeholder. Summarize the product, goals, and quick links here.</p>

//         <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm mb-4">
//           <h2 className="text-lg font-medium mb-2">What is MyHaki?</h2>
//           <p className="text-gray-700">MyHaki is a technical platform. Replace this paragraph with a product overview, architecture summary, or quick links for readers.</p>
//         </section>

//         <section className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
//           <h3 className="text-md font-medium mb-2">Quick links</h3>
//           <ul className="list-disc list-inside text-gray-700 space-y-1">
//             <li>Getting started guide</li>
//             <li>API reference</li>
//             <li>Developer setup</li>
//           </ul>
//         </section>
//       </div>
//     </main>
//   )
// }

'use client';

export default function BackendOverviewPage() {
  return (
    <div className="min-h-screen bg-white text-[#2b2b2b] px-6 md:px-20 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Product Description</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            MyHaki is a digitized legal aid platform designed to streamline access 
            to free legal aid for pretrial detainees in Kenya. The platform 
            facilitates case submission, AI-assisted filtration and assignment, 
            secure communication, case tracking, and rewards for pro bono 
            services via CPD points.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The system addresses systemic barriers in Kenya's legal aid framework, 
            promotes transparency, reduces prolonged detentions, and ensures 
            compliance with laws like the Legal Aid Act 2016 and Data Protection Act 2019.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold mb-4">Key Stakeholders</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-[#8a3a25] text-xl">👤</span>
              <div>
                <p className="font-semibold text-[#4a1f12]">Applicants</p>
                <p className="text-gray-600 text-sm">
                  Friends/family applying on behalf of detained individuals
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#8a3a25] text-xl">⚖️</span>
              <div>
                <p className="font-semibold text-[#4a1f12]">Lawyers</p>
                <p className="text-gray-600 text-sm">
                  Legal practitioners receiving and managing cases
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#8a3a25] text-xl">🏛️</span>
              <div>
                <p className="font-semibold text-[#4a1f12]">LSK</p>
                <p className="text-gray-600 text-sm">
                  Law Society of Kenya — oversight and administration
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6">
        {[
          { title: "3-Tier", subtitle: "Architecture" },
          { title: "API-Driven", subtitle: "Integration" },
          { title: "AI-Enhanced", subtitle: "Processing" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center bg-gradient-to-r from-[#5b2015] to-[#8a3a25] text-white rounded-2xl p-8 text-center shadow-md"
          >
            <h3 className="text-3xl font-bold mb-1">{item.title}</h3>
            <p className="text-gray-200 text-sm">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
