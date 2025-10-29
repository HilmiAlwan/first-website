import React from 'react';

import { PersonStandingIcon, StarIcon } from './Ikon';

function AboutSection() {
  const experiences = [
    { title: '3+ Years of Experience', icon: <StarIcon className="w-5 h-5 text-yellow-500" /> },
    { title: '15+ Projects Completed', icon: <StarIcon className="w-5 h-5 text-yellow-500" /> },
    { title: 'Interactive Design', icon: <StarIcon className="w-5 h-5 text-yellow-500" /> },
    { title: 'Fast & Adaptive', icon: <StarIcon className="w-5 h-5 text-yellow-500" /> },
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
          {}
          <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="bg-purple-100 p-4 rounded-full mb-4">
              <PersonStandingIcon className="w-12 h-12 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              About Me
            </h2>
            <p className="text-gray-600 max-w-xs md:max-w-none">
              I am a designer and developer who focuses on user experience.
            </p>
          </div>
          {}
          <div className="md:w-2/3">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              I am an IT student with a strong interest in UI/UX design and web development.
              I actively follow technological developments and am passionate about creating engaging and functional digital experiences.
              I possess skills in <span className="font-semibold text-gray-800">HTML, CSS, JavaScript, React, Tailwind CSS</span>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {experiences.map((exp, index) => (
                <div key={index} className="flex items-center gap-3 text-gray-700">
                  {exp.icon}
                  <span>{exp.title}</span>
                </div>
              ))}
            </div>
            <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-base font-semibold">
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
