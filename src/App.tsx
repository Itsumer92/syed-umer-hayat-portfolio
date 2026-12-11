/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  INITIAL_INQUIRIES,
  INITIAL_PROJECTS,
  InquiryRecord,
  PortfolioProject,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsOrbitSection } from './components/SkillsOrbitSection';
import { ChannelsAndConnectSection } from './components/ChannelsAndConnectSection';
import { ServicesSection } from './components/ServicesSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StudioAdminModal } from './components/StudioAdminModal';

const PROJECTS_STORAGE_KEY = 'syed_umer_hayat_projects_v3';
const INQUIRIES_STORAGE_KEY = 'syed_umer_hayat_inquiries_v3';

function loadStoredArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>(() =>
    loadStoredArray(PROJECTS_STORAGE_KEY, INITIAL_PROJECTS)
  );
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    loadStoredArray(INQUIRIES_STORAGE_KEY, INITIAL_INQUIRIES)
  );
  const [prefillTopic, setPrefillTopic] = useState<string | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore storage quota errors
    }
  }, [inquiries]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquiryTopic = (topic: string) => {
    setPrefillTopic(topic);
    scrollToSection('contact');
  };

  const handleInquirySubmitted = (record: InquiryRecord) => {
    setInquiries((prev) => [record, ...prev]);
  };

  const handleAddProject = (project: PortfolioProject) => {
    setProjects((prev) => [project, ...prev]);
  };

  const handleToggleFeatured = (projectId: string) => {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === projectId ? { ...item, featured: !item.featured } : item
      )
    );
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== projectId));
  };

  const handleUpdateInquiryStatus = (
    inquiryId: string,
    status: InquiryRecord['status']
  ) => {
    setInquiries((prev) =>
      prev.map((item) => (item.id === inquiryId ? { ...item, status } : item))
    );
  };

  return (
    <div className="min-h-screen bg-[#11071F] text-[#E6E0F3] flex flex-col overflow-x-clip">
      <Navbar onBookConsultation={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection
          onBookConsultation={() => scrollToSection('contact')}
          onExploreServices={() => scrollToSection('services')}
        />
        <ExperienceSection />
        <SkillsOrbitSection />
        <ChannelsAndConnectSection
          onStayTuned={(channelTitle) => handleInquiryTopic(channelTitle)}
        />
        <ServicesSection
          onBookAdsConsultation={() =>
            handleInquiryTopic('Facebook Ads Management & Consultation')
          }
          onInquireService={(serviceName) => handleInquiryTopic(serviceName)}
        />
        <FaqSection />
        <ContactSection
          prefillTopic={prefillTopic}
          onInquirySubmitted={handleInquirySubmitted}
        />
      </main>

      <Footer onOpenStudioAdmin={() => setAdminOpen(true)} />

      <StudioAdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        projects={projects}
        inquiries={inquiries}
        onAddProject={handleAddProject}
        onToggleFeatured={handleToggleFeatured}
        onDeleteProject={handleDeleteProject}
        onUpdateInquiryStatus={handleUpdateInquiryStatus}
      />
    </div>
  );
}
