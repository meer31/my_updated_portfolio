'use client';

import React from 'react';
import Link from 'next/link';
import AnimatedCounter from '@/components/AnimatedCounter';
import { useApp } from '@/components/ClientShell';

export default function HomePage() {
  const { openProject } = useApp();

  return (
    <>
      {/* ======================================================================
          01. Hero Section
          ====================================================================== */}
      <section className="hero-section">
        {/* Cinematic Portrait Layer */}
        <div className="hero-portrait-layer" aria-hidden="true">
          <div className="hero-portrait-wrap">
            <img
              src="/assets/images/hero_slate.jpg"
              alt="Zahid Ali — Software Engineer &amp; Product Builder"
              className="hero-portrait-img"
            />
            <div className="hero-portrait-fade"></div>
          </div>
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-tag">HELLO, MY NAME IS</div>
            <h1 className="hero-name">Zahid Ali</h1>
            <div className="hero-subheading">SOFTWARE ENGINEER &amp; PRODUCT BUILDER</div>
            <p className="hero-tagline">Building Digital Products That Solve Real Problems.</p>

            {/* Two CTA Buttons */}
            <div className="hero-cta-group">
              <a href="#projects" className="btn-primary">
                <span>Explore My Work</span>
                <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <Link href="/contact" className="btn-outline">
                <span>Let&apos;s Connect</span>
                <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </Link>
            </div>

            {/* Social Links */}
            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/zahid-ali-7b000b2b3/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn"
              >
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://github.com/meer31"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
              >
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1JdGxryucn/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="Facebook"
              >
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          02. About Me Section
          ====================================================================== */}
      <section className="about-home-section" id="about">
        <div className="container">
          <div className="about-home-grid">
            {/* Visual Column with Glass Tag */}
            <div className="about-home-visual">
              <div className="about-home-img-wrap">
                <img src="/assets/images/about_user.jpg" alt="Zahid Ali — Software Engineer" />
                <div className="about-home-glass-badge">
                  <div className="about-home-badge-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="about-home-badge-title">Software Engineer</div>
                    <div className="about-home-badge-sub">2+ Years in Development</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="about-home-text">
              <div className="section-watermark-box">
                <span className="section-kicker">Who I Am</span>
                <div className="watermark-outline-left">About</div>
                <h2 className="section-solid-title">A Little About Me</h2>
              </div>

              <div className="about-home-body">
                <p>
                  I&apos;m <strong>Zahid Ali</strong>, a Software Engineer passionate about building technology that makes a difference. With over two years of hands-on development experience, I work across mobile applications, websites, backend integration, and software architecture.
                </p>
                <p>
                  As the founder of <strong>Qodex Software</strong>, I&apos;m also exploring the intersection of engineering, product development, and entrepreneurship.
                </p>
                <p>
                  I believe in building more than just software — I believe in creating solutions that solve real problems.
                </p>
              </div>

              <Link href="/about" className="about-home-cta">
                <span>Discover More About Me</span>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Integrated Stats Counter Row */}
          <div className="stats-section" style={{ marginTop: 50, marginBottom: 0 }}>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <AnimatedCounter target={2} suffix="+" />
                <div className="stat-label">Year Experience</div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <AnimatedCounter target={8} suffix="+" />
                <div className="stat-label">Features Shipped</div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <AnimatedCounter target={3} suffix="" />
                <div className="stat-label">Major Projects</div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <AnimatedCounter target={20} suffix="+" />
                <div className="stat-label">Devs Mentored</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          03. Technical Expertise Section
          ====================================================================== */}
      <section className="tech-expertise-section" id="skills">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Technologies &amp; Practices</span>
              <div className="watermark-outline-left">Skills</div>
              <h2 className="section-solid-title">Engineering with the Right Technologies</h2>
            </div>
          </div>
          <p className="section-lead-desc">
            I work with modern technologies and engineering practices to transform complex ideas into reliable digital products.
          </p>

          <div className="tech-expertise-grid">
            {/* Card 1: Mobile Development */}
            <div className="tech-card">
              <div className="tech-card-header">
                <div className="tech-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="tech-card-title">Mobile Development</h3>
              </div>
              <div className="tech-pills-wrap">
                <span className="tech-pill">Flutter</span>
                <span className="tech-pill">Dart</span>
                <span className="tech-pill">Provider</span>
                <span className="tech-pill">BLoC</span>
                <span className="tech-pill">GetX</span>
              </div>
            </div>

            {/* Card 2: Backend Development */}
            <div className="tech-card">
              <div className="tech-card-header">
                <div className="tech-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <h3 className="tech-card-title">Backend Development</h3>
              </div>
              <div className="tech-pills-wrap">
                <span className="tech-pill">Node.js</span>
                <span className="tech-pill">Express.js</span>
                <span className="tech-pill">REST APIs</span>
                <span className="tech-pill">JavaScript</span>
              </div>
            </div>

            {/* Card 3: Databases & Cloud */}
            <div className="tech-card">
              <div className="tech-card-header">
                <div className="tech-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>
                <h3 className="tech-card-title">Databases &amp; Cloud</h3>
              </div>
              <div className="tech-pills-wrap">
                <span className="tech-pill">Firebase</span>
                <span className="tech-pill">PostgreSQL</span>
                <span className="tech-pill">Supabase</span>
                <span className="tech-pill">MySQL</span>
                <span className="tech-pill">SQLite</span>
              </div>
            </div>

            {/* Card 4: Software Engineering */}
            <div className="tech-card">
              <div className="tech-card-header">
                <div className="tech-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="tech-card-title">Software Engineering</h3>
              </div>
              <div className="tech-pills-wrap">
                <span className="tech-pill">MVVM</span>
                <span className="tech-pill">Clean Architecture</span>
                <span className="tech-pill">OOP</span>
                <span className="tech-pill">Modular Architecture</span>
              </div>
            </div>

            {/* Card 5: Tools & Workflow */}
            <div className="tech-card">
              <div className="tech-card-header">
                <div className="tech-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="tech-card-title">Tools &amp; Workflow</h3>
              </div>
              <div className="tech-pills-wrap">
                <span className="tech-pill">Git</span>
                <span className="tech-pill">GitHub</span>
                <span className="tech-pill">Postman</span>
                <span className="tech-pill">Android Studio</span>
                <span className="tech-pill">VS Code</span>
                <span className="tech-pill">Antigravity</span>
                <span className="tech-pill">Claude</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          04. Featured Projects Section (3 Exact Projects from index.html)
          ====================================================================== */}
      <section className="showcase-section" id="projects">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Portfolio Showcase</span>
              <div className="watermark-outline-left">Projects</div>
              <h2 className="section-solid-title">Featured Projects</h2>
            </div>
            <Link href="/projects" className="btn-outline">
              VIEW ALL PROJECTS
            </Link>
          </div>

          <div className="showcase-grid">
            {/* Project 1: Qodex AutoBike */}
            <div
              className="showcase-card"
              onClick={() => openProject('autobike')}
              style={{ cursor: 'pointer' }}
            >
              <div className="showcase-thumb-wrap">
                <img src="/assets/images/project_autobike.jpg" alt="Qodex AutoBike Motorcycle Dealership Management" />
                <div className="play-action-overlay" title="View Project Details">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="showcase-info">
                <span className="showcase-category">Mobile Application</span>
                <h3 className="showcase-title">Qodex AutoBike</h3>
              </div>
            </div>

            {/* Project 2: Flacron Auto Social */}
            <div
              className="showcase-card"
              onClick={() => openProject('flacron')}
              style={{ cursor: 'pointer' }}
            >
              <div className="showcase-thumb-wrap fit-contain">
                <img src="/assets/images/project_flacron.jpg" alt="Flacron Auto Social AI Automation Platform" />
                <div className="play-action-overlay" title="View Project Details">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="showcase-info">
                <span className="showcase-category">SaaS Platform &amp; AI</span>
                <h3 className="showcase-title">Flacron Auto Social</h3>
              </div>
            </div>

            {/* Project 3: Noor Mental Wellness App */}
            <div
              className="showcase-card"
              onClick={() => openProject('noor')}
              style={{ cursor: 'pointer' }}
            >
              <div className="showcase-thumb-wrap">
                <img src="/assets/images/project_noor.jpg" alt="Noor Mental Wellness App" />
                <div className="play-action-overlay" title="View Project Details">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="showcase-info">
                <span className="showcase-category">HealthTech &amp; Mobile</span>
                <h3 className="showcase-title">Noor (نور) — Mental Wellness App</h3>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <Link
              href="/projects"
              className="btn-outline"
              style={{ padding: '14px 34px', display: 'inline-flex', alignItems: 'center', gap: 10 }}
            >
              <span>EXPLORE ALL PROJECTS &amp; COLLABORATIONS</span>
              <svg style={{ width: 18, height: 18 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================================
          05. Engineering Experience Section (Exact from index.html)
          ====================================================================== */}
      <section className="experience-section" id="experience">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Real-World Practice</span>
              <div className="watermark-outline-left">Experience</div>
              <h2 className="section-solid-title">Beyond Writing Code</h2>
            </div>
          </div>
          <p className="section-lead-desc">
            My experience comes from building practical software products, collaborating on team projects, and taking ideas from development to implementation.
          </p>

          <div className="experience-grid">
            {/* 01. Product Development */}
            <div className="experience-card">
              <div className="experience-card-top">
                <div className="experience-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <span className="experience-card-num">01</span>
              </div>
              <h3 className="experience-card-title">Product Development</h3>
              <p className="experience-card-desc">
                Building applications such as Qodex AutoBike and CafeFlow, focusing on real business workflows and practical functionality.
              </p>
            </div>

            {/* 02. Full-Stack Collaboration */}
            <div className="experience-card">
              <div className="experience-card-top">
                <div className="experience-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span className="experience-card-num">02</span>
              </div>
              <h3 className="experience-card-title">Full-Stack Collaboration</h3>
              <p className="experience-card-desc">
                Working across Flutter applications, backend APIs, database operations, and real-time integrations in team-based projects.
              </p>
            </div>

            {/* 03. Entrepreneurial Experience */}
            <div className="experience-card">
              <div className="experience-card-top">
                <div className="experience-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="experience-card-num">03</span>
              </div>
              <h3 className="experience-card-title">Entrepreneurial Experience</h3>
              <p className="experience-card-desc">
                Building Qodex Software and exploring how technology can solve operational challenges for businesses and startups.
              </p>
            </div>

            {/* 04. Technical Problem-Solving */}
            <div className="experience-card">
              <div className="experience-card-top">
                <div className="experience-card-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="experience-card-num">04</span>
              </div>
              <h3 className="experience-card-title">Technical Problem-Solving</h3>
              <p className="experience-card-desc">
                Debugging complex application issues, improving workflows, and integrating different technologies into functional systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          06. Services Section (Exact from index.html)
          ====================================================================== */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Core Capabilities</span>
              <div className="watermark-outline-left">Services</div>
              <h2 className="section-solid-title">Turning Business Needs Into Digital Solutions</h2>
            </div>
            <Link href="/services" className="btn-outline">
              SEE ALL SERVICES
            </Link>
          </div>
          <p className="section-lead-desc">
            I help transform ideas and business challenges into practical software solutions through modern engineering and technology.
          </p>

          <div className="services-grid-3">
            {/* Card 1: Mobile App Development */}
            <div className="service-card">
              <div className="service-header-row">
                <div className="service-icon-box">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="service-num">01</span>
              </div>
              <h3 className="service-title">Mobile App Development</h3>
              <p className="service-desc">
                Building modern, responsive, cross-platform mobile applications using Flutter and Dart for Android and iOS.
              </p>
              <div className="service-tags">
                <span className="service-tag">Flutter</span>
                <span className="service-tag">Dart</span>
                <span className="service-tag">Firebase</span>
                <span className="service-tag">Supabase</span>
                <span className="service-tag">API Integration</span>
              </div>
            </div>

            {/* Card 2: Custom Software Development */}
            <div className="service-card">
              <div className="service-header-row">
                <div className="service-icon-box">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span className="service-num">02</span>
              </div>
              <h3 className="service-title">Custom Software Development</h3>
              <p className="service-desc">
                Developing tailored software solutions, business management systems, and web applications that streamline workflows and solve real-world business problems.
              </p>
              <div className="service-tags">
                <span className="service-tag">Custom Solutions</span>
                <span className="service-tag">Backend Integration</span>
                <span className="service-tag">Database Design</span>
                <span className="service-tag">REST APIs</span>
              </div>
            </div>

            {/* Card 3: AI-Powered Solutions */}
            <div className="service-card">
              <div className="service-header-row">
                <div className="service-icon-box">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <span className="service-num">03</span>
              </div>
              <h3 className="service-title">AI-Powered Solutions</h3>
              <p className="service-desc">
                Exploring and developing AI-powered tools and intelligent software features that automate repetitive tasks, improve productivity, and make business operations more efficient.
              </p>
              <div className="service-tags">
                <span className="service-tag">AI Integration</span>
                <span className="service-tag">Workflow Automation</span>
                <span className="service-tag">Intelligent Tools</span>
                <span className="service-tag">API Integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          07. More Than Code — Guiding Principles (Exact from index.html)
          ====================================================================== */}
      <section className="approach-section" id="approach">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Guiding Principles</span>
              <div className="watermark-outline-left">Philosophy</div>
              <h2 className="section-solid-title">More Than Code</h2>
            </div>
          </div>

          {/* Central Philosophy Quote */}
          <div className="approach-quote-box">
            <div className="approach-quote-icon" aria-hidden="true">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <div className="approach-quote-text">
              &quot;I don&apos;t believe great engineering is measured by how much code we write. It&apos;s measured by the problems we solve and the value we create.&quot;
            </div>
          </div>

          {/* 4 Principle Pillars Grid */}
          <div className="approach-grid">
            <div className="approach-card">
              <div className="approach-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="approach-card-title">Solutions, Not Just Features</h3>
              <p className="approach-card-text">
                Every feature should have a purpose and solve a meaningful problem.
              </p>
            </div>

            <div className="approach-card">
              <div className="approach-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="approach-card-title">Engineering with Intention</h3>
              <p className="approach-card-text">
                I prioritize thoughtful architecture, clean implementation, and maintainable solutions.
              </p>
            </div>

            <div className="approach-card">
              <div className="approach-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="approach-card-title">Curiosity That Drives Innovation</h3>
              <p className="approach-card-text">
                I continuously explore technologies and challenge conventional ways of solving problems.
              </p>
            </div>

            <div className="approach-card">
              <div className="approach-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="approach-card-title">Impact Beyond Technology</h3>
              <p className="approach-card-text">
                I build with real users, business requirements, and long-term value in mind.
              </p>
            </div>
          </div>

          {/* Tagline Banner */}
          <div className="approach-manifesto-bar">
            <span className="approach-manifesto-text">Think Beyond the Code</span>
            <span className="approach-manifesto-dot">&#9679;</span>
            <span className="approach-manifesto-text">Build Beyond Expectations</span>
          </div>
        </div>
      </section>

      {/* ======================================================================
          08. Achievements & Leadership Section (Exact from index.html)
          ====================================================================== */}
      <section className="achievements-section" id="achievements">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Milestones &amp; Community</span>
              <div className="watermark-outline-left">Honors</div>
              <h2 className="section-solid-title">Experiences That Shape My Journey</h2>
            </div>
          </div>
          <p className="section-lead-desc">
            Key leadership roles, startup competitions, and innovation awards that reflect my commitment to community and engineering excellence.
          </p>

          <div className="achievements-grid">
            {/* Item 1 */}
            <div className="achievement-card">
              <div className="achievement-card-top">
                <span className="achievement-badge-pill">Leadership</span>
                <div className="achievement-icon">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="achievement-title">Vice President — ITEQ</h3>
              <p className="achievement-desc">
                Contributing to student technology initiatives, coordination, and community activities.
              </p>
            </div>

            {/* Item 2 */}
            <div className="achievement-card">
              <div className="achievement-card-top">
                <span className="achievement-badge-pill">Startup Finalist</span>
                <div className="achievement-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="achievement-title">Noor-Find Your Light — SEIC Karachi Finalist</h3>
              <p className="achievement-desc">
                Contributed to an Anonymous Mental Health Wellness startup concept that reached the final pitching stage.
              </p>
            </div>

            {/* Item 3 */}
            <div className="achievement-card">
              <div className="achievement-card-top">
                <span className="achievement-badge-pill">1st Place Winner</span>
                <div className="achievement-icon">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
                  </svg>
                </div>
              </div>
              <h3 className="achievement-title">Optica Fest — First Place</h3>
              <p className="achievement-desc">
                Co-Lead of the team recognized for the most innovative idea.
              </p>
            </div>

            {/* Item 4 */}
            <div className="achievement-card">
              <div className="achievement-card-top">
                <span className="achievement-badge-pill">Discussion Lead</span>
                <div className="achievement-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
                  </svg>
                </div>
              </div>
              <h3 className="achievement-title">Qodex Gen-Z Talk Panel</h3>
              <p className="achievement-desc">
                Lead a discussion initiative focused on engaging the younger generation.
              </p>
            </div>

            {/* Item 5 */}
            <div className="achievement-card">
              <div className="achievement-card-top">
                <span className="achievement-badge-pill">Exhibition</span>
                <div className="achievement-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="achievement-title">OP Expo 2026</h3>
              <p className="achievement-desc">
                Participated in university technology exhibition activities through the Qodex Software stall.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          09. Currently Exploring Section (Exact from index.html)
          ====================================================================== */}
      <section className="exploring-section" id="exploring">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Continuous Learning</span>
              <div className="watermark-outline-left">R&amp;D</div>
              <h2 className="section-solid-title">Always Learning. Always Building.</h2>
            </div>
          </div>
          <p className="section-lead-desc">
            My curiosity extends beyond the technologies I currently use. I&apos;m continuously exploring new areas of engineering to expand what I can build.
          </p>

          <div className="exploring-grid">
            {/* Item 1 */}
            <div className="exploring-card">
              <div className="exploring-card-top">
                <span className="exploring-status">
                  <span className="exploring-pulse-dot"></span>
                  Active Exploration
                </span>
                <div className="exploring-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="exploring-title">AI in Software Engineering</h3>
              <p className="exploring-desc">
                Exploring AI-assisted development, repository understanding, and intelligent engineering workflows.
              </p>
            </div>

            {/* Item 2 */}
            <div className="exploring-card">
              <div className="exploring-card-top">
                <span className="exploring-status">
                  <span className="exploring-pulse-dot"></span>
                  Active Exploration
                </span>
                <div className="exploring-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
              </div>
              <h3 className="exploring-title">System Design &amp; Scalability</h3>
              <p className="exploring-desc">
                Deepening my understanding of backend architecture, distributed systems, and scalable applications.
              </p>
            </div>

            {/* Item 3 */}
            <div className="exploring-card">
              <div className="exploring-card-top">
                <span className="exploring-status">
                  <span className="exploring-pulse-dot"></span>
                  Active Exploration
                </span>
                <div className="exploring-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                </div>
              </div>
              <h3 className="exploring-title">Product Engineering</h3>
              <p className="exploring-desc">
                Exploring how to transform ideas into useful, sustainable digital products.
              </p>
            </div>

            {/* Item 4 */}
            <div className="exploring-card">
              <div className="exploring-card-top">
                <span className="exploring-status">
                  <span className="exploring-pulse-dot"></span>
                  Active Exploration
                </span>
                <div className="exploring-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="exploring-title">Entrepreneurship</h3>
              <p className="exploring-desc">
                Learning to identify real-world problems and build technology ventures around meaningful solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          10. Bottom CTA Banner (Get In Touch - Exact from index.html)
          ====================================================================== */}
      <section className="cta-banner-section" id="contact">
        <div className="container">
          <div className="cta-banner-card">
            {/* Left Text Content */}
            <div className="cta-banner-content">
              <span className="cta-banner-kicker">GET IN TOUCH</span>
              <h2 className="cta-banner-title">Let’s talk about your project</h2>
              <p className="cta-banner-desc">
                Every meaningful product starts with an idea. Whether you&apos;re looking for a development partner, exploring a collaboration, or discussing an exciting opportunity, I&apos;d love to hear from you.
              </p>
              <Link href="/contact" className="btn-primary">
                LET&apos;S TALK
              </Link>
            </div>

            {/* Right Portrait Photo */}
            <div className="cta-banner-img">
              <img src="/assets/images/get_in_touch_user.jpg" alt="Zahid Ali" width={420} height={420} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
