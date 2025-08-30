import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from "lucide-react";

// --- Helper UI Components (to fix the import error) ---

// SectionBackground component definition
const SectionBackground = ({ children }) => {
  return (
    // bg-white dark:bg-gray-900
    <div className="">
      {children}
    </div>
  );
};

// SectionTitle component definition
const SectionTitle = ({ subtitle, children }) => {
  return (
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-extrabold text-violet-300 drop-shadow-lg">
        {children}
      </h2>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
};


// --- Certificate Data ---
const certificates = [
  {
    title: 'Complete Web Development Course',
    issuer: 'Programming Hero',
    year: '2023',
    link: 'https://drive.google.com/uc?export=view&id=1UYZyv9HMGZ0abvM3ZZ0l8hov4r4WJxQm',
  },
  {
    title: 'React - The Complete Guide',
    issuer: 'Udemy',
    year: '2022',
    link: 'https://placehold.co/1200x800/1e293b/ffffff?text=React+Certificate',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2021',
    link: 'https://placehold.co/1200x800/1e293b/ffffff?text=JavaScript+Certificate',
  },
];

// --- Certificate Card Component (No need to export this) ---
const CertificateCard = ({
  title,
  issuer,
  year,
  link,
  isLast
}) => {
  return (
    <div className="relative group bg-white dark:bg-gray-900/80 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-cyan-500/10 border border-gray-300 dark:border-gray-700 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300">
      
      {/* Timeline Connector */}
      {!isLast && (
        <div className="absolute left-[42px] -bottom-10 w-[2px] h-10 bg-cyan-400/50" />
      )}

      <div className="relative z-10 flex items-start gap-6">
        {/* Icon Background */}
        <div className="p-4 bg-cyan-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <Award className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
        </div>

        {/* Details Section */}
        <div className="flex-1">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          <p className="text-cyan-600 dark:text-cyan-400 font-medium">{issuer}</p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-x-6 gap-y-2 mt-3">
            {/* Year */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">{year}</span>
            </div>
            
            {/* View Link */}
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-medium">View Certificate</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main Certificate Section Component ---
export default function Certificates() {
  return (
    <SectionBackground>
      <section id="certificates" className="py-20 md:py-28">
        <div className="container mx-auto px-8">
          <SectionTitle subtitle="Some milestones achieved along the way 🚀">
            Certificates
          </SectionTitle>

          <div className="max-w-5xl mx-auto space-y-10">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              >
                <CertificateCard {...cert} isLast={index === certificates.length - 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}

