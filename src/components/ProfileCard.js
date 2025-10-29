import React from 'react';
import fotosaya from '../assets/images/fotosaya.jpg';
import roket from '../assets/images/roket.png';
import komputer from '../assets/images/komputer.png';

// Komponen ini tidak memerlukan ikon kustom, jadi impornya sederhana
function ProfileCard() {
  return (
    <section id="hero" className="relative pt-24 pb-16 lg:pt-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 bg-white rounded-3xl shadow-xl p-6 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          {}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Hilmi Alwan
            </h1>
            <div className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mt-3 mb-6">
              Web Developer & UI/UX Designer 
            </div>
            <p className="text-gray-600 text-lg max-w-lg lg:max-w-none mx-auto lg:mx-0 mb-8">
              An IT student with a strong interest in UI/UX Design and Web Development. I believe in a user-centered design and development process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 text-lg font-semibold">
                Look Portfolio
              </button>
              <a
                href="#contact"
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-300 text-lg font-semibold"
              >
                Call Me
              </a>
            </div>
          </div>
          {/* Kanan: Gambar Profil & Ilustrasi */}
          <div className="lg:w-1/2 relative flex justify-center items-center">
            <div className="absolute inset-0 bg-indigo-50 rounded-full scale-110 lg:scale-100 blur-2xl opacity-50 z-0"></div>
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden shadow-2xl z-10">
              <img
                src={fotosaya}
                alt="Hilmi Alwan"
                className="w-full h-full  object-cover"
              />
            </div>
            <img
              src={roket} 
              alt="roket"
              className="absolute top-6 right-14 w-28 h-28 transform translate-x-1/4 -translate-y-1/4 rotate-6 hidden lg:block"
            />
            <img
              src={komputer}
              alt="Rocket Icon"
              className="absolute bottom-10 left-7 w-28 h- -scale-x-100 transform -translate-x-1/4 translate-y-1/4 -rotate-12 hidden lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;
