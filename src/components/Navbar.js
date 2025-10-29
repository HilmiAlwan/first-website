import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon } from './Ikon';


import logoProfil from '../assets/images/profil.png';

function Navbar() {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-90 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Nama */}
          <div className="flex items-center">
            {/*Menggunakan 'logoProfil' di 'src'*/}
            <img
              src={logoProfil}
              alt="Logo Hilmi Alwan"
              className="h-8 w-8 rounded-full mr-2" 
            />
            {/*nama*/}
            <a href="#" className="text-gray-800 text-lg font-bold">
              Hilmi Alwan
            </a>
          </div>
          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/HilmiAlwan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600 ml-4"
            >
              <GithubIcon className="w-5 h-5" strokeWidth="1.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/hilmialwan0102/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600"
            >
              <LinkedinIcon className="w-5 h-5" strokeWidth="1.5" />
            </a>
            <a
              href="https://mail.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600"
            >
              <MailIcon className="w-5 h-5" strokeWidth="1.5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
