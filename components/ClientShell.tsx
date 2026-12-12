'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/SearchModal';
import BackToTop from '@/components/BackToTop';
import WhatsAppButton from '@/components/WhatsAppButton';
import ProjectModal from '@/components/ProjectModal';
import { Project, projectsData } from '@/data/projects';

interface AppContextType {
  openSearch: () => void;
  openProject: (idOrProject: string | Project) => void;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType>({
  openSearch: () => {},
  openProject: () => {},
  showToast: () => {}
});

export const useApp = () => useContext(AppContext);

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openSearch = () => setSearchOpen(true);
  const closeSearch = () => setSearchOpen(false);

  const openProject = (idOrProject: string | Project) => {
    if (typeof idOrProject === 'string') {
      const p = projectsData[idOrProject] || projectsData['autobike'];
      setActiveProject(p);
    } else {
      setActiveProject(idOrProject);
    }
  };

  const closeProject = () => setActiveProject(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  useEffect(() => {
    // 1. Scroll progress bar listener
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      const progressEl = document.getElementById('scrollProgressBar');
      if (progressEl && scrollTotal > 0) {
        const scrolled = Math.min(100, Math.max(0, (window.scrollY / scrollTotal) * 100));
        progressEl.style.width = `${scrolled}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 2. IntersectionObserver for smooth scroll reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    const selector =
      '.showcase-card, .project-card-full, .service-card, .service-card-clean, .approach-card, .exploring-card, .achievement-card, .stat-item, .tech-card, .blog-card, .about-pillar-card, .about-education-card, .about-recognition-card, .section-watermark-box, .watermark-heading-wrap';

    const elements = document.querySelectorAll(selector);
    elements.forEach((el, idx) => {
      el.classList.add('reveal-init');
      const stagger = (idx % 3) * 0.08;
      (el as HTMLElement).style.transitionDelay = `${stagger}s`;
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <AppContext.Provider value={{ openSearch, openProject, showToast }}>
      {/* Luminous Top Scroll Progress Bar */}
      <div id="scrollProgressBar" className="scroll-progress-line" style={{ width: '0%' }}></div>

      {/* Atmospheric Ambient Edge Flares (Inspired by Palette Reference) */}
      <div className="ambient-flare-left" aria-hidden="true"></div>
      <div className="ambient-flare-right" aria-hidden="true"></div>

      <Header onOpenSearch={openSearch} />
      <main>{children}</main>
      <Footer onShowToast={showToast} />
      <SearchModal isOpen={searchOpen} onClose={closeSearch} />
      <ProjectModal project={activeProject} onClose={closeProject} />
      <BackToTop />
      <WhatsAppButton />

      {/* Floating Toast Notification (Oceanic Slate Theme) */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: 30,
            left: 30,
            backgroundColor: '#11212D',
            border: '1px solid #4A5C6A',
            color: '#CCD0CF',
            padding: '14px 24px',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 10px 30px rgba(6, 20, 27, 0.9), 0 0 20px rgba(204, 208, 207, 0.15)',
            zIndex: 99999,
            fontWeight: 700,
            fontSize: '0.92rem',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            animation: 'fadeInUpSmooth 0.3s ease-out'
          }}
        >
          <span style={{ color: '#CCD0CF' }}>✦</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}
