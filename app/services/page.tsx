import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { servicesData } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services — Zahid Ali | Software Engineer & Product Builder',
  description:
    'Tailored software engineering, cross-platform Flutter mobile applications, modern web platforms, and intelligent AI-powered solutions designed to scale your business.'
};

export default function ServicesPage() {
  const getIcon = (num: string) => {
    switch (num) {
      case '01':
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
      case '02':
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        );
      case '03':
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      case '04':
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      case '05':
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        );
      default:
        return (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
    }
  };

  return (
    <>
      {/* ======================================================================
          Page Header
          ====================================================================== */}
      <section className="page-header-section">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">HOME</Link>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-current">SERVICES</span>
          </nav>

          <div className="watermark-heading-wrap">
            <div className="watermark-outline">Services</div>
            <h1 className="watermark-solid-title">Services</h1>
          </div>

          <p className="page-lead-desc">
            Tailored software engineering, cross-platform mobile applications, modern web platforms, and intelligent AI-powered solutions designed to scale your business.
          </p>
        </div>
      </section>

      {/* ======================================================================
          6 Services Grid
          ====================================================================== */}
      <section className="services-section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="services-grid-6">
            {servicesData.map((svc) => (
              <div key={svc.num} className="service-card">
                <div className="service-header-row">
                  <div className="service-icon-box">{getIcon(svc.num)}</div>
                  <span className="service-num">{svc.num}</span>
                </div>
                <h3 className="service-title">{svc.title}</h3>
                <p className="service-desc">{svc.desc}</p>
                <div className="service-tags">
                  {svc.tags.map((tag, idx) => (
                    <span key={idx} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================================
          CTA Consultation Banner
          ====================================================================== */}
      <section className="container" style={{ margin: '40px auto 60px' }}>
        <div
          style={{
            background: 'linear-gradient(145deg, #242f3d, #1a232f)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '56px 44px',
            textAlign: 'center',
            maxWidth: 900,
            margin: '0 auto',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)'
          }}
        >
          <span
            style={{
              color: 'var(--color-primary)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: 12
            }}
          >
            ✦ START A PROJECT
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 800,
              color: 'var(--text-white)',
              marginBottom: 16,
              lineHeight: 1.25
            }}
          >
            Ready to Build Your Next Product?
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.98rem',
              lineHeight: 1.7,
              margin: '0 auto 32px',
              maxWidth: 660
            }}
          >
            Whether you need a full mobile app engineered in Flutter, custom business software, or modern cloud architecture, let&apos;s discuss your requirements.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 34px' }}>
              GET IN TOUCH
            </Link>
            <Link href="/projects" className="btn-outline" style={{ padding: '14px 28px' }}>
              EXPLORE MY WORK
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================================
          Articles & Insights Section
          ====================================================================== */}
      <section className="news-section" style={{ paddingTop: 10, paddingBottom: 80 }}>
        <div className="container">
          <div className="section-header-wrap">
            <div className="section-watermark-box">
              <span className="section-kicker">Published Insights</span>
              <div className="watermark-outline-left">Articles</div>
              <h2 className="section-solid-title">Articles</h2>
            </div>
            <Link href="/blog" className="btn-outline">
              VIEW ALL ARTICLES
            </Link>
          </div>

          <Link href="/blog/internship-retrospective" className="featured-article-card">
            <div className="featured-article-thumb">
              <img src="/assets/images/article_internship.png" alt="My First Internship Program Went Badly - Zahid Ali" />
            </div>
            <div className="featured-article-content">
              <span className="featured-article-tag">✦ ENGINEERING LEADERSHIP &amp; MENTORSHIP</span>
              <h3 className="featured-article-title">
                My First Internship Program Went Badly. Here&apos;s What I Learned Running It for 24 Interns
              </h3>
              <p className="featured-article-excerpt">
                I ran my first-ever internship program with 24 interns across four tracks: AI, web, mobile, and software development. It was planned as a 4-week remote program. It took 6 weeks, and a lot of it did not go the way I expected. Here is an honest retrospective on what went wrong, what I learned, and what I&apos;d do differently.
              </p>
              <div className="featured-article-meta">
                <span>By Zahid Ali (Founder, Qodex)</span>
                <span>•</span>
                <span>Oct 2026</span>
                <span>•</span>
                <span>6 min read</span>
              </div>
              <div className="article-read-btn">
                <span>READ COMPLETE RETROSPECTIVE</span>
                <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
