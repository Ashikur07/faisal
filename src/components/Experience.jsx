import React from 'react';
import { Briefcase, Calendar, MapPin, Award, GitPullRequest } from 'lucide-react'; // Importing relevant icons

// Data for the experience entries
const experiences = [
  {
    title: 'AI/ML Engineer',
    company: 'Echelon AI',
    duration: 'Oct 2024 - Present',
    location: 'California, USA',
    type: 'Full-time - Intern',
    description: [
      'Developed a multifunctional AI agent using chain-of-thought methodology, enabling dynamic interaction across cloud services for comprehensive querying, decision-making, and automated task execution.',
      'Optimized serverless architecture using AWS Lambda, RDS Aurora, and Langsmith, reducing system latency by 80% and implementing an automated GitHub Actions evaluation engine for continuous performance tracking.'
    ],
    icon: <Briefcase className="w-5 h-5 text-gray-400" />,
    iconInitialColor: "text-gray-400", // Initial icon color for consistent styling
    // New hover properties
    cardHoverBorder: 'hover:border-blue-500',
    cardHoverShadow: 'group-hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]', // Blue-400 equivalent with opacity
    iconHoverBorder: 'group-hover:border-blue-300',
    titleHoverColor: 'group-hover:text-blue-300',
    descriptionHoverColor: 'group-hover:text-gray-200',
    typeTagHoverColor: 'group-hover:text-blue-100'
  },
  {
    title: 'AI/ML Intern',
    company: 'TrainingMug',
    duration: 'Jul 2024 - Oct 2024',
    location: 'Hyderabad, India',
    type: 'Internship',
    description: [
      'Deployed face, voice recognition, and plagiarism check models for AI-based interviews.',
      'Built pipelines for generating analysis reports and deployed systems on Azure.'
    ],
    icon: <Briefcase className="w-5 h-5 text-gray-400" />,
    iconInitialColor: "text-gray-400",
    // New hover properties
    cardHoverBorder: 'hover:border-purple-500',
    cardHoverShadow: 'group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]', // Purple-400 equivalent with opacity
    iconHoverBorder: 'group-hover:border-purple-300',
    titleHoverColor: 'group-hover:text-purple-300',
    descriptionHoverColor: 'group-hover:text-gray-200',
    typeTagHoverColor: 'group-hover:text-purple-100'
  },
  {
    title: 'Research Intern',
    company: 'National Institute of Technology Trichy',
    duration: 'May 2024 - Jul 2024',
    location: 'Tiruchirappalli, India',
    type: 'Research',
    description: [
      'Developed HMM model for pose estimation to monitor infant motor skill development using the FIDIP methodology.',
      'Created workflow to estimate movement of children using predicted key-points of individual frames.'
    ],
    icon: <Award className="w-5 h-5 text-gray-400" />, // Using Award icon for research
    iconInitialColor: "text-gray-400",
    // New hover properties
    cardHoverBorder: 'hover:border-emerald-500',
    cardHoverShadow: 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]', // Emerald-400 equivalent with opacity
    iconHoverBorder: 'group-hover:border-emerald-300',
    titleHoverColor: 'group-hover:text-emerald-300',
    descriptionHoverColor: 'group-hover:text-gray-200',
    typeTagHoverColor: 'group-hover:text-emerald-100'
  },
  {
    title: 'Technical Lead',
    company: 'Alexa Developers SRM',
    duration: 'Nov 2022 - Present',
    location: 'Chennai, India',
    type: 'Leadership',
    description: [
      'Developed event management service with Express and trigger.dev, automating registration and communication.',
      'Built club website using Next.js and Sanity, creating interactive user experience with modern animations.',
      'Contributed to AlexaTree open-source project through API documentation and team technical mentorship.'
    ],
    icon: <GitPullRequest className="w-5 h-5 text-gray-400" />, // Using GitPullRequest for leadership/technical
    iconInitialColor: "text-gray-400",
    // New hover properties
    cardHoverBorder: 'hover:border-amber-500',
    cardHoverShadow: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]', // Amber-500 equivalent with opacity
    iconHoverBorder: 'group-hover:border-amber-300',
    titleHoverColor: 'group-hover:text-amber-300',
    descriptionHoverColor: 'group-hover:text-gray-200',
    typeTagHoverColor: 'group-hover:text-amber-100'
  },
  {
    title: 'Vice-President',
    company: 'Data Science Community SRM',
    duration: 'Nov 2022 - Present',
    location: 'Chennai, India',
    type: 'Leadership',
    description: [
      'Implemented ML models using random forest algorithm, resulting in a 40% increase in performance compared to previous LSTM-based approach for AI Chrome extension for validation of links.'
    ],
    icon: <Award className="w-5 h-5 text-gray-400" />, // Using Award icon for leadership
    iconInitialColor: "text-gray-400",
    // New hover properties (using amber for consistency with Leadership)
    cardHoverBorder: 'hover:border-amber-500',
    cardHoverShadow: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]', // Amber-500 equivalent with opacity
    iconHoverBorder: 'group-hover:border-amber-300',
    titleHoverColor: 'group-hover:text-amber-300',
    descriptionHoverColor: 'group-hover:text-gray-200',
    typeTagHoverColor: 'group-hover:text-amber-100'
  },
];

