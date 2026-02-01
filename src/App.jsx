import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollTarget, setScrollTarget] = useState(null);

  // Set dark mode by default on initial load
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    const isDark = saved !== null ? saved === 'true' : true; // Default to true (dark mode)
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Effect to handle scrolling after render
  useEffect(() => {
    if (scrollTarget && currentPage === 'home') {
      const element = document.getElementById(scrollTarget);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }, 100);
      }
      setScrollTarget(null);
    }
  }, [scrollTarget, currentPage]);

  const handleNavClick = (page, section = null) => {
    if (page === 'about') {
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('home');
      if (section === 'home' || !section) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setScrollTarget(section);
      }
    }
  };

  const renderMainContent = () => {
    if (currentPage === 'about') {
      return <About />;
    }
    
    return (
      <>
        <Hero />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Blog />
        <Contact />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar onNavClick={handleNavClick} currentPage={currentPage} />
      <main>
        {renderMainContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;