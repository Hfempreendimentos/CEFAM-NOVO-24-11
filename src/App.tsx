import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBand from './components/TrustBand';
import About from './components/About';
import SystemCOC from './components/SystemCOC';
import Segments from './components/Segments';
import HighSchoolEmphasis from './components/HighSchoolEmphasis';
import Differentials from './components/Differentials';
import Projects from './components/Projects';
import Enrollment from './components/Enrollment';
import Structure from './components/Structure';
import Testimonials from './components/Testimonials';
import FinalCall from './components/FinalCall';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-['Poppins',sans-serif] text-gray-800">
      <Navbar />
      <Hero />
      <TrustBand />
      <About />
      <SystemCOC />
      <Segments />
      <Structure />
      <HighSchoolEmphasis />
      <Differentials />
      <Projects />
      <Enrollment />
      <Testimonials />
      <FinalCall />
      <Footer />
    </div>
  );
}

export default App;