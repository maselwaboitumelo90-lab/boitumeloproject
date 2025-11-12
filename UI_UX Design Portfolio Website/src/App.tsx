import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CaseStudyPage } from './components/CaseStudyPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'case-study'>('home');

  const handleNavigate = (section: string) => {
    if (section === 'case-study') {
      setCurrentPage('case-study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'home') {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to section on home page
      if (currentPage !== 'home') {
        setCurrentPage('home');
        // Wait for page to render before scrolling
        setTimeout(() => {
          const element = document.getElementById(section);
          if (element) {
            const offset = 80; // Navbar height
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(section);
        if (element) {
          const offset = 80; // Navbar height
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' ? (
          <HomePage onNavigate={handleNavigate} />
        ) : (
          <CaseStudyPage />
        )}
      </main>

      <Footer />
    </div>
  );
}
