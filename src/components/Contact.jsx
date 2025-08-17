import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Code, Send, Github } from 'lucide-react'; // Make sure lucide-react is installed: npm install lucide-react

// Data for the "Get in Touch" cards
const contactDetails = [
  {
    icon: <Mail className="w-7 h-7 text-blue-400 transition-all duration-300" />,
    label: 'Email',
    value: 'hb8088@srmist.edu.in',
    bgColor: 'bg-blue-900/20',
    hoverBorderColor: 'hover:border-blue-500', // Specific hover border color for card
    iconHoverBorderColor: 'group-hover:border-blue-300' // Specific hover border color for icon
  },
  {
    icon: <Phone className="w-7 h-7 text-green-400 transition-all duration-300" />,
    label: 'Phone',
    value: '+91 7275059321',
    bgColor: 'bg-green-900/20',
    hoverBorderColor: 'hover:border-green-500',
    iconHoverBorderColor: 'group-hover:border-green-300'
  },
  {
    icon: <MapPin className="w-7 h-7 text-purple-400 transition-all duration-300" />,
    label: 'Location',
    value: 'Chennai, India',
    bgColor: 'bg-purple-900/20',
    hoverBorderColor: 'hover:border-purple-500',
    iconHoverBorderColor: 'group-hover:border-purple-300'
  }
];

// Data for the social media links
const socialLinks = [
  {
    icon: <Linkedin className="w-5 h-5" />,
    href: 'https://www.linkedin.com', // Replace with your actual LinkedIn URL
    label: 'LinkedIn'
  },
  {
    icon: <Github className="w-5 h-5" />,
    href: 'https://www.github.com', // Replace with your actual GitHub URL
    label: 'Code Repository'
  }
];

export default function Contact() {
  return (
    // Main container
    <div className="font-sans flex items-center justify-center py-16  w-full">
      <section id="contact">
        {/* Section Header */}
        <div className="text-center mb-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
            Let's Connect
          </h2>
          <p className="text-lg text-gray-400 max-w-6xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a conversation about technology and innovation.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16 w-full">
          
          {/* Left Column: Contact Info & Socials */}
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-400">Get in Touch</h3>
              <div className="space-y-5">
                {contactDetails.map((detail, index) => (
                  <div 
                    key={index} 
                    className={`group bg-[#242435]/50 border border-[#4a4a6a] rounded-xl p-6 min-w-[280px] flex items-center gap-6 backdrop-blur-sm 
                               transition-all duration-300 ease-in-out transform ${detail.hoverBorderColor} hover:scale-[1.03]`} // Increased scale
                  >
                    <div className={`${detail.bgColor} p-4 rounded-lg group-hover:scale-110 group-hover:rotate-6 
                                     border-2 border-transparent ${detail.iconHoverBorderColor} transition-all duration-300 ease-in-out`}> {/* Icon hover with border */}
                      {detail.icon}
                    </div>
                    <div>
                      {/* Label and Value colors will not change on hover */}
                      <p className="text-gray-300 font-medium">{detail.label}</p>
                      <p className="text-gray-400 text-sm">{detail.value}</p> {/* Changed text-400 to text-gray-400 */}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-400">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group bg-[#242435]/50 border border-[#4a4a6a] p-3 rounded-lg text-gray-300 
                               hover:text-white hover:border-blue-400 transition-all duration-300 
                               hover:shadow-[0_0_15px_rgba(74,144,226,0.8)] hover:scale-105" // Glow effect and scale
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-[#242435]/50 border border-[#4a4a6a] rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300"><path d="M12 2a10 10 0 1 0 10 10c0-2.34-.83-4.51-2.23-6.15"/><path d="m22 2-2.1 3.9a.5.5 0 0 1-.8.2L16 4a2 2 0 0 0-2.5 1.5l-.5 2.5a2 2 0 0 0 1.5 2.5l2.5-.5A2 2 0 0 0 19 7l-2-3"/><path d="M10 14v.01"/></svg>
              <h3 className="text-xl font-bold text-gray-100">Send a Message</h3>
            </div>
            
            <form action="https://formspree.io/f/YOUR_UNIQUE_ID" method="POST" className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-400 mb-2 text-sm font-medium">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Your Name" 
                  required 
                  className="w-full bg-[#2f2f41] border border-[#4a4a6a] text-gray-200 rounded-lg p-3 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300" 
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-400 mb-2 text-sm font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="your.email@example.com" 
                  required 
                  className="w-full bg-[#2f2f41] border border-[#4a4a6a] text-gray-200 rounded-lg p-3 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300" 
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-400 mb-2 text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  placeholder="Tell me about your project or just say hello!" 
                  required 
                  className="w-full bg-[#2f2f41] border border-[#4a4a6a] text-gray-200 rounded-lg p-3 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 resize-none"
                ></textarea>
              </div>
              <div>
                <button 
                  type="submit" 
                  className="w-full flex items-center justify-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg p-3 
                             transition-all duration-300 shadow-lg shadow-blue-500/20 
                             hover:shadow-xl hover:shadow-purple-500/20 hover:translate-y-[-2px] hover:scale-[1.01]" // Added subtle lift and scale
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
