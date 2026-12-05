import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { EventFlowSection } from './components/EventFlowSection';
import { FooterSection } from './components/FooterSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ThemesRewardsSection } from './components/ThemesRewardsSection';
import { VenueFaqSection } from './components/VenueFaqSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFAF7] text-[#111111]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0A0A0A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#F36B16]"
        >
          Skip to main content
        </a>

        {/* Unified Warm Ivory + Top-Right Orange Radial Canvas for Navbar & Hero */}
        <div className="hero-canvas-bg">
          <Navbar />
          <Hero />
        </div>

        {/* Editorial Body Sections */}
        <main id="main-content">
          <AboutSection />
          <EventFlowSection />
          <ThemesRewardsSection />
          <VenueFaqSection />
        </main>

        {/* Contact, Social Media, Devfolio & Copyright */}
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
