'use client';

import React from 'react';
import {
  LayoutDashboard, Lightbulb, MapPin,
  ChevronLeft, ChevronRight, Users, Scale, Check, Leaf, Link, Award, Building2, Smartphone, Database, BellRing, Code, Server, Bot, Brain, Search, Sparkles, FileText, CheckSquare, BarChart, HardDrive, Shield, Github, Zap, CheckCircle, Upload, Cloud, Globe, GitPullRequest, Box, UploadCloud, Settings, Wifi, AlertTriangle, Lock
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Image from "next/image";

const featureIconMap = {
  'Agentic AI Case Filtration': { Icon: Lightbulb, color: 'text-purple-600', bg: 'bg-purple-100' },
  'Geolocation Matching': { Icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-100' },
  'Secure Android App for Lawyers & Applicants': { Icon: Smartphone, color: 'text-green-600', bg: 'bg-green-100' },
  'LSK Oversight Dashboard': { Icon: LayoutDashboard, color: 'text-orange-600', bg: 'bg-orange-100' },
  'Compliance & Data Protection': { Icon: Shield, color: 'text-red-600', bg: 'bg-red-100' },
  'API-First Architecture': { Icon: Code, color: 'text-gray-600', bg: 'bg-gray-100' },
};

interface MyHakiCardProps {
  title: string;
  description: string;
}

const MyHakiCard: React.FC<MyHakiCardProps> = ({ title, description }) => {
  const featureKey = title as keyof typeof featureIconMap;
  const { Icon, color, bg } = featureIconMap[featureKey] || { Icon: Code, color: 'text-gray-600', bg: 'bg-gray-100' };

  return (
    <div className="flex flex-col p-6 bg-white rounded-xl shadow-md border border-gray-100 h-full">
      <div className={`w-10 h-10 p-2 rounded-lg flex items-center justify-center mb-3 ${bg}`}>
        <Icon size={20} className={color} />
      </div>
      <h3 className="text-lg font-semibold mb-1 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};


interface FeatureCardProps {
  title: string;
  description: string;
  icon: 'Perception' | 'Knowledge' | 'Reasoning' | 'Action';
}

const iconMap: {
  [key in FeatureCardProps['icon']]: {
    Icon: LucideIcon;
    bgClass: string;
    iconClass: string;
  };
} = {
  Perception: {
    Icon: Smartphone,
    bgClass: 'bg-blue-100',
    iconClass: 'text-blue-600',
  },
  Knowledge: {
    Icon: Database,
    bgClass: 'bg-green-100',
    iconClass: 'text-green-600',
  },
  Reasoning: {
    Icon: Zap,
    bgClass: 'bg-purple-100',
    iconClass: 'text-purple-600',
  },
  Action: {
    Icon: BellRing,
    bgClass: 'bg-red-100',
    iconClass: 'text-red-600',
  },
};

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon }) => {
  const { Icon, bgClass, iconClass } = iconMap[icon];

  return (
    <div className="
      flex flex-col p-6 
      bg-white 
      rounded-2xl shadow-xl 
      transition duration-300 ease-in-out 
      hover:shadow-2xl hover:scale-[1.01]
      border border-gray-100
    ">

      <div className={`
        w-14 h-14 p-3 mb-4 
        rounded-xl flex items-center justify-center 
        ${bgClass}
      `}>
        <Icon size={24} className={iconClass} />
      </div>

      <h3 className="
        text-xl font-semibold mb-2 
        text-gray-900
      ">
        {title}
      </h3>

      <p className="
        text-gray-600 
        text-base leading-relaxed
      ">
        {description}
      </p>
    </div>
  );
};


const featureData = [
  {
    title: 'Perception Layer',
    description: 'Collects user input via mobile/web forms including case submissions and user interactions',
    icon: 'Perception' as const,
  },
  {
    title: 'Knowledge Base',
    description: 'Stores historical data, case features, lawyer profiles, and vector embeddings in PostgreSQL',
    icon: 'Knowledge' as const,
  },
  {
    title: 'Reasoning Engine',
    description: 'AI-driven decision making using Legal-BERT, RAG pipelines, and Gemini LLM',
    icon: 'Reasoning' as const,
  },
  {
    title: 'Action Layer',
    description: 'Outputs actions like notifications, assignments, reports, and real-time updates',
    icon: 'Action' as const,
  },
];



export default function OverviewPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <section id="myhaki-intro" className="flex flex-col bg-white text-gray-900">
        <div className="bg-gradient-to-b from-[#5b2015] to-[#8a3a25] text-white py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
              Welcome to MyHaki
            </h1>
            <div className="relative overflow-hidden rounded-xl shadow-2xl bg-gray-900/40 p-6 h-96 flex items-center justify-center">

              <div className="carousel-slide active transition-opacity duration-700 text-center flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale size={36} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Justice. Integrity. Accessibility.</h2>
                <p className="text-lg text-gray-300">A legal aid provision system for underserved pretrial detainees</p>
              </div>


              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-white opacity-100 transition-opacity" data-slide="0"></span>
                <span className="w-2 h-2 rounded-full bg-white opacity-50 transition-opacity hover:opacity-100" data-slide="1"></span>
                <span className="w-2 h-2 rounded-full bg-white opacity-50 transition-opacity hover:opacity-100" data-slide="2"></span>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-12">
              <a
                href="https://my-haki-informational-website.vercel.app/"
                className="bg-white text-[#5b2015] hover:bg-gray-100 font-medium px-6 py-3 rounded-lg transition shadow-md"
              >
                Informational Website
              </a>
              <a
                href="/"
                className="border border-white text-white hover:bg-white hover:text-[#5b2015] font-medium px-6 py-3 rounded-lg transition shadow-md"
              >
                See what's next
              </a>
            </div>
          </div>
        </div>

        <div className="py-12 px-6 border-b border-gray-100">
          <div className="max-w-4xl mx-auto text-center text-xl leading-relaxed text-[#683929]">
            <strong>MyHaki</strong> is an AI-driven case management system,
            connecting lawyers with underserved pretrial detainees, streamlining access to legal aid and
            enabling the Law Society of Kenya to monitor case progress and incentivize lawyers through rewards thereby enhancing access to justice.
          </div>
        </div>

        <div className="py-16 px-6 md:px-16 bg-gray-50 border-b border-gray-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
              Why MyHaki?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <MyHakiCard
                title="Agentic AI Case Filtration"
                description="Classifies, and prioritizes cases (civil/criminal, urgency) for fair assignment."
              />
              <MyHakiCard
                title="Geolocation Matching"
                description="Assigns lawyers based on proximity using LocationIQ and the Haversine formula."
              />
              <MyHakiCard
                title="Secure Android App for Lawyers & Applicants"
                description="Mobile-first onboarding, case tracking, CPD points tracking, and case dashboards."
              />
              <MyHakiCard
                title="LSK Oversight Dashboard"
                description="Next.js-powered web interface for admin, compliance, analytics, and reporting."
              />
              <MyHakiCard
                title="Compliance & Data Protection"
                description="Built on Legal Aid Act 2016 and Kenya Data Protection Act, with encrypted storage and audit trails."
              />
              <MyHakiCard
                title="API-First Architecture"
                description="All features accessible via robust REST APIs (see API Reference)."
              />
            </div>
          </div>
        </div>
      </section>

      <section id="system-overview" className="bg-white text-[#5b2015] px-6 md:px-20 py-16 border-b border-gray-100">

        <div className="max-w-4xl mx-auto text-center mt-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            System Overview
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            MyHaki bridges the gap between applicants, lawyers, and the Law Society
            of Kenya through intelligent case management, AI-assisted case assignment,
            and transparent legal aid workflows that improve access to justice.
          </p>
        </div>
      </section>

      <section id="product-description" className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3  items-start -mt-5">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Product Description
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              MyHaki is a digitized legal aid platform designed to streamline access<br />
              to free legal aid for pretrial detainees in Kenya. The platform<br />
              facilitates case submission, AI-assisted filtration and assignment,<br />
              secure communication, case tracking, and rewards for pro bono services<br />
              via CPD points.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The system addresses systemic barriers in Kenya’s legal aid framework,<br />
              promotes transparency, reduces prolonged detentions, and ensures<br />
              compliance with laws like the Legal Aid Act 2016 and Data Protection<br />
              Act 2019.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-gray-900">
              Key Stakeholders
            </h3>
            <ul className="space-y-5 text-gray-700">
              <li className="flex items-start gap-3">
                <div className="bg-[#5b2015]/10 p-2 rounded-lg">
                  <Users className="text-[#5b2015]" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-[#5b2015]">Applicants</p>
                  <p>Friends/family applying on behalf of detained individuals</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="bg-[#5b2015]/10 p-2 rounded-lg">
                  <Scale className="text-[#5b2015]" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-[#5b2015]">Lawyers</p>
                  <p>Legal practitioners receiving and managing cases</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="bg-[#5b2015]/10 p-2 rounded-lg">
                  <Building2 className="text-[#5b2015]" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-[#5b2015]">LSK</p>
                  <p>Law Society of Kenya — oversight and administration</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 rounded-2xl overflow-hidden shadow-md text-white">
          <div className="bg-gradient-to-r from-[#5b2015] to-[#8a3a25] p-6 text-center">
            <h4 className="text-2xl font-bold mb-1">3-Tier</h4>
            <p className="text-gray-200">Architecture</p>
          </div>
          <div className="bg-gradient-to-r from-[#8a3a25] to-[#a75a3b] p-6 text-center">
            <h4 className="text-2xl font-bold mb-1">API-Driven</h4>
            <p className="text-gray-200">Integration</p>
          </div>
          <div className="bg-gradient-to-r from-[#a75a3b] to-[#c27c56] p-6 text-center">
            <h4 className="text-2xl font-bold mb-1">AI-Enhanced</h4>
            <p className="text-gray-200">Processing</p>
          </div>
        </div>


        <section className="py-16 px-6 md:px-20 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#5b2015] mb-6">
              System Architecture
            </h2>
            <p className="text-gray-700 mb-8">
              Modular, API-driven architecture with 3-tier structure ensuring scalability, security, and maintainability
            </p>
            <div className="overflow-hidden rounded-2xl shadow-md border border-gray-200">
              <Image
                src="/images/architecture.png"
                alt="System architecture diagram"
                width={1600}
                height={800}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>
        <section id="system-layers" className="py-16 mt-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="
                    grid grid-cols-1 gap-8 
                    sm:grid-cols-2 
                    lg:grid-cols-4
                ">
              {featureData.map((feature, index) => (
                <FeatureCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              ))}
            </div>
          </div>
        </section>
        <section id="tech-data-flow" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Technical Blueprint
              </h2>
              <p className="text-lg text-gray-600 mt-2">
                A look at the underlying technologies and operational workflow.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Tech Stack Overview</h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg text-gray-700 mb-2 flex items-center gap-2">
                      <Code size={18} className="text-[#5b2015]" /> Frontend
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
                        Next.js
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
                        Tailwind CSS
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
                        Android Native
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg text-gray-700 mb-2 flex items-center gap-2">
                      <Server size={18} className="text-[#5b2015]" /> Backend
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                        Django
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                        FastAPI
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                        PostgreSQL
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg text-gray-700 mb-2 flex items-center gap-2">
                      <Bot size={18} className="text-[#5b2015]" /> AI/ML
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-purple-100 text-purple-800">
                        Legal-BERT
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-purple-100 text-purple-800">
                        LangChain
                      </span>
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-purple-100 text-purple-800">
                        Gemini 2.5
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Data Flow</h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm bg-[#5b2015]">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Case Submission</p>
                      <p className="text-gray-600 text-sm">Applicant submits case via mobile/web interface</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm bg-[#8a3a25]">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">AI Processing</p>
                      <p className="text-gray-600 text-sm">FastAPI processes with Legal-BERT and RAG</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm bg-[#a75a3b]">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Assignment</p>
                      <p className="text-gray-600 text-sm">Django handles lawyer assignment and notifications</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm bg-[#c27c56]">
                      4
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Updates</p>
                      <p className="text-gray-600 text-sm">Real-time notifications and progress tracking</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>



        <section id="deployment-config" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">

            <h2 className="text-3xl font-bold text-gray-900 mb-12">
              Deployment Strategy
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Frontend Deployment
                </h3>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-blue-500 text-white font-bold text-sm flex items-center justify-center mr-3">1</div>
                    <div>
                      <p className="font-semibold text-gray-900">Build Next.js App</p>
                      <p className="text-gray-600 text-sm">Optimize for production with static generation</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-blue-500 text-white font-bold text-sm flex items-center justify-center mr-3">2</div>
                    <div>
                      <p className="font-semibold text-gray-900">Deploy to Vercel</p>
                      <p className="text-gray-600 text-sm">Automatic deployments from GitHub</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-blue-500 text-white font-bold text-sm flex items-center justify-center mr-3">3</div>
                    <div>
                      <p className="font-semibold text-gray-900">Configure CDN</p>
                      <p className="text-gray-600 text-sm">Global edge network for fast loading</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-blue-500 text-white font-bold text-sm flex items-center justify-center mr-3">4</div>
                    <div>
                      <p className="font-semibold text-gray-900">Mobile App Store</p>
                      <p className="text-gray-600 text-sm">Android apk distribution via Play Store</p>
                    </div>
                  </li>
                </ul>

                <pre className="mt-6 p-3 rounded-lg bg-gray-50 text-xs overflow-x-auto font-mono border border-gray-200">
                  <code className="text-gray-700">
                    <span className="text-gray-500"># Build and deploy</span><br />
                    <span className="text-gray-900">npm run build</span><br />
                    <span className="text-gray-900">vercel --prod</span>
                  </code>
                </pre>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Backend Deployment
                </h3>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-green-500 text-white font-bold text-sm flex items-center justify-center mr-3">1</div>
                    <div>
                      <p className="font-semibold text-gray-900">Containerize Services</p>
                      <p className="text-gray-600 text-sm">Docker images for Django and FastAPI</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-green-500 text-white font-bold text-sm flex items-center justify-center mr-3">2</div>
                    <div>
                      <p className="font-semibold text-gray-900">Push to Registry</p>
                      <p className="text-gray-600 text-sm">Google Container Registry storage</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-green-500 text-white font-bold text-sm flex items-center justify-center mr-3">3</div>
                    <div>
                      <p className="font-semibold text-gray-900">Deploy to Cloud Run</p>
                      <p className="text-gray-600 text-sm">Serverless container deployment</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-green-500 text-white font-bold text-sm flex items-center justify-center mr-3">4</div>
                    <div>
                      <p className="font-semibold text-gray-900">Configure Load Balancer</p>
                      <p className="text-gray-600 text-sm">Traffic distribution and SSL termination</p>
                    </div>
                  </li>
                </ul>

                <pre className="mt-6 p-3 rounded-lg bg-gray-50 text-xs overflow-x-auto font-mono border border-gray-200">
                  <code className="text-gray-700">
                    <span className="text-gray-500"># Deploy to Cloud Run</span><br />
                    <span className="text-gray-900">gcloud run deploy --image gcr.io/project/image</span><br />
                    <span className="text-gray-900">--platform managed --region us-central1</span>
                  </code>
                </pre>
              </div>
            </div>

            <div className="
            bg-gradient-to-r from-[#5b2015] to-[#8a3a25] 
            rounded-2xl shadow-2xl p-8 text-white
        ">
              <h3 className="text-3xl font-bold mb-8">
                Environment Configuration
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">

                <div>
                  <h4 className="text-xl font-semibold mb-3 text-gray-200">
                    Required Environment Variables
                  </h4>
                  <pre className="p-4 rounded-lg bg-gray-900/50 text-sm overflow-x-auto font-mono">
                    <code className="text-green-400">
                      <span className="text-gray-400"># Database</span><br />
                      <span className="text-white">DATABASE_URL=postgresql://...</span><br />
                      <span className="text-white">POSTGRES_VECTOR_URL=postgresql://...</span><br /><br />

                      <span className="text-gray-400"># AI Services</span><br />
                      <span className="text-white">GEMINI_API_KEY=your_key_here</span><br />
                      <span className="text-white">HUGGINGFACE_API_KEY=your_key_here</span><br /><br />

                      <span className="text-gray-400"># Authentication</span><br />
                      <span className="text-white">JWT_SECRET=your_secret_key</span><br />
                      <span className="text-white">DJANGO_SECRET_KEY=your_django_key</span><br /><br />

                      <span className="text-gray-400"># External APIs</span><br />
                      <span className="text-white">TRANSLATEPLUS_API_KEY=your_key</span>
                    </code>
                  </pre>
                </div>

                <div>
                  <h4 className="text-xl ml-20 font-semibold mb-3 text-gray-200">
                    CI/CD Pipeline
                  </h4>
                  <ul className="space-y-4 text-gray-300 ml-20">
                    <li className="flex items-start gap-3">
                      <Github size={20} className="text-blue-400 flex-shrink-0 mt-1 " />
                      <div>
                        <p className="font-semibold text-white">GitHub Actions</p>
                        <p className="text-sm">Automated testing and deployment</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <HardDrive size={20} className="text-green-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-white">Docker Build</p>
                        <p className="text-sm">Containerized application packaging</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Cloud size={20} className="text-purple-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-white">Cloud Deployment</p>
                        <p className="text-sm">Automatic rollout to production</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>
        <section id="security-monitoring" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Security & Monitoring
              </h2>
              <p className="text-lg text-gray-600 mt-2">
                Enterprise-grade security measures and comprehensive monitoring for reliable operations
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center text-red-600 mb-6">
                  <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-red-100 mr-3">
                    <Lock size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Security Measures</h3>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="font-semibold text-gray-900 border-l-4 border-red-500 pl-3">Authentication</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>JWT tokens with refresh mechanism</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-red-500 pl-3">Data Protection</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>End-to-end encryption, GDPR compliance</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-red-500 pl-3">OWASP Compliance</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Top 10 vulnerability mitigation</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-red-500 pl-3">API Security</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Rate limiting, input validation, CORS</li>
                  </ul>
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <div className="flex items-center text-blue-600 mb-6">
                  <div className="w-12 h-12 p-3 rounded-xl flex items-center justify-center bg-blue-100 mr-3">
                    <BarChart size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Monitoring Stack</h3>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="font-semibold text-gray-900 border-l-4 border-blue-500 pl-3">Application Monitoring</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Google Cloud Monitoring, error tracking</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-blue-500 pl-3">Performance Metrics</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Response times, throughput, resource usage</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-blue-500 pl-3">Alerting System</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Real-time notifications for critical issues</li>
                  </ul>

                  <li className="font-semibold text-gray-900 border-l-4 border-blue-500 pl-3">Log Aggregation</li>
                  <ul className="list-disc list-inside space-y-1 ml-7 text-sm">
                    <li>Centralized logging with structured data</li>
                  </ul>
                </ul>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Compliance Framework
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Legal Compliance</h4>

                <ul className="space-y-4 text-gray-700">
                  <li className="border-l-4 border-red-500 pl-3">
                    <p className="font-semibold text-gray-900">Legal Aid Act 2016</p>
                    <p className="text-sm">Compliance with Kenya's legal aid regulations</p>
                  </li>
                  <li className="border-l-4 border-red-500 pl-3">
                    <p className="font-semibold text-gray-900">Data Protection Act 2019</p>
                    <p className="text-sm">Personal data protection and privacy rights</p>
                  </li>
                  <li className="border-l-4 border-red-500 pl-3">
                    <p className="font-semibold text-gray-900">Constitution of Kenya</p>
                    <p className="text-sm">Right to legal representation and fair trial</p>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full text-left">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Technical Standards</h4>

                <ul className="space-y-4 text-gray-700">
                  <li className="border-l-4 border-blue-500 pl-3">
                    <p className="font-semibold text-gray-900">ISO 27001</p>
                    <p className="text-sm">Information security management systems</p>
                  </li>
                  <li className="border-l-4 border-blue-500 pl-3">
                    <p className="font-semibold text-gray-900">GDPR Alignment</p>
                    <p className="text-sm">European data protection standards</p>
                  </li>
                  <li className="border-l-4 border-blue-500 pl-3">
                    <p className="font-semibold text-gray-900">OWASP Top 10</p>
                    <p className="text-sm">Web application security best practices</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </section>
      </section>
    </div>
  );
}