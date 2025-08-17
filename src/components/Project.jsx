import React from 'react';
import { Globe, Zap, Building, Github } from 'lucide-react'; // Importing icons for projects and GitHub

export default function Project() {
  const projects = [
    {
      title: 'News Insights: Geo-Temporal Keyword Analysis',
      icon: <Globe className="w-6 h-6 text-blue-400" />,
      iconColorClass: "text-blue-400",
      iconBgColorClass: "bg-blue-900/20",
      hoverBorderColor: "hover:border-blue-500",
      hoverShadowClass: "group-hover:shadow-[0_0_25px_rgba(96,165,250,0.4)]", // blue-400 equivalent with opacity
      hoverTitleColor: "group-hover:text-blue-300",
      description: [
        'Engineered ML-driven news analysis pipeline using OCR, NLP, and Named Entity Recognition to extract and visualize geo-temporal trends from digital newspapers.',
        'Developed full stack web application with React and NestJS to enable interactive geospatial data exploration of automated news insights.'
      ],
      technologies: ['Python', 'Nest.js', 'Appwrite', 'NLP', 'OCR', 'FastAPI'],
      githubLink: 'https://github.com/your-repo-link-1', // Replace with actual GitHub link
      isFeatured: true, // Indicates it's one of the top two cards
    },
    
    {
      title: 'Neural Style Transfer',
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      iconColorClass: "text-purple-400",
      iconBgColorClass: "bg-purple-900/20",
      hoverBorderColor: "hover:border-purple-500",
      hoverShadowClass: "group-hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]", // purple-400 equivalent with opacity
      hoverTitleColor: "group-hover:text-purple-300",
      description: [
        'Created Python library for style transfer on videos by extracting frames from videos and applying style transfer using pre-trained models.',
        'Used pre-trained model from TF Hub based on Fast Style Transfer algorithm by Google in 2018 for real-time video processing.'
      ],
      technologies: ['Python', 'Tensorflow', 'Computer Vision', 'Deep Learning'],
      githubLink: 'https://github.com/your-repo-link-2', // Replace with actual GitHub link
      isFeatured: true, // Indicates it's one of the top two cards
    },
    {
      title: 'Armando IOT',
      icon: <Building className="w-6 h-6 text-emerald-400" />,
      iconColorClass: "text-emerald-400",
      iconBgColorClass: "bg-emerald-900/20",
      hoverBorderColor: "hover:border-emerald-500",
      hoverShadowClass: "group-hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]", // emerald-400 equivalent with opacity
      hoverTitleColor: "group-hover:text-emerald-300",
      description: [
        'Developed backend systems for home automation using MongoDB to store user data, appliance details, and user preferences.',
        'Integrated LLM for controlling devices through natural conversation and implemented facial recognition tool to automate devices based on user preferences.'
      ],
      technologies: ['TypeScript', 'Node.js', 'Express', 'MongoDB', 'LLM', 'Computer Vision'],
      githubLink: 'https://github.com/your-repo-link-3', // Replace with actual GitHub link
      isFeatured: false, // Indicates it's the full-width bottom card
    }
  ];

  const getTagClasses = (tech) => {
    // You can define specific colors for certain technologies if needed
    const defaultClasses = "bg-[#3a3a50] text-gray-300"; // Darker background, lighter text
    return defaultClasses;
  };

  return (
    <section id="project" className="relative flex flex-col items-center justify-center min-h-screen text-white font-sans py-20 px-4 overflow-hidden">
      {/* The FadingCirclesBackground component import and usage have been removed from here as per your request. */}

      {/* Section Header */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
          Featured Projects
        </h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto">
          A showcase of my technical projects spanning AI/ML, full-stack development, and innovative
          solutions that demonstrate my expertise and passion for technology.
        </p>
      </div>

      {/* Projects Grid Container */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`group bg-[#242435]/70 border border-[#4a4a6a] rounded-2xl p-6 shadow-xl backdrop-blur-sm flex flex-col relative
              transition-all duration-300 ease-in-out transform
              hover:scale-[1.02] ${project.hoverBorderColor} ${project.hoverShadowClass}
              ${!project.isFeatured ? 'lg:col-span-2' : ''}`} // Make the last project full width
          >
            <div className="flex items-start justify-between gap-4 mb-6"> {/* Added justify-between to push icon to the right */}
              <div className="flex items-start gap-4 flex-grow"> {/* Added flex-grow to title container */}
                <div className={`p-3 rounded-lg ${project.iconBgColorClass} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ease-in-out`}>
                  {/* Clone the icon and apply its specific color class */}
                  {React.cloneElement(project.icon, { className: `${project.iconColorClass} w-6 h-6` })}
                </div>
                <h3 className={`text-xl font-bold text-gray-100 mt-0 ${project.hoverTitleColor} transition-colors duration-300`}>{project.title}</h3>
              </div>
              
              {project.isFeatured && ( // Show GitHub icon only for featured projects (top two)
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
                  className="flex-shrink-0 text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110" // Added flex-shrink-0
                >
                  <Github className="w-6 h-6" />
                </a>
              )}
            </div>

            <ul className="list-disc list-inside text-gray-300 text-sm space-y-2 mb-6 flex-grow group-hover:text-gray-200 transition-colors duration-300">
              {project.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-auto">
              {project.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className={`${getTagClasses(tech)} px-4 py-2 rounded-lg text-sm font-medium group-hover:text-white transition-colors duration-300`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
