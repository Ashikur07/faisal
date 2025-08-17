import React from 'react';
import { GraduationCap, FileText, CalendarDays, MapPin, Download, Eye, Star, Sparkles } from 'lucide-react';

// AboutMe component er definition
export default function AboutMe() {
  return (
    // Main container ja puro section-take dhore rakhe
    <div className="bg-[#1a1a2e] w-full py-20 font-sans text-gray-300">
      <section id="about" className="max-w-6xl mx-auto px-4">
        
        {/* Section er Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
            About Me
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Passionate AI/ML Engineer and Full Stack Developer with expertise in building intelligent systems and scalable web applications. Currently pursuing Computer Science Engineering with a focus on cutting-edge technologies.
          </p>
        </div>

        {/* Dui-column grid layout */}
        {/* Changed items-start to items-stretch to make grid items equal height */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Bam Diker Card: Education */}
          {/* Added h-full to ensure it fills the grid item's height */}
          <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-blue-400">Education</h3>
            </div>
            
            {/* Card e hover effect add kora hoyeche */}
            {/* Added flex-grow to make the card itself expand */}
            <div className="bg-[#242435]/50 border border-[#4a4a6a] rounded-2xl p-6 backdrop-blur-sm h-full flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/50 flex-grow">
              <div> {/* Wrapper div for top content */}
                <div className="flex justify-between items-start">
                  {/* Text boro kora hoyeche */}
                  <h4 className="text-xl font-bold text-gray-100 pr-4">
                    Bachelor of Technology in Computer Science and Engineering
                  </h4>
                  <div className="bg-gray-700/50 border border-gray-600 text-gray-200 text-sm font-semibold px-3 py-1 flex-shrink-0 rounded-xl flex flex-col items-center justify-center"> {/* Adjusted padding and alignment */}
                    <h1 className='text-xl'>8.8 </h1>
                    <p className="text-xs">CGPA</p>
                  </div>
                </div>
                {/* Text boro kora hoyeche */}
                <p className="text-blue-400 my-3 font-medium text-base">SRM Institute of Science and Technology</p>
              </div>
              {/* Text boro kora hoyeche */}
              <div className="flex items-center text-gray-400 text-base gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  <span>Sep 2022 – May 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Chennai, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dan Diker Card: Resume (Glowing Border Effect সহ) */}
          {/* Added h-full to ensure it fills the grid item's height */}
          <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-purple-400" />
              <h3 className="text-xl font-bold text-purple-400">Resume</h3>
            </div>

            {/* Glowing border er wrapper div e hover effect add kora hoyeche */}
            {/* Added flex-grow to make the card itself expand */}
            <div className="relative p-px rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 group hover:from-blue-400 hover:to-purple-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/50 flex-grow">
              <div className="relative bg-[#1f1f30] rounded-[15px] p-6 backdrop-blur-sm h-full flex flex-col justify-between"> {/* Added flex-col justify-between for content distribution */}
                {/* Corner e thaka icons */}
                <Star className="absolute top-4 right-4 w-5 h-5 text-yellow-400/50 group-hover:text-yellow-400/80 transition-colors duration-300" />
                <Sparkles className="absolute bottom-4 left-4 w-6 h-6 text-blue-400/40 group-hover:text-blue-400/70 transition-colors duration-300" />

                <div className="flex items-center gap-5">
                  <div className="bg-blue-900/30 p-4 rounded-lg border border-blue-700/50">
                    <FileText size={28} className="text-blue-300" />
                  </div>
                  <div>
                    {/* Text boro kora hoyeche */}
                    <h4 className="text-xl font-bold text-gray-100">Resume / CV</h4>
                    <p className="text-gray-400 text-base">Download my professional resume</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  {/* Download Button */}
                  <a 
                    href="#" // Ekhane resume er link dite hobe
                    className="flex-1 flex items-center justify-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg p-3 transition-all duration-300 transform hover:scale-105"
                  >
                    <Download size={18} />
                    Download
                  </a>
                  {/* View Button */}
                  <a 
                    href="#" // Ekhane resume er link dite hobe
                    className="p-3 bg-[#242435]/70 border border-[#4a4a6a] rounded-full text-gray-300 hover:bg-gray-700 hover:border-gray-500 transition-all duration-300"
                    aria-label="View Resume"
                  >
                    <Eye size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
