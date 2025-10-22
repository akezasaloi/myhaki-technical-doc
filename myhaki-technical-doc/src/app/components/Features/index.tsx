export default function Features() {
    return (
      <div className="min-h-screen md:pl-64">
        <main className="max-w-5xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold text-[#621616] mb-4">Features</h1>
  
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Case application form with document upload and multilingual support</li>
            <li>AI filtration and urgency scoring (RAG + LLM)</li>
            <li>Lawyer matching — automated and manual with workload balancing</li>
            <li>Secure messaging and notifications</li>
            <li>Case tracking and status updates</li>
            <li>CPD points management for pro bono lawyers</li>
            <li>Admin analytics and audit reporting for LSK</li>
          </ul>
  
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="bg-white border p-4 rounded">
              <h3 className="font-semibold text-[#621616]">Integration</h3>
              <p className="text-sm text-gray-600">TranslatePlus, Supabase/Postgres (pgvector), Gemini LLM</p>
            </div>
  
            <div className="bg-white border p-4 rounded">
              <h3 className="font-semibold text-[#621616]">Security</h3>
              <p className="text-sm text-gray-600">HTTPS, JWT, encryption at rest, rate limiting, audit logs</p>
            </div>
          </div>
        </main>
      </div>
    );
  }