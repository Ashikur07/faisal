import React, { useState, useEffect } from 'react';
import { Home, User, Zap, Briefcase, Mail, Settings, Trophy } from 'lucide-react';

export default function Navbar() {

  const navLinks = [
    { name: 'Home', icon: <Home className="w-5 h-5" />, target: 'hero' },
    { name: 'About', icon: <User className="w-5 h-5" />, target: 'about' },
    { name: 'Skills', icon: <Zap className="w-5 h-5" />, target: 'skill' },
    { name: 'Experience', icon: <Briefcase className="w-5 h-5" />, target: 'experience' },
    { name: 'Projects', icon: <Settings className="w-5 h-5" />, target: 'project' },
    { name: 'Achievements', icon: <Trophy className="w-5 h-5" />, target: 'achievements' },
    { name: 'Contact', icon: <Mail className="w-5 h-5" />, target: 'contact' },
  ];

  // Smooth scrolling function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100; // 100px offset for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  const handleScroll = () => {
    // Navbar visibility logic
    if (window.scrollY > lastScrollY && window.scrollY > 50) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(window.scrollY);

    // Active section tracking
    const sections = ['hero', 'about', 'skill', 'experience', 'project', 'achievements', 'contact'];
    const scrollPosition = window.scrollY + 150; // offset for navbar

    for (let i = sections.length - 1; i >= 0; i--) {
      const element = document.getElementById(sections[i]);
      if (element && scrollPosition >= element.offsetTop) {
        setActiveSection(sections[i]);
        break;
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav 
      className={`fixed left-1/2 transform -translate-x-1/2 z-50 
                 transition-all duration-300 ease-in-out 
                 ${isVisible ? 'top-4 opacity-100' : '-top-16 opacity-0'}`}

    >
      <div className="bg-[#242435] border border-[#4a4a6a] rounded-full px-6 py-3 shadow-xl backdrop-blur-md flex items-center justify-center space-x-6 md:space-x-8">{/* background opacity ঠিক করা হয়েছে */}
        {navLinks.map((link, index) => (
          <div key={index} className="relative group">
            <button
              onClick={() => scrollToSection(link.target)}
              aria-label={link.name}
              className={`transition-all duration-200 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#cbb6f9]/50 ${
                activeSection === link.target 
                  ? 'text-[#cbb6f9] bg-[#3a3a50]/50 scale-110' 
                  : 'text-gray-300 hover:text-[#cbb6f9] hover:bg-[#3a3a50]/50 hover:scale-105'
              }`}
            >
              {link.icon}
            </button>
            {/* Tooltip */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 bg-[#242435] text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border border-[#4a4a6a]">
              {link.name}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
