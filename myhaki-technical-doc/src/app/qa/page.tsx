import React from 'react'
import { Users, Scale,Check, Leaf, Link, Award, Building2, Smartphone, Database, BellRing, LucideIcon, Code, Server, Bot,Brain, Search, Sparkles,FileText, CheckSquare, BarChart, HardDrive, Shield, Github, Zap, CheckCircle, Upload, Cloud, Globe, GitPullRequest, Box, UploadCloud, Settings, Wifi, AlertTriangle, Lock} from 'lucide-react';

export default function Page() {
  return (
   

<section id="testing-strategy" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        
        {/* Section Header */}
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
                Testing Strategy
            </h2>
            <p className="text-lg text-gray-600 mt-2">
                Comprehensive testing approach covering unit tests, integration tests, and AI model validation
            </p>
        </div>

        {/* 1. Unit Testing & Integration Testing (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            
            {/* Unit Testing Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center text-blue-600 mb-6">
                    <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-blue-100 mr-3">
                        <FileText size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Unit Testing</h3>
                </div>
                
                <ul className="space-y-4 text-gray-700">
                    <li className="font-semibold text-gray-900">Django Tests</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Model validation, API endpoint testing, authentication flows</li>
                    </ul>

                    <li className="font-semibold text-gray-900">FastAPI Tests</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>AI endpoint validation, model loading, embedding generation</li>
                    </ul>

                    <li className="font-semibold text-gray-900">Coverage Reports</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Minimum 80% code coverage requirement</li>
                    </ul>
                </ul>
                
                {/* Code Block */}
                <pre className="mt-6 p-3 rounded-lg bg-gray-50 text-xs overflow-x-auto font-mono border border-gray-200">
                    <code className="text-gray-700">
                        <span className="text-gray-500"># Run unit tests</span><br />
                        <span className="text-gray-900">python manage.py test</span><br />
                        <span className="text-gray-900">pytest ai_service/tests/</span>
                    </code>
                </pre>
            </div>

            {/* Integration Testing Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center text-green-600 mb-6">
                    <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-green-100 mr-3">
                        <CheckSquare size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Integration Testing</h3>
                </div>
                
                <ul className="space-y-4 text-gray-700">
                    <li className="font-semibold text-gray-900">End-to-End Flows</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Complete case submission to assignment workflow</li>
                    </ul>

                    <li className="font-semibold text-gray-900">API Integration</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Django-FastAPI communication, external API calls</li>
                    </ul>

                    <li className="font-semibold text-gray-900">Database Tests</li>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Data integrity, migration validation, vector operations</li>
                    </ul>
                </ul>
                
                {/* Code Block */}
                <pre className="mt-6 p-3 rounded-lg bg-gray-50 text-xs overflow-x-auto font-mono border border-gray-200">
                    <code className="text-gray-700">
                        <span className="text-gray-500"># Run integration tests</span><br />
                        <span className="text-gray-900">python manage.py test --tag=integration</span><br />
                        <span className="text-gray-900">docker-compose -f docker-compose.test.yml up</span>
                    </code>
                </pre>
            </div>
        </div>

        {/* 2. AI Model Validation (3 Columns) */}
        <h3 className="text-2xl font-bold text-gray-900 mb-8">
            AI Model Validation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            {/* Performance Metrics Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="flex items-center text-purple-600 mb-4">
                    <BarChart size={20} className="mr-2" />
                    <h4 className="font-semibold text-gray-900">Performance Metrics</h4>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 text-sm">
                    <li>Classification accuracy: grater than 85%</li>
                    <li>Embedding similarity scores</li>
                    <li>Response time benchmarks</li>
                    <li>Memory usage optimization</li>
                </ul>
            </div>

            {/* Data Validation Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="flex items-center text-blue-600 mb-4">
                    <HardDrive size={20} className="mr-2" />
                    <h4 className="font-semibold text-gray-900">Data Validation</h4>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 text-sm">
                    <li>Training data quality checks</li>
                    <li>Embedding consistency tests</li>
                    <li>Source data accuracy</li>
                    <li>RAG retrieval relevance</li>
                </ul>
            </div>

            {/* Safety Testing Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="flex items-center text-green-600 mb-4">
                    <Shield size={20} className="mr-2" />
                    <h4 className="font-semibold text-gray-900">Safety Testing</h4>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 text-sm">
                    <li>Bias detection and mitigation</li>
                    <li>Adversarial attack handling</li>
                    <li>Domain preservation tests</li>
                    <li>Ethical AI compliance</li>
                </ul>
            </div>
        </div>

        {/* 3. Test Automation Pipeline (Dark Block) */}
        <div className="
            bg-gray-900
            rounded-2xl shadow-2xl p-8 text-white
        ">
            <h3 className="text-3xl font-bold mb-8">
                Test Automation Pipeline
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
                
                {/* CI/CD Integration */}
                <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-200">
                        CI/CD Integration
                    </h4>
                    <ul className="space-y-4 text-gray-300">
                        <li className="flex items-start gap-3">
                            <Github size={20} className="text-blue-400 flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-semibold text-white">GitHub Actions</p>
                                <p className="text-sm">Automated testing on every commit</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-semibold text-white">Quality Gates</p>
                                <p className="text-sm">Coverage and performance thresholds</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <Upload size={20} className="text-purple-400 flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-semibold text-white">Automated Deployment</p>
                                <p className="text-sm">Deploy on successful test completion</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Test Configuration */}
                <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-200">
                        Test Configuration
                    </h4>
                    <pre className="p-4 rounded-lg bg-gray-800 text-sm overflow-x-auto font-mono">
                        <code className="text-cyan-400">
                            <span className="text-gray-400"># .github/workflows/test.yml</span><br />
                            <span className="text-white">name: CI/CD Test Suite</span><br />
                            <span className="text-white">on: [push, pull_request]</span><br />
                            <span className="text-white">jobs:</span><br />
                            <span className="text-white ml-2">test:</span><br />
                            <span className="text-white ml-4">runs-on: ubuntu-latest</span><br />
                            <span className="text-white ml-4">steps:</span><br />
                            <span className="text-white ml-6">- uses: actions/checkout@v2</span><br />
                            <span className="text-white ml-6">- run: python manage.py test</span><br />
                            <span className="text-white ml-6">- run: pytest ai_service/</span>
                        </code>
                    </pre>
                </div>
            </div>
        </div>

    </div>
</section>
  )
}