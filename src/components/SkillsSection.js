import React from 'react';

function SkillsSection() {
  
  const skills = [
    {
      name: 'Figma',
      
      iconSrc: 'https://placehold.co/80x80/F24E1E/white?text=Figma'
    },
    {
      name: 'JavaScript',
      iconSrc: 'https://placehold.co/80x80/F7DF1E/black?text=JS'
    },
    {
      name: 'React',
      iconSrc: 'https://placehold.co/80x80/61DAFB/black?text=React'
    },
    {
      name: 'HTML & CSS',
      iconSrc: 'https://placehold.co/80x80/E34F26/white?text=HTML5'
    },
  ];

  return (

    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Skills
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            I master various tools and technologies to build modern and functional digital products.
          </p>
        </div>

        {/* Grid untuk card keahlian */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div 
              key={skill.name} 
              className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center transition-transform duration-300 hover:scale-105"
            >
              <img
                // Di sini Anda akan meletakkan {figmaLogo}, {jsLogo}, dll
                src={skill.iconSrc}
                alt={`${skill.name} logo`}
                className="h-20 w-20 mb-6 rounded-lg" // 'rounded-lg' agar placeholder terlihat bagus
              />
              <h3 className="text-xl font-semibold text-gray-800">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
