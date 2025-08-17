import React, { useState } from 'react';
import { Linkedin, Download, MapPin, Mail, Code, Sparkle, Github} from 'lucide-react'; // Importing necessary icons, added Sparkle for AI feature

export default function Hero() {
  const [aiSummary, setAiSummary] = useState('');
  const [showAISummary, setShowAISummary] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [errorAi, setErrorAi] = useState(null);

  
  return (
    // Main container for the hero section
    <section id="hero" className="relative flex items-center justify-center min-h-screen text-white font-sans overflow-hidden">
      {/* Custom CSS for the waving animation */}
      <style>
        {`
        @keyframes wave {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px); /* Adjust the value for desired wave height */
          }
        }
        .animate-wave {
          animation: wave 4s ease-in-out infinite; /* Adjust duration and timing for desired speed and smoothness */
        }
        /* Background blob animations, if you want them to continue */
        @keyframes blob {
          0%, 100% {
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          }
          50% {
            border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
          }
        }
        .animate-blob {
          animation: blob 7s infinite cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        `}
      </style>

      {/* Background radial gradient effect from the image */}
      <div className=""></div>
      {/* Background blob elements (retained from previous versions if you want them) */}
     

      {/* Central Card Container with waving animation */}
      <div className="mb-20 relative z-10 bg-[#242435]/70 border border-[#4a4a6a] rounded-2xl p-8 md:p-12 shadow-xl backdrop-blur-sm max-w-xl mx-4 text-center animate-wave">
        {/* Name with gradient effect */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
            Md Faisal Ahammed
          </span>
        </h1>

        {/* Title */}
        <p className="text-lg md:text-xl text-gray-300 mb-6">
            Machine Learning Engineer
        </p>

        {/* Location and Email */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-gray-400 text-sm mb-8">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>Kushtia, Bangladesh</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            <span>faisal.ahammed.ict.iu@gmail.com</span>
          </div>
        </div>

        {/* Social Links and Download Button */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {/* Social Links */}
          <div className="flex gap-4 mb-4 md:mb-0">
            <a
              href="https://www.linkedin.com" // Replace with actual LinkedIn URL
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="bg-[#3a3a50] p-3 rounded-lg hover:bg-blue-600 transition-colors duration-200"
            >
              <Linkedin className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.github.com" // Replace with actual GitHub/code repository URL
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Code Repository"
              className="bg-[#3a3a50] p-3 rounded-lg hover:bg-gray-600 transition-colors duration-200"
            >
              <Github className="w-6 h-6 text-white" />
            </a>
          </div>

          {/* Download Resume Button */}
          <button
            className="flex items-center gap-2 px-6 py-3 font-semibold text-white 
                       bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg 
                       hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </button>
        </div>

      </div>
    </section>
  );
}
