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
            {/* Django Framework Card */}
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

            {/* FastAPI Service Card */}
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
{/* </section> */}

{/* Placeholder for the "Entity Relationship Diagram" Image */}
{/* You mentioned you will place this as an image. This is where it would logically go. */}
<section className="py-16 bg-white">
    <div className="max-w-5xl mx-auto px-6 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Entity Relationship Diagram
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-md border border-gray-200">
             <Image
                src="/images/erd.png" 
                alt="Entity Relationship Diagram"
                width={1200} // Adjust based on your image dimensions
                height={600} // Adjust based on your image dimensions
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

            {/* Relationships */}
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

            {/* Rewards */}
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
        
        {/* Cards Grid: Side-by-side on large screens, stacked on small */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Django Setup Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Django Setup
                </h3>
                {/* Code Block */}
                <pre className="p-4 rounded-lg bg-gray-800 text-sm overflow-x-auto font-mono">
                    <code className="text-green-400">
                        {/* Clone repository */}
                        <span className="text-gray-400"># Clone repository</span><br />
                        <span className="text-white">git clone https://github.com/myhaki/backend.git</span><br /><br />
                        
                        {/* Install dependencies */}
                        <span className="text-gray-400"># Install dependencies</span><br />
                        <span className="text-white">pip install -r requirements.txt</span><br /><br />
                        
                        {/* Database setup */}
                        <span className="text-gray-400"># Database setup</span><br />
                        <span className="text-white">python manage.py migrate</span><br /><br />
                        
                        {/* Run server */}
                        <span className="text-gray-400"># Run server</span><br />
                        <span className="text-white">python manage.py runserver</span>
                    </code>
                </pre>
            </div>

            {/* FastAPI Setup Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    FastAPI Setup
                </h3>
                {/* Code Block */}
                <pre className="p-4 rounded-lg bg-gray-800 text-sm overflow-x-auto font-mono">
                    <code className="text-green-400">
                        {/* Navigate to AI service */}
                        <span className="text-gray-400"># Navigate to AI service</span><br />
                        <span className="text-white">cd ai_service</span><br /><br />
                        
                        {/* Install ML dependencies */}
                        <span className="text-gray-400"># Install ML dependencies</span><br />
                        <span className="text-white">pip install -r requirements.txt</span><br /><br />
                        
                        {/* Download models */}
                        <span className="text-gray-400"># Download models</span><br />
                        <span className="text-white">python download_models.py</span><br /><br />
                        
                        {/* Start FastAPI */}
                        <span className="text-gray-400"># Start FastAPI</span><br />
                        <span className="text-white">uvicorn main:app --reload</span>
                    </code>
                </pre>
            </div>
        </div>
    </div>
</section>
</section>
  )
}