import React from 'react';
import { 
    Scale, Smartphone, LayoutDashboard, Shield, Code, Lightbulb, MapPin, 
    ChevronLeft, ChevronRight 
} from 'lucide-react';

// --- Feature Icon Mapping and Card Component ---

// Icon mapping for the "Why MyHaki?" cards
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
    // Safely get icon and color info using the map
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

// --- Main Page Component ---

export default function MyHakiIntroSection() {
    // Note: The carousel functionality (changing slides) typically requires client-side JavaScript 
    // and state management, which is omitted here for a simple static component.
    // The structure mirrors the HTML/Tailwind styling you requested.

    return (
        <section id="myhaki-intro" className="flex flex-col bg-white text-gray-900">
            {/* Carousel/Hero Section */}
            <div className="bg-gradient-to-b from-[#5b2015] to-[#8a3a25] text-white py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
                        Welcome to MyHaki
                    </h1>
                    {/* Carousel Container */}
                    <div className="relative overflow-hidden rounded-xl shadow-2xl bg-gray-900/40 p-6 h-96 flex items-center justify-center">
                        
                        {/* Slide 1 - Active */}
                        <div className="carousel-slide active transition-opacity duration-700 text-center flex flex-col items-center justify-center">
                            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Scale size={36} className="text-white"/>
                            </div>
                            <h2 className="text-3xl font-bold mb-2">Justice. Integrity. Accessibility.</h2>
                            <p className="text-lg text-gray-300">A legal aid provision system for underserved pretrial detainees</p>
                        </div>

                        {/* Slide 2 (Inactive) - Placeholder for LSK Dashboard */}
                        {/* In a functional carousel, this would be conditionally rendered */}

                        {/* Slide 3 (Inactive) - Placeholder for Applicant Onboarding */}
                        {/* In a functional carousel, this would be conditionally rendered */}

                        {/* Carousel Dots */}
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                            <span className="w-2 h-2 rounded-full bg-white opacity-100 transition-opacity" data-slide="0"></span>
                            <span className="w-2 h-2 rounded-full bg-white opacity-50 transition-opacity hover:opacity-100" data-slide="1"></span>
                            <span className="w-2 h-2 rounded-full bg-white opacity-50 transition-opacity hover:opacity-100" data-slide="2"></span>
                        </div>
                    </div>

                    {/* Button Container */}
                    <div className="flex justify-center gap-4 mt-12">
                        <a 
                            href="https://my-haki-informational-website.vercel.app/" 
                            className="bg-white text-[#5b2015] hover:bg-gray-100 font-medium px-6 py-3 rounded-lg transition shadow-md"
                        >
                            Informational Website
                        </a>
                        <a 
                            href="getting-started/" 
                            className="border border-white text-white hover:bg-white hover:text-[#5b2015] font-medium px-6 py-3 rounded-lg transition shadow-md"
                        >
                            See what's next
                        </a>
                    </div>
                </div>
            </div>
            
            {/* Mission Statement Section */}
            <div className="py-12 px-6 border-b border-gray-100">
                <div className="max-w-4xl mx-auto text-center text-xl leading-relaxed text-[#683929]">
                    <strong>MyHaki</strong> is an AI-driven case management system,
                    connecting lawyers with underserved pretrial detainees, streamlining access to legal aid and
                    enabling the Law Society of Kenya to monitor case progress and incentivize lawyers through rewards thereby enhancing access to justice.
                </div>
            </div>

            {/* Why MyHaki? Feature Cards */}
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
    );
}