"use client";
import React, { useState, useEffect } from 'react';
import { ExternalLink, ChevronRight } from 'lucide-react';




const slidesData = [
  {
    title: "Justice. Integrity. Accessibility.",
    text: "A legal aid provision system for underserved pretrial detainees",
    imgAlt: "MyHaki Logo",
    imgUrl: "/images/myhaki-red-logo.png",
    isLogo: true,
  },
  {
    title: "Empowering LSK Case Management. Pro Bono Tracking. Analytics.",
    imgAlt: "LSK Dashboard (Deployment Diagram)",
    imgUrl: "/images/deployment-diagram.png",
    isLogo: false,
  },
  {
    title: "Accessible Onboarding for All",
    imgAlt: "Applicant Onboarding (First Pages)",
    imgUrl: "/images/applicant-signup.png",
    isLogo: false,
  },
];


const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slidesData.length;

 
  // @ts-ignore
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "https://placehold.co/100x100/CCCCCC/000000?text=IMG+ERROR";
  };

  // @ts-ignore
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % totalSlides);
    }, 5000); 

    return () => clearInterval(interval);
  }, [totalSlides]);

//   @ts-ignore
  const CarouselSlide = ({ slide, index }) => (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ease-in-out p-6 md:p-10 flex flex-col items-center justify-center text-center ${
        index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
      }`}
      aria-hidden={index !== currentSlide}
    >
      <img
        src={slide.imgUrl}
        alt={slide.imgAlt}
        className={`mb-16 rounded-lg -mt-12 shadow-lg transition-transform duration-700 ease-in-out object-contain ${
          slide.isLogo ? 'w-54 h-54 md:w-72 md:h-82' : 'w-full  max-w-sm md:max-w-xl h-[400px]'
        } ${index === currentSlide ? 'scale-100' : 'scale-90'}`}
        style={{ objectFit: 'contain' }}
        onError={handleImageError}
      />
      <h2 className=" md:text-2xl -mt-15 font-extrabold text-gray-800 mb-2  tracking-tight">
        {slide.title}
      </h2>
      <p className="text-[10px] md:text-lg text-gray-600 max-w-lg">
        {slide.text}
      </p>
    </div>
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `:root { --color-myhaki-brown: #683929; }` }} />
      <div className="min-h-screen  bg-gray-50 flex flex-col items-center p-4 md:p-8 font-sans">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 mt-4 text-center">
          Welcome to MyHaki
        </h2>

        <div
          id="myhaki-hero-slideshow"
          className="relative w-full max-w-3xl h-136 md:h-[480px] bg-white rounded-2xl shadow-2xl overflow-hidden mb-12 border-4 border-gray-100"
        >
          {slidesData.map((slide, index) => (
            <CarouselSlide key={index} slide={slide} index={index} />
          ))}

          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2">
            {slidesData.map((_, index) => (
              <span
                key={index}
                className={`carousel-dot w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-myhaki-brown-500 scale-125 ring-2 ring-white shadow-md'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                style={{ backgroundColor: index === currentSlide ? 'var(--color-myhaki-brown)' : undefined }}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                role="button"
              ></span>
            ))}
          </div>
        </div>
        <div className="text-center px-4 max-w-3xl">
          <strong
            className="block text-xl md:text-1xl leading-relaxed"
            style={{ color: 'var(--color-myhaki-brown)' }}
          >
            MyHaki is an AI-driven case management system,
            <br className="hidden sm:block" />
            connecting lawyers with underserved pretrial detainees, streamlining access to legal aid and
            <br className="hidden sm:block" />
            enabling the Law Society of Kenya to monitor case progress and incentivize lawyers through rewards thereby enhancing access to justice.
          </strong>
        </div>
      </div>
    </>
  );
};

export default App;







