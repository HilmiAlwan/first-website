import React from 'react';

// 1. Impor semua komponen "section" Anda
import ProfileCard from '../components/ProfileCard';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import PortofolioSection from '../components/PortofolioSection';
import TestimonialSection from '../components/TestimonialSection';

// 2. Halaman Home bertugas menyusun semua section
function Home() {
  return (
    <main>
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      <PortofolioSection />
      <TestimonialSection />
    </main>
  );
}

export default Home;
