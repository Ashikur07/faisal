import React from 'react';
import { CodeXml, Laptop, Atom } from 'lucide-react'; // Icons for categories

export default function Skill() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <CodeXml className="w-6 h-6 text-orange-400" />,
      iconColorClass: "text-orange-400",
      skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C/C++', 'HTML/CSS', 'MATLAB'],
      hoverBorderColor: 'hover:border-orange-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]',
      hoverTitleColor: 'hover:text-orange-300',
      skillTagHoverBg: 'hover:bg-orange-800/30',
      skillTagHoverText: 'hover:text-orange-100'
    },
    {
      title: 'Software Development',
      icon: <Laptop className="w-6 h-6 text-blue-400" />,
      iconColorClass: "text-blue-400",
      skills: [
        'Node.js', 'Express', 'React', 'Next.js', 'SpringBoot', 'FastAPI',
        'Flask', 'Django', 'MongoDB', 'SQL', 'Redis', 'Docker', 'AWS', 'Azure'
      ],
      hoverBorderColor: 'hover:border-blue-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(96,165,250,0.4)]',
      hoverTitleColor: 'hover:text-blue-300',
      skillTagHoverBg: 'hover:bg-blue-800/30',
      skillTagHoverText: 'hover:text-blue-100'
    },
    {
      title: 'AI/ML & Data Science',
      icon: <Atom className="w-6 h-6 text-green-400" />,
      iconColorClass: "text-green-400",
      skills: [
        'TensorFlow', 'MLFlow', 'ZenML', 'Numpy', 'Pandas',
        'Data Analysis', 'Model Development', 'MLOps'
      ],
      hoverBorderColor: 'hover:border-green-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]',
      hoverTitleColor: 'hover:text-green-300',
      skillTagHoverBg: 'hover:bg-green-800/30',
      skillTagHoverText: 'hover:text-green-100'
    }
  ];

  const summaryStats = [
    { count: '7+', label: 'Programming Languages',
      hoverBorderColor: 'hover:border-blue-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(96,165,250,0.4)]',
      hoverCountColor: 'group-hover:text-blue-300',
      hoverLabelColor: 'group-hover:text-gray-200'
    },
    { count: '8+', label: 'AI/ML Technologies',
      hoverBorderColor: 'hover:border-purple-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]',
      hoverCountColor: 'group-hover:text-purple-300',
      hoverLabelColor: 'group-hover:text-gray-200'
    },
    { count: '14+', label: 'Development Tools',
      hoverBorderColor: 'hover:border-emerald-500',
      hoverShadowClass: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]',
      hoverCountColor: 'group-hover:text-emerald-300',
      hoverLabelColor: 'group-hover:text-gray-200'
    }
  ];

  const getSkillTagClasses = () => {
    return "bg-[#3a3a50] text-gray-300";
  };

  return (
    <section id="skill" className="relative flex flex-col items-center justify-center min-h-screen bg-[#1a1a2e] text-white font-sans py-20 px-4 overflow-hidden">
      
      {/* Technical Skills Header */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
          Technical Skills
        </h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto">
          A comprehensive overview of my technical expertise spanning multiple domains including
          AI/ML, software development, and various programming languages.
        </p>
      </div>

      {/* Skill Categories Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skillCategories.map((category, catIndex) => (
          <div 
            key={catIndex} 
            className={`group bg-[#242435]/70 border border-[#4a4a6a] rounded-2xl p-6 shadow-xl backdrop-blur-sm flex flex-col
                        transition-all duration-500 ease-in-out transform
                        hover:scale-[1.05] hover:-translate-y-1
                        ${category.hoverBorderColor} ${category.hoverShadowClass}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg ${category.iconColorClass}/20 
                               transition-all duration-500 ease-in-out 
                               group-hover:scale-110 group-hover:rotate-6`}>
                {React.cloneElement(category.icon, { className: `${category.iconColorClass} w-6 h-6` })}
              </div>
              <h3 className={`text-xl font-bold text-gray-100 ${category.hoverTitleColor} transition-colors duration-500`}>
                {category.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, skillIndex) => (
                <span 
                  key={skillIndex} 
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${getSkillTagClasses(skill)} 
                             ${category.skillTagHoverBg} ${category.skillTagHoverText} transition-all duration-300 transform hover:scale-110`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto w-full">
        {summaryStats.map((stat, index) => (
          <div 
            key={index} 
            className={`group bg-[#242435]/70 border border-[#4a4a6a] rounded-2xl p-6 shadow-xl backdrop-blur-sm text-center
                        transition-all duration-500 ease-in-out transform
                        hover:scale-[1.05] hover:-translate-y-1
                        ${stat.hoverBorderColor} ${stat.hoverShadowClass}`}
          >
            <p className={`text-5xl font-bold text-blue-400 mb-2 ${stat.hoverCountColor} transition-colors duration-500`}>
              {stat.count}
            </p>
            <p className={`text-gray-300 text-lg ${stat.hoverLabelColor} transition-colors duration-500`}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
