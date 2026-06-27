import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBg from './components/ParticlesBg';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  // Initialize AOS animation library
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      mirror: true,
    });
  }, []);

  // Refresh AOS when mode changes
  useEffect(() => {
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, [darkMode]);

  const toggleMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? 'dark' : 'light'}>
      <div
        className={`min-h-screen transition-all duration-500 ${darkMode
          ? 'bg-[#0a0a0f] text-white animated-bg grid-pattern'
          : 'bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50 text-gray-900'
          }`}
      >
        {/* Animated particle background (dark mode only) */}
        {/* darkMode && <ParticlesBg /> */}

        <Navbar darkMode={darkMode} toggleMode={toggleMode} />
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Contact darkMode={darkMode} />
        <Footer darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
