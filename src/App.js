import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationCertsRefs from './components/EducationCertsRefs';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const themes = ['theme-light', 'theme-midnight', 'theme-sunset'];
  const [theme, setTheme] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('themeName') : null;
    return saved && themes.includes(saved) ? saved : 'theme-midnight';
  });
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('themeName', theme);
    }
  }, [theme]);
  const toggleTheme = () => {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(next);
  };

  return (
    <div className={`portfolio-container ${theme}`}>
      <Navbar onToggleTheme={toggleTheme} themeName={theme} />
      <HeroSection personalInfo={portfolioData.personalInfo} />
      <SkillsSection skills={portfolioData.skills} />
      <ExperienceSection experience={portfolioData.experience} />
      <EducationCertsRefs
        education={portfolioData.education}
        certifications={portfolioData.certifications}
        references={portfolioData.references}
      />
      <Footer personalInfo={portfolioData.personalInfo} />
    </div>
  );
}
