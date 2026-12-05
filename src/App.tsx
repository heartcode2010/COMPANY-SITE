/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SolutionsSection } from './components/SolutionsSection';
import { WorkSection } from './components/WorkSection';
import { AcademySection } from './components/AcademySection';
import { AboutAndProofSection } from './components/AboutAndProofSection';
import { ContactSection, InquiryType } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedType, setPreselectedType] = useState<InquiryType>('Software & Product Build');
  const [preselectedTopic, setPreselectedTopic] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScopeService = (capabilityTitle: string) => {
    const mappedType: InquiryType = capabilityTitle.toLowerCase().includes('ai')
      ? 'AI & Workflow Automation'
      : 'Software & Product Build';
    setPreselectedType(mappedType);
    setPreselectedTopic(capabilityTitle);
    scrollToSection('contact');
  };

  const handleEnrollTrack = (trackTitle: string) => {
    setPreselectedType('Academy & Team Training');
    setPreselectedTopic(`Academy Pathway — ${trackTitle}`);
    scrollToSection('contact');
  };

  const handleRequestSimilar = (projectTitle: string) => {
    setPreselectedType('Software & Product Build');
    setPreselectedTopic(projectTitle);
    scrollToSection('contact');
  };

  const handleEstimatedProject = (summary: string) => {
    setPreselectedType('Software & Product Build');
    setPreselectedTopic(summary);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070D1F] text-slate-100">
      <Header
        onStartProject={() => {
          setPreselectedType('Software & Product Build');
          setPreselectedTopic('');
          scrollToSection('contact');
        }}
      />

      <main className="flex-1">
        <HeroSection
          onScheduleCall={() => scrollToSection('contact')}
          onSelectAcademy={() => scrollToSection('academy')}
          onSelectEstimatedProject={handleEstimatedProject}
        />

        <SolutionsSection onScopeCapability={handleScopeService} />

        <WorkSection onRequestSimilar={handleRequestSimilar} />

        <AcademySection onEnrollTrack={handleEnrollTrack} />

        <AboutAndProofSection />

        <ContactSection preselectedType={preselectedType} preselectedTopic={preselectedTopic} />
      </main>

      <Footer />
    </div>
  );
}
