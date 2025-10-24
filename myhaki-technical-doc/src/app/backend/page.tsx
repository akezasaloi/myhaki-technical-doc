import React from 'react'
import { Users, Scale,Check, Leaf, Link, Award, Building2, Smartphone, Database, BellRing, LucideIcon, Code, Server, Bot,Brain, Search, Sparkles,FileText, CheckSquare, BarChart, HardDrive, Shield, Github, Zap, CheckCircle, Upload, Cloud, Globe, GitPullRequest, Box, UploadCloud, Settings, Wifi, AlertTriangle, Lock} from 'lucide-react';
import Image from "next/image";


export default function Page() {
  return (
    <section id="backend-development" className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Backend Development
        </h2>
        <p className="text-lg text-gray-600 mb-12">
            Python-based backend with Django for core logic and FastAPI for AI/ML components
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center mb-6">
                    <div className="w-14 h-14 p-3 rounded-xl flex items-center justify-center bg-green-100">
                        <Leaf size={24} className="text-green-600" /> {/* Using Leaf for Django icon */}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 ml-4">
                        Django Framework
                    </h3>
                </div>
                <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>Core application logic</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>User authentication & management</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>Case management system</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>Django REST Framework APIs</span>
                    </li>
                </ul>
            </div>

    
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center mb-6">
                    <div className="w-14 h-14 p-3 rounded-xl flex items-center justify-center bg-purple-100">
                        <Zap size={24} className="text-purple-600" /> {/* Using Zap for FastAPI/AI icon */}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 ml-4">
                        FastAPI Service
                    </h3>
                </div>
                <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-purple-500 flex-shrink-0 mt-0.5" />
                        <span>AI/ML endpoints</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-purple-500 flex-shrink-0 mt-0.5" />
                        <span>Asynchronous processing</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-purple-500 flex-shrink-0 mt-0.5" />
                        <span>Legal-BERT integration</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Check size={20} className="text-purple-500 flex-shrink-0 mt-0.5" />
                        <span>RAG pipeline processing</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>

<section className="py-16 bg-white">
    <div className="max-w-5xl mx-auto px-6 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Entity Relationship Diagram
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-md border border-gray-200">
             <Image
                src="/images/erd.png" 
                alt="Entity Relationship Diagram"
                width={1200} 
                height={600} 
                className="w-full h-auto object-contain"
            />
        </div>
    </div>
</section>



<section id="erd-legend" className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Core Entities */}
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 p-3 rounded-full flex items-center justify-center bg-blue-100 mb-4">
                    <Users size={24} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Core Entities
                </h3>
                <p className="text-gray-600">
                    Users, Cases, Detainees, Lawyers
                </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 p-3 rounded-full flex items-center justify-center bg-green-100 mb-4">
                    <Link size={24} className="text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Relationships
                </h3>
                <p className="text-gray-600">
                    Case Assignments, User Roles
                </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 p-3 rounded-full flex items-center justify-center bg-purple-100 mb-4">
                    <Award size={24} className="text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Rewards
                </h3>
                <p className="text-gray-600">
                    CPD Points, Performance Tracking
                </p>
            </div>
        </div>
    </div>
</section>

<section id="setup-instructions" className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Setup Instructions
        </h2>
        

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Django Setup
                </h3>
    
                <pre className="p-4 rounded-lg bg-gray-800 text-sm overflow-x-auto font-mono">
                    <code className="text-green-400">
                    
                        <span className="text-gray-400"># Clone repository</span><br />
                        <span className="text-white">git clone https://github.com/myhaki/backend.git</span><br /><br />
                        
                     
                        <span className="text-gray-400"># Install dependencies</span><br />
                        <span className="text-white">pip install -r requirements.txt</span><br /><br />
                        
                    
                        <span className="text-gray-400"># Database setup</span><br />
                        <span className="text-white">python manage.py migrate</span><br /><br />
                
                        <span className="text-gray-400"># Run server</span><br />
                        <span className="text-white">python manage.py runserver</span>
                    </code>
                </pre>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    FastAPI Setup
                </h3>
            
                <pre className="p-4 rounded-lg bg-gray-800 text-sm overflow-x-auto font-mono">
                    <code className="text-green-400">
                    
                        <span className="text-gray-400"># Navigate to AI service</span><br />
                        <span className="text-white">cd ai_service</span><br /><br />
                  
                        <span className="text-gray-400"># Install ML dependencies</span><br />
                        <span className="text-white">pip install -r requirements.txt</span><br /><br />
                    
                        <span className="text-gray-400"># Download models</span><br />
                        <span className="text-white">python download_models.py</span><br /><br />
                   
                        <span className="text-gray-400"># Start FastAPI</span><br />
                        <span className="text-white">uvicorn main:app --reload</span>
                    </code>
                </pre>
            </div>
        </div>
    </div>
    <div className="max-w-4xl mx-auto px-6 py-8 bg-white">

      <h2 className="text-xl font-semibold text-[#86443a] mb-6">External API Integrations</h2>
      <ul className="space-y-3 text-gray-800">
        <li className="flex items-start">
          <span className="inline-block w-1.5 h-1.5 bg-[#86443a] rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <strong>TranslatePlus:</strong> API for language translation (Kiswahili to English)
        </li>
        <li className="flex items-start">
          <span className="inline-block w-1.5 h-1.5 bg-[#86443a] rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <strong>LocationIQ:</strong> API for geocoding police station names to latitude/longitude
        </li>
        <li className="flex items-start">
          <span className="inline-block w-1.5 h-1.5 bg-[#86443a] rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <strong>Agentic AI:</strong> Python microservice using Google ADK/Gemini for case classification and prioritization
        </li>
        <li className="flex items-start">
          <span className="inline-block w-1.5 h-1.5 bg-[#86443a] rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <strong>Celery + Redis:</strong> Automated case assignment based on proximity and lawyer expertise
        </li>
      </ul>
    </div>
    <div className="max-w-4xl mx-auto px-6 py-8 bg-white">

      <h2 className="text-xl font-semibold text-[#86443a] mb-6">References & Further Reading</h2>

      <ul className="space-y-3">
        <li>
          <a href="https://rapidapi.com/nextbaseapp/api/translate-plus1" className="text-blue-600 hover:text-blue-800 underline">
            TranslatePlus API Docs
          </a>
        </li>
        <li>
          <a href="https://locationiq.com/docs" className="text-blue-600 hover:text-blue-800 underline">
            LocationIQ API
          </a>
        </li>
        <li>
          <a href="https://ai.google.dev/gemini" className="text-blue-600 hover:text-blue-800 underline">
            Gemini (Google AI) Docs
          </a>
        </li>
        <li>
          <a href="https://docs.celeryproject.org/en/stable/" className="text-blue-600 hover:text-blue-800 underline">
            Celery & Redis Docs
          </a>
        </li>
        <li>
          <a href="https://github.com/pgvector/pgvector" className="text-blue-600 hover:text-blue-800 underline">
            pgvector for PostgreSQL
          </a>
        </li>
        <li>
          <a href="https://www.djangoproject.com/" className="text-blue-600 hover:text-blue-800 underline">
            MyHaki API Reference
          </a>
        </li>
      </ul>

      {/* Bottom Divider */}
      <hr className="border-t border-gray-200 mt-8" />
    </div>
    
</section>
</section>
  )
}