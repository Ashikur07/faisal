import React from 'react';
import { Trophy, Award, MapPin, CalendarDays } from 'lucide-react'; // Make sure lucide-react is installed

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      icon: <Trophy className="w-10 h-10 text-yellow-400" />,
      title: '1st Place in CodeFest Hackathon',
      projectName: 'AuthentiCheck Interview System',
      organisation: 'SRM Technologies',
      location: 'SRMIST',
      date: 'September 2023',
      description: 'Developed an innovative authentication system for interviews, showcasing technical excellence and problem-solving skills.',
      tag: '1st Place'
    },
    {
      id: 2,
      icon: <Award className="w-10 h-10 text-yellow-400" />,
      title: '1st Place in DigiZest Hackathon',
      projectName: 'Armando IOT Project',
      organisation: 'SRMIST',
      location: 'SRMIST',
      date: 'February 2024',
      description: 'Created an advanced IoT automation system with LLM integration and facial recognition capabilities.',
      tag: '1st Place'
    }
  ];

  return (
    <div className="font-sans flex flex-col items-center justify-center py-16 text-white">
      <section id="achievements" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#cbb6f9]">
            Achievements
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Recognition and awards that showcase my technical expertise, innovation, and competitive
            programming capabilities.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="group bg-[#242435]/50 border border-[#4a4a6a] rounded-2xl p-8 backdrop-blur-sm
                         transition-all duration-300 ease-in-out transform
                         hover:border-yellow-500 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(252,211,77,0.4)]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-yellow-900/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ease-in-out">
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-100 group-hover:text-yellow-300 transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-lg text-yellow-500 font-medium mt-1">
                      {achievement.projectName}
                    </p>
                  </div>
                </div>
                <span className="bg-yellow-500/20 text-yellow-300 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 whitespace-nowrap"> {/* Added whitespace-nowrap */}
                  <span role="img" aria-label="star">⭐</span> {achievement.tag}
                </span>
              </div>

              <div className="space-y-2 text-gray-400 text-sm mb-6">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" /> {achievement.location}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gray-500" /> {achievement.date}
                </p>
                {/* <p className="flex items-center gap-2">
                  <span className="text-lg text-gray-500">&#x2022;</span> {achievement.organisation}
                </p> */} {/* This was commented out in the original image, so keeping it commented */}
              </div>

              <p className="text-gray-300 leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
