"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#393be7] via-[#3e61e1] to-[#393be7]">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Container */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
        <div className="w-full">
          {/* Logo */}
          <div className={`pt-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="inline-block">
              <h1 className="text-5xl sm:text-6xl font-bold text-white font-script">
                Whiff
              </h1>
              <div className="h-1.5 bg-white rounded-full mt-1"></div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 py-12 lg:py-20 min-h-[calc(100vh-120px)]">
            {/* Left Content */}
            <div className={`flex-1 text-center lg:text-left transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
                Custom
                <br />
                Air Freshener
              </h2>

              <p className="text-xl sm:text-2xl md:text-3xl text-white/90 mb-10 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Turn your favorite photos, logos, or moods into fresh air.
                Custom air fresheners that smell as good as they look
              </p>

              <button className="group relative px-12 py-6 bg-[#c5ffbc] text-[#3e61e1] text-2xl font-bold rounded-full hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95">
                <span className="relative z-10">Customize now</span>
              </button>
            </div>

            {/* Right Image Section */}
            <div className={`flex-1 flex items-center justify-center lg:justify-end transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative w-full max-w-3xl h-[500px] sm:h-[600px] lg:h-[800px] scale-[0.55] sm:scale-75 md:scale-90 lg:scale-110 origin-center lg:origin-right">

                {/* Blue Shape (Behind) */}
                <div className="absolute right-10 lg:right-20 top-0 w-[450px] lg:w-[550px] h-[600px] lg:h-[700px] bg-[#4a6bd9] rounded-[5rem] transform -rotate-6 z-0"></div>

                {/* Green Card (Foreground) */}
                <div className="absolute right-0 top-10 w-[480px] lg:w-[580px] h-[580px] lg:h-[680px] bg-[#c5ffbc] rounded-[4.5rem] transform rotate-3 shadow-2xl z-10 flex flex-col items-center pt-20 relative">

                  {/* Speech Bubble */}
                  <div className="absolute top-10 right-[-30px] bg-white rounded-full px-8 py-4 shadow-lg animate-bounce-slow z-30 transform rotate-6 border-4 border-white">
                    <p className="text-[#3B4FFF] text-lg font-bold whitespace-nowrap leading-tight text-center">
                      Any Photos<br />
                      can be<br />
                      customised !!
                    </p>
                    {/* Arrow */}
                    <svg className="absolute top-full left-1/2 -translate-x-1/2 w-10 h-10 text-[#3B4FFF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2 L12 15 M12 15 L8 11 M12 15 L16 11" />
                    </svg>
                  </div>

                  {/* Product Image */}
                  <div className="relative w-[380px] lg:w-[450px] h-[380px] lg:h-[450px] mt-6">
                    <div className="relative w-full h-full bg-white rounded-[2.5rem] p-3 shadow-xl transform -rotate-2">
                      <div className="w-full h-full rounded-[2.2rem] overflow-hidden relative">
                        <Image
                          src="/landing/hero-image.png"
                          alt="Fresh Paws - Custom Air Freshener"
                          fill
                          className="object-cover"
                          priority
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Outfit:wght@400;600;700;800&display=swap');

        .font-script {
          font-family: 'Pacifico', cursive;
        }

        h2, p, button {
          font-family: 'Outfit', sans-serif;
        }

        /* Animated Background Blobs */
        .blob {
          position: absolute;
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          opacity: 0.15;
          filter: blur(40px);
          animation: morph 20s infinite;
        }

        .blob-1 {
          width: 400px;
          height: 400px;
          background: linear-gradient(45deg, #9ce491, #c5ffbc);
          top: -100px;
          left: -100px;
          animation-delay: 0s;
        }

        .blob-2 {
          width: 500px;
          height: 500px;
          background: linear-gradient(45deg, #3e61e1, #e5fbff);
          bottom: -150px;
          right: -150px;
          animation-delay: 5s;
        }

        .blob-3 {
          width: 350px;
          height: 350px;
          background: linear-gradient(45deg, #9ce491, #e5fbff);
          top: 50%;
          left: 50%;
          animation-delay: 10s;
        }

        @keyframes morph {
          0%, 100% {
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%;
            transform: translate(50px, -50px) rotate(90deg);
          }
          50% {
            border-radius: 50% 60% 30% 70% / 50% 60% 40% 60%;
            transform: translate(-50px, 50px) rotate(180deg);
          }
          75% {
            border-radius: 30% 70% 70% 30% / 60% 40% 60% 40%;
            transform: translate(50px, 50px) rotate(270deg);
          }
        }

        /* Layered shapes floating animation */
        .layer-shape {
          animation: layer-float 6s ease-in-out infinite;
        }

        @keyframes layer-float {
          0%, 100% {
            transform: translateY(0px) rotate(var(--rotation, 0deg));
          }
          50% {
            transform: translateY(-12px) rotate(var(--rotation, 0deg));
          }
        }

        /* Card floating animation */
        .card-bg {
          animation: float-rotate 6s ease-in-out infinite;
        }

        .card-bg-blue {
          animation: float-rotate-reverse 8s ease-in-out infinite;
        }

        @keyframes float-rotate {
          0%, 100% {
            transform: rotate(3deg) translateY(0px);
          }
          50% {
            transform: rotate(5deg) translateY(-10px);
          }
        }

        @keyframes float-rotate-reverse {
          0%, 100% {
            transform: rotate(-12deg) translateY(0px);
          }
          50% {
            transform: rotate(-10deg) translateY(-15px);
          }
        }

        /* Image floating animation */
        .image-float {
          animation: image-float 3s ease-in-out infinite;
        }

        @keyframes image-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        /* Bounce slow animation */
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .blob-1, .blob-2, .blob-3 {
            width: 250px;
            height: 250px;
          }
        }
      `}</style>
    </section>
  );
}
