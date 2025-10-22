'use client';

import Image from 'next/image';

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary text-white py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">MyHaki Technical Documentation</h1>
        <p className="text-xl mb-8">Comprehensive documentation for MyHaki - A digitized legal aid platform streamlining access to free legal aid for pretrial detainees in Kenya</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get Started
          </button>
          <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
            View GitHub
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-white bg-opacity-20 p-6 rounded-lg">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 100 4m-6 8a2 2 0 100-4m6 4a2 2 0 100-4m0 4v2m0-6v6m6-2a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6v6" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Mobile First</h3>
          <p className="text-sm">Android-native app optimized for low-end devices in informal settlements</p>
        </div>

        <div className="bg-white bg-opacity-20 p-6 rounded-lg">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 15a3 3 0 110-6 3 3 0 010 6z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4-4v4h-4zM7 14l-4 4v-4h4z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
          <p className="text-sm">Legal-BERT and RAG pipelines for intelligent case processing</p>
        </div>

        <div className="bg-white bg-opacity-20 p-6 rounded-lg">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 6l-6-6-6 6" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Secure & Compliant</h3>
          <p className="text-sm">OWASP compliant with Data Protection Act 2019 compliance</p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;