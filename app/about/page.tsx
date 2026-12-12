import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Zahid Ali | Software Engineer, Developer & Founder',
  description:
    'Discover the story, mission, goals, education, and leadership of Zahid Ali — Software Engineer and Founder of Qodex Software.'
};

export default function AboutPage() {
  return (
    <>
      {/* ======================================================================
          Page Hero Header
          ====================================================================== */}
      <section className="page-header-section">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">HOME</Link>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-current">ABOUT</span>
          </nav>

          {/* Watermark Heading */}
          <div className="watermark-heading-wrap">
            <div className="watermark-outline">About</div>
            <h1 className="watermark-solid-title">About Me</h1>
          </div>

          <div style={{ marginTop: 10, marginBottom: 14 }}>
            <span className="section-kicker" style={{ fontSize: '0.95rem', letterSpacing: '2px' }}>
              THE ENGINEER BEHIND THE IDEAS
            </span>
          </div>

          <p className="page-lead-desc" style={{ maxWidth: 840 }}>
            I&apos;m <strong>Zahid Ali</strong>, a Software Engineer, Developer, and Founder of <strong>Qodex Software</strong>. I enjoy engineering digital products, exploring emerging technologies, and transforming ideas into practical solutions. My journey in software development has been driven by curiosity, experimentation, and a genuine interest in solving real-world problems through technology.
          </p>

          <div
            style={{
              marginTop: 20,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              background: 'rgba(255, 90, 31, 0.1)',
              border: '1px solid rgba(255, 90, 31, 0.28)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.88rem',
              color: 'var(--text-white)',
              fontWeight: 700
            }}
          >
            <span>⚡</span> Software Engineer · Developer · Founder of Qodex Software
          </div>
        </div>
      </section>

      {/* ======================================================================
          01. My Story Section
          ====================================================================== */}
      <section className="about-story-section">
        <div className="container">
          <div className="about-story-grid">
            {/* Left: Portrait Photo with Glass Badge */}
            <div className="about-story-visual">
              <div className="about-story-img-wrap">
                <img
                  src="/assets/images/about_user.jpg"
                  alt="Zahid Ali — Software Engineer &amp; Founder"
                  width={540}
                  height={640}
                />
                <div className="about-story-badge">
                  <div className="about-story-badge-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="about-story-badge-title">Software Engineer</div>
                    <div className="about-story-badge-sub">2+ Years in Development</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Story Content */}
            <div className="about-story-content">
              <div className="section-watermark-box">
                <span className="section-kicker">Background &amp; Focus</span>
                <div className="watermark-outline-left">Story</div>
                <h2 className="section-solid-title">My Story</h2>
              </div>

              <div className="about-story-paragraphs">
                <p>
                  My interest in software engineering goes beyond writing code. I&apos;m fascinated by how technology, engineering principles, and creative thinking come together to solve meaningful problems.
                </p>
                <p>
                  Over the past two years, I&apos;ve focused on mobile development, modern website engineering, building cross-platform applications, integrating backend services, and working with different database technologies.
                </p>
                <p>
                  Through hands-on projects, I&apos;ve explored different aspects of software engineering, from application architecture and API development to database management and real-time communication.
                </p>
                <p>
                  Alongside engineering, I&apos;m building <strong>Qodex Software</strong>, a technology initiative focused on creating custom software, mobile applications, and AI-powered solutions for startups and growing businesses.
                </p>
                <p
                  style={{
                    fontWeight: 600,
                    color: 'var(--theme-slate-light)',
                    borderLeft: '3px solid var(--color-primary)',
                    paddingLeft: 16
                  }}
                >
                  I believe that becoming a better engineer means continuously questioning, experimenting, learning, and building.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          02. Core Pillars (Mission, Goals, Why Work With Me)
          ====================================================================== */}
      <section className="about-pillars-section">
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Core Principles</span>
              <div className="watermark-outline-left">Values</div>
              <h2 className="section-solid-title">Mission, Goals &amp; Philosophy</h2>
            </div>
          </div>
          <p className="section-lead-desc">
            The driving forces behind every line of code I write, product I architect, and collaboration I lead.
          </p>

          <div className="about-pillars-grid">
            {/* Card 1: My Mission */}
            <div className="about-pillar-card">
              <div className="about-pillar-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="about-pillar-title">My Mission</h3>
              <p className="about-pillar-text">
                To engineer meaningful digital solutions that solve real problems, simplify everyday operations, and create lasting value through technology.
              </p>
              <span className="about-pillar-tag">Purpose-Driven Engineering</span>
            </div>

            {/* Card 2: My Goals */}
            <div className="about-pillar-card">
              <div className="about-pillar-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="about-pillar-title">My Goals</h3>
              <p className="about-pillar-text">
                To grow as a software engineer, develop expertise in scalable systems and AI-driven technologies, and build innovative software products that make a meaningful difference.
              </p>
              <span className="about-pillar-tag">Scalability &amp; AI Innovation</span>
            </div>

            {/* Card 3: Why Work With Me? */}
            <div className="about-pillar-card">
              <div className="about-pillar-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="about-pillar-title">Why Work With Me?</h3>
              <p className="about-pillar-text">
                I believe great software starts with understanding the real problem, not just writing code. I focus on building thoughtful, reliable solutions, taking ownership, and creating products that deliver lasting value.
              </p>
              <span className="about-pillar-tag">Product-Mindset &amp; Ownership</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          03. Split Section: Education & Leadership/Recognition
          ====================================================================== */}
      <section className="about-split-section">
        <div className="container">
          <div className="about-split-grid">
            {/* Left: Education Card */}
            <div className="about-education-card">
              <div className="about-edu-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <span className="section-kicker" style={{ marginBottom: 8 }}>ACADEMIC BACKGROUND</span>
              <h2 className="about-edu-degree">Bachelor of Engineering in Software Engineering</h2>
              <div className="about-edu-uni">
                Quaid-e-Awam University of Engineering, Science and Technology (QUEST), Nawabshah
              </div>
              <div className="about-edu-status-badge">
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#CCD0CF', boxShadow: '0 0 8px #CCD0CF', display: 'inline-block' }}></span>
                Status: Final Year — Degree in Progress
              </div>
              <p className="about-edu-desc">
                Strong grounding in core software engineering disciplines including Software Architecture, Distributed Computing, Database Systems, Object-Oriented Analysis &amp; Design, and Algorithm Optimization.
              </p>
            </div>

            {/* Right: Leadership & Recognition */}
            <div className="about-recognition-card">
              <span className="section-kicker" style={{ marginBottom: 8 }}>IMPACT &amp; HONORS</span>
              <h2 className="section-solid-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', marginBottom: 10 }}>
                Leadership &amp; Recognition
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: 10 }}>
                Active leadership contributions, competitive hackathons, and community innovation achievements:
              </p>

              <div className="about-recognition-list">
                <div className="about-recognition-item">
                  <div className="about-recognition-bullet">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                  <div className="about-recognition-title">
                    Vice President — Innovative Technology Experts Quest (ITEQ)
                  </div>
                </div>

                <div className="about-recognition-item">
                  <div className="about-recognition-bullet">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                  <div className="about-recognition-title">
                    Noor-Find your Light — SEIC Karachi Finalist
                  </div>
                </div>

                <div className="about-recognition-item">
                  <div className="about-recognition-bullet">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                  <div className="about-recognition-title">
                    Optica Fest — First Place, Most Innovative Idea (Team Achievement)
                  </div>
                </div>

                <div className="about-recognition-item">
                  <div className="about-recognition-bullet">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                  <div className="about-recognition-title">
                    Lead Qodex Gen-Z Talk Panel
                  </div>
                </div>

                <div className="about-recognition-item">
                  <div className="about-recognition-bullet">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                  <div className="about-recognition-title">
                    Participated in OP Expo 2026 through the Qodex Software exhibition stall
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          04. Beyond Engineering
          ====================================================================== */}
      <section className="about-beyond-section">
        <div className="container">
          <div className="about-beyond-card">
            <span className="section-kicker">HOLISTIC MINDSET</span>
            <h2>Beyond Engineering</h2>
            <p>
              I believe entrepreneurship, leadership, and continuous learning are essential parts of becoming a well-rounded engineer.
            </p>
            <p>
              I&apos;m interested in building products, exploring business opportunities, collaborating with creative minds, and understanding how technology can create meaningful impact.
            </p>
            <div className="about-beyond-pillars-row">
              <div className="about-beyond-tag"><span>✦</span> Product Building</div>
              <div className="about-beyond-tag"><span>✦</span> Entrepreneurship &amp; Venture Creation</div>
              <div className="about-beyond-tag"><span>✦</span> Creative Collaboration</div>
              <div className="about-beyond-tag"><span>✦</span> Meaningful Real-World Impact</div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          05. Testimonial Section
          ====================================================================== */}
      <section className="container" style={{ padding: '0 24px' }}>
        <div className="testimonial-section" style={{ backgroundImage: "url('/assets/images/testimonial_bg.jpg')" }}>
          <div className="testimonial-bg-overlay"></div>
          <div className="testimonial-inner-grid">
            <div className="testimonial-left">
              <span className="testimonial-kicker">TESTIMONIALS</span>
              <h2 className="testimonial-title">Happy Clients</h2>
              <p className="testimonial-desc">
                Genuine feedback from team leaders, startup founders, and technical partners who have collaborated with me.
              </p>
            </div>

            <div className="testimonial-featured-card">
              <h3 className="testimonial-card-title">Amazing Experience</h3>
              <p className="testimonial-quote">
                &ldquo;Zahid Ali was highly cooperative and easy to work with throughout the project. They paid great attention to detail and remained open to feedback and revisions, ensuring everything aligned perfectly with the requirements. Communication was smooth, and all changes were handled professionally. The final result not only met but exceeded expectations I would gladly collaborate with them again.&rdquo;
              </p>
              <div className="testimonial-author-row">
                <div className="author-avatar">RM</div>
                <div className="author-details">
                  <div className="author-name">ADEEBA KALWAR</div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          06. Let's Connect CTA Banner
          ====================================================================== */}
      <section className="about-connect-section" id="connect">
        <div className="container">
          <div className="about-connect-card">
            <div className="about-connect-content">
              <span className="about-connect-kicker">COLLABORATION &amp; NETWORKING</span>
              <h2 className="about-connect-title">Let&apos;s Connect</h2>
              <p className="about-connect-desc">
                I&apos;m always open to connecting with engineers, founders, recruiters, and people who are passionate about technology and innovation. Let&apos;s exchange ideas, explore opportunities, and build something meaningful together.
              </p>
              <div className="about-connect-actions">
                <Link href="/contact" className="btn-primary" style={{ padding: '14px 28px' }}>
                  <span>GET IN TOUCH</span>
                  <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="https://www.linkedin.com/in/zahid-ali-7b000b2b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ padding: '14px 26px' }}
                >
                  <span>CONNECT ON LINKEDIN</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ padding: '14px 26px' }}
                >
                  <span>EXPLORE GITHUB</span>
                </a>
              </div>
            </div>

            <div className="about-connect-img">
              <img src="/assets/images/contact_cta_user.jpg" alt="Zahid Ali" width={420} height={420} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