export default function Experience() { // Changed function name to Experience
  // Helper to determine tag background color based on type
  const getTagColor = (type) => {
    switch (type) {
      case 'Full-time - Intern':
        return 'bg-blue-600/20 text-blue-300 border-blue-600';
      case 'Internship':
        return 'bg-purple-600/20 text-purple-300 border-purple-600';
      case 'Research':
        return 'bg-emerald-600/20 text-emerald-300 border-emerald-600';
      case 'Leadership':
        return 'bg-amber-600/20 text-amber-300 border-amber-600';
      default:
        return 'bg-gray-600/20 text-gray-300 border-gray-600';
    }
  };

  return (
    <div className="w-full font-sans">
      <section id="experience" className="max-w-6xl mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
            Experience
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            My professional journey through various roles in AI/ML, software development, and technical leadership positions.
          </p>
        </div>

        {/* Experience Cards Container */}
        <div className="relative space-y-10">
          {/* Vertical timeline line */}
          <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-700"></div>

          {experiences.map((exp, index) => (
            <div 
              key={index} 
              // Alternating flex direction for desktop
              className={`group flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} 
                         items-center relative w-full mb-10 
                         transition-all duration-300 ease-in-out transform 
                         hover:scale-[1.02] ${exp.cardHoverBorder} ${exp.cardHoverShadow}`} // Card hover effects
            >
              {/* Card Container - takes half width on desktop */}
              <div className="w-full md:w-1/2">
                <div className={`bg-[#242435] border border-[#4a4a6a] rounded-xl p-6 shadow-xl backdrop-blur-sm relative 
                                 ${index % 2 === 0 ? 'md:mr-10' : 'md:ml-10'} `}>

                  {/* Mobile Icon - positioned absolutely relative to this card (visible on mobile) */}
                  <div className={`absolute -left-5 top-0 md:hidden w-10 h-10 bg-[#242435] border border-gray-600 rounded-full flex items-center justify-center shadow-lg
                                   transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:rotate-6 border-2 border-transparent ${exp.iconHoverBorder}`}>
                    {React.cloneElement(exp.icon, { className: `${exp.iconInitialColor} w-5 h-5` })}
                  </div>

                  <h3 className={`text-xl font-semibold text-gray-100 mb-2 ${exp.titleHoverColor} transition-colors duration-300`}>{exp.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-medium text-gray-300">{exp.company}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full border ${getTagColor(exp.type)} ${exp.typeTagHoverColor} transition-colors duration-300`}> {/* Type tag hover color */}
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4" /> {exp.duration}
                  </p>
                  <p className="text-gray-400 text-sm flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4" /> {exp.location}
                  </p>
                  {/* Description text size increased, and hover effect added */}
                  <ul className={`list-disc list-inside text-base space-y-2 ${exp.descriptionHoverColor} transition-colors duration-300`}> {/* Changed text-sm to text-base */}
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Desktop Icon - positioned absolutely in the middle of this flex item, aligned with the timeline */}
              <div className={`hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-[#242435] border border-gray-600 rounded-full items-center justify-center shadow-lg
                               transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:rotate-6 border-2 border-transparent ${exp.iconHoverBorder}`}> {/* Desktop icon hover effects */}
                {React.cloneElement(exp.icon, { className: `${exp.iconInitialColor} w-5 h-5` })}
              </div>

              {/* Empty div for spacing/flex ordering on desktop when alternating */}
              <div className="hidden md:block w-1/2"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
