import React from 'react';

import { GithubIcon, LinkedinIcon, MailIcon } from './Ikon';

function Footer() {
  return (
    <footer id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 justify-between items-center lg:items-start">
          {/* Kiri: Info Kontak */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Interested in Collaboration?
            </h2>
            <p className="text-gray-600 mb-8 max-w-md lg:max-w-none mx-auto lg:mx-0">
              I'm excited to collaborate on exciting projects. Contact me for more information.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-3 text-gray-700">
                {/* Ikon ini sekarang akan terdefinisi */}
                <MailIcon className="w-5 h-5 text-indigo-600" />
                <span>hilmialwan0102@gmail.com</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3 text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>082-3453-1236</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3 text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Indonesia</span>
              </div>
            </div>
          </div>
          {/* Kanan: Formulir Kontak */}
          <div className="lg:w-1/2 w-full">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nama"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                />
              </div>
              <input
                type="text"
                placeholder="Subjek"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              />
              <textarea
                placeholder="Pesan"
                rows="5"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-lg font-semibold"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        <div className="flex items-center mb-4 md:mb-0">
          <img
            src="https://placehold.co/24x24/E0F2FE/3B82F6?text=AP"
            alt="Hilmi Alwan"
            className="h-6 w-6 rounded-full mr-2"
          />
          <span>Hilmi Alwan</span>
        </div>
        <div className="flex space-x-6">
          {/* Error 'Navbar' is not defined (Line 125) ada di sini, mungkin salah ketik? */}
          {/* Saya ganti menjadi link biasa */}
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#skills" className="hover:text-indigo-600">Skills</a>
          <a href="#portfolio" className="hover:text-indigo-600">Portfolio</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          {/* Ikon-ikon ini sekarang akan terdefinisi */}
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
            <GithubIcon className="w-5 h-5" strokeWidth="1.5" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
            <LinkedinIcon className="w-5 h-5" strokeWidth="1.5" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
            <MailIcon className="w-5 h-5" strokeWidth="1.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

// Pastikan Anda juga memiliki 'export default' di bawah
export default Footer;

