import React, { useState, useEffect } from 'react';
import LandingPage from './LandingPage';
import DynamicCurriculumSection from './DynamicCurriculumSection';
import HowItWorksSection from './HowItWorksSection';
import TechAuditSection from './TechAuditSection';
import {
  Navbar,
  Footer,
  FloatingWhatsApp,
  TestimonialsSection,
  ProjectShowcaseSection,
  StatsSection,
  AboutSection,
  FAQSection
} from './AdditionalComponents';

function App() {
  const [activeTrack, setActiveTrack] = useState('school');

  // Apply theme data attribute to document root
  useEffect(() => {
    if (activeTrack === 'college') {
      document.documentElement.setAttribute('data-theme', 'college');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [activeTrack]);

  return (
    <div className="App" id="home">
      <Navbar />

      {/* Pass activeTrack state to LandingPage */}
      <LandingPage activeTrack={activeTrack} onTrackChange={setActiveTrack} />

      {/* Dynamic Curriculum Section - Main Course Display */}
      <div id="courses">
        <DynamicCurriculumSection activeTrack={activeTrack} />
      </div>

      {/* How It Works Section */}
      <HowItWorksSection activeTrack={activeTrack} />

      <StatsSection />

      {/* Projects Section */}
      <div id="projects">
        <ProjectShowcaseSection activeTrack={activeTrack} />
      </div>

      <TestimonialsSection activeTrack={activeTrack} />

      {/* About Section */}
      <AboutSection />

      {/* FAQ Section */}
      <FAQSection activeTrack={activeTrack} />

      {/* Tech Audit Section */}
      <TechAuditSection activeTrack={activeTrack} />

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
