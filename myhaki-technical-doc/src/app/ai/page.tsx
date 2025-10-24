import React from 'react'
import { Users, Scale,Check, Leaf, Link, Award, Building2, Smartphone, Database, BellRing, LucideIcon, Code, Server, Bot,Brain, Search, Sparkles,FileText, CheckSquare, BarChart, HardDrive, Shield, Github, Zap, CheckCircle, Upload, Cloud, Globe, GitPullRequest, Box, UploadCloud, Settings, Wifi, AlertTriangle, Lock} from 'lucide-react';

export default function Page() {
  return (
    
<section id="ai-integration" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
                AI Integration
            </h2>
            <p className="text-lg text-gray-600 mt-2">
                Advanced AI pipeline leveraging Legal-BERT, RAG, and Gemini LLM for intelligent legal case processing
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-purple-100 mb-4">
                    <Brain size={24} className="text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Legal-BERT
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                    Specialized BERT model for legal text understanding and embeddings generation
                </p>
                <p className="text-purple-500 font-mono text-xs">
                    nlpaueb/legal-bert-base-uncased
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-blue-100 mb-4">
                    <Search size={24} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    RAG Pipeline
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                    Retrieval-Augmented Generation for context-aware case processing
                </p>
                <p className="text-blue-500 font-mono text-xs">
                    LangChain + Vector Search
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-full text-left">
                <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-green-100 mb-4">
                    <Sparkles size={24} className="text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Gemini LLM
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                    Advanced language model for classification and reasoning
                </p>
                <p className="text-green-500 font-mono text-xs">
                    Gemini 2.5 Flash
                </p>
            </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Data Pipeline Architecture
        </h3>

        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="
                w-full h-auto min-h-[250px]
                bg-gray-800 
                rounded-lg p-8 mb-8 
                flex flex-col items-center justify-center
                relative
            ">
                
                
                <div className="flex items-center justify-center w-full max-w-4xl">
                    
                    <div className="bg-orange-500 text-white font-bold py-8 px-12 rounded-lg shadow-md flex-shrink-0 text-2xl">
                    Ingestion
                        
                    </div>
                    
                    <div className="w-8 h-1 bg-gray-400 mx-4 relative">
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-8 border-t-transparent border-b-transparent border-l-gray-400"></div>
                    </div>

                    <div className="bg-orange-500 text-white font-bold py-8 px-10 rounded-lg shadow-md flex-shrink-0 text-2xl">
                    Processing
                    </div>
                    
                    <div className="w-8 h-1 bg-gray-400 mx-4 relative">
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-8 border-t-transparent border-b-transparent border-l-gray-400"></div>
                    </div>

                    <div className="bg-orange-500 text-white font-bold py-8 px-12 rounded-lg shadow-md flex-shrink-0 text-2xl">
                    Delivery
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
                
              
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mb-1">1</div>
                    <p className="font-semibold text-gray-900 text-sm">Collection</p>
                    <p className="text-gray-600 text-xs">Raw case data intake</p>
                </div>
                
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center mb-1">2</div>
                    <p className="font-semibold text-gray-900 text-sm">Cleaning</p>
                    <p className="text-gray-600 text-xs">Data normalization</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center mb-1">3</div>
                    <p className="font-semibold text-gray-900 text-sm">Chunking</p>
                    <p className="text-gray-600 text-xs">Text segmentation</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center mb-1">4</div>
                    <p className="font-semibold text-gray-900 text-sm">Embedding</p>
                    <p className="text-gray-600 text-xs">Vector generation</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center mb-1">5</div>
                    <p className="font-semibold text-gray-900 text-sm">Storage</p>
                    <p className="text-gray-600 text-xs">Vector database</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center mb-1">6</div>
                    <p className="font-semibold text-gray-900 text-sm">Output</p>
                    <p className="text-gray-600 text-xs">Structured results</p>
                </div>
            </div>
        </div>

    </div>

<section id="ai-models-technologies" className="py-20 bg-gray-50"> 
    <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
            AI Models & Technologies
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                    Core Models
                </h3>
                <div className="space-y-6">
                    <div className="border-l-4 border-purple-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">Legal-BERT</h4>
                        <p className="text-gray-600 text-sm">Specialized BERT model trained on legal documents for accurate legal text understanding</p>
                        <p className="text-purple-500 font-mono text-xs mt-1">nlpaueb/legal-bert-base-uncased</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">Sentence Transformers</h4>
                        <p className="text-gray-600 text-sm">Multi-purpose embeddings for query processing and similarity matching</p>
                        <p className="text-green-500 font-mono text-xs mt-1">all-mpnet-base-v2</p>
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">Gemini 2.5 Flash</h4>
                        <p className="text-gray-600 text-sm">Advanced LLM for case classification, urgency prediction, and reasoning</p>
                        <p className="text-blue-500 font-mono text-xs mt-1">google/gemini-2.5-flash</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                    Technology Stack
                </h3>
                <div className="space-y-6">
                    <div className="border-l-4 border-orange-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">LangChain</h4>
                        <p className="text-gray-600 text-sm">Framework for building RAG applications and chaining AI operations</p>
                    </div>
                    <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">pgvector</h4>
                        <p className="text-gray-600 text-sm">PostgreSQL extension for efficient vector similarity search</p>
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4">
                        <h4 className="font-semibold text-lg text-gray-900">Hugging Face</h4>
                        <p className="text-gray-600 text-sm">Model hub and transformers library for AI model integration</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="
            bg-gradient-to-r from-[#5b2015] to-[#8a3a25] 
            rounded-2xl shadow-2xl p-8 text-white
        ">
            <h3 className="text-3xl font-bold mb-8">
                AI Deployment Steps
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                
                <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-200">
                        Model Setup
                    </h4>
                    <pre className="p-4 rounded-lg bg-gray-900/50 text-sm overflow-x-auto font-mono">
                        <code className="text-green-400">
                            <span className="text-gray-400"># Install dependencies</span><br />
                            <span className="text-white">pip install transformers torch</span><br />
                            <span className="text-white">pip install langchain sentence-transformers</span><br /><br />
                            
                            <span className="text-gray-400"># Download AutoModel</span><br />
                            <span className="text-white">python -c "from transformers import AutoModel;</span><br />
                            <span className="text-white ml-24">AutoModel.from_pretrained('nlpaueb/legal-bert-base-uncased')"</span><br /><br />
                            
                            <span className="text-gray-400"># Setup vector database</span><br />
                            <span className="text-white">psql -c "CREATE EXTENSION vector;"</span>
                        </code>
                    </pre>
                </div>

                <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-200">
                        Service Configuration
                    </h4>
                    <pre className="p-4 rounded-lg bg-gray-900/50 text-sm overflow-x-auto font-mono">
                        <code className="text-green-400">
                            <span className="text-gray-400"># Environment variables</span><br />
                            <span className="text-white">GEMINI_API_KEY=your_key_here</span><br />
                            <span className="text-white">POSTGRES_VECTOR_URL=postgresql://...</span><br /><br />
                            
                            <span className="text-gray-400"># Start AI service</span><br />
                            <span className="text-white">uvicorn ai_service.main:app --host 0.0.0.0 --port 8001</span><br /><br />
                            
                            <span className="text-gray-400"># Health check</span><br />
                            <span className="text-white">curl http://localhost:8001/health</span>
                        </code>
                    </pre>
                </div>
            </div>
        </div>

    </div>
</section>
</section>
  )
}