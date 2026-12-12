'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function BlogPage() {
  const [filter, setFilter] = useState<'all' | 'leadership' | 'engineering'>('all');

  const showArticle = filter === 'all' || filter === 'leadership';

  return (
    <>
      {/* ======================================================================
          Page Hero Header
          ====================================================================== */}
      <section className="page-header-section">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">HOME</Link>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-current">BLOG</span>
          </nav>

          <div className="watermark-heading-wrap">
            <div className="watermark-outline">Blog</div>
            <h1 className="watermark-solid-title">Blog</h1>
          </div>
        </div>
      </section>

      {/* ======================================================================
          Category Filter Tabs
          ====================================================================== */}
      <section className="container">
        <div className="blog-filter-bar">
          <button
            type="button"
            className={`filter-tab-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            ALL ARTICLES (1)
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${filter === 'leadership' ? 'active' : ''}`}
            onClick={() => setFilter('leadership')}
          >
            LEADERSHIP &amp; MENTORSHIP
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${filter === 'engineering' ? 'active' : ''}`}
            onClick={() => setFilter('engineering')}
          >
            ENGINEERING
          </button>
        </div>
      </section>

      {/* ======================================================================
          Blog Cards Grid (Real Published Articles)
          ====================================================================== */}
      <section className="news-section" style={{ paddingTop: 10 }}>
        <div className="container">
          {showArticle ? (
            <Link href="/blog/internship-retrospective" className="featured-article-card blog-article-card">
              <div className="featured-article-thumb">
                <img
                  src="/assets/images/article_internship.png"
                  alt="My First Internship Program Went Badly - Zahid Ali"
                />
              </div>
              <div className="featured-article-content">
                <span className="featured-article-tag">✦ ENGINEERING LEADERSHIP &amp; MENTORSHIP</span>
                <h2 className="featured-article-title">
                  My First Internship Program Went Badly. Here&apos;s What I Learned Running It for 24 Interns
                </h2>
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
          ) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-dim)' }}>
              No articles found in this category currently. Check back soon!
            </div>
          )}
        </div>
      </section>

      {/* ======================================================================
          Bottom CTA Banner
          ====================================================================== */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner-card">
            <div className="cta-banner-content">
              <span className="cta-banner-kicker">ENGINEERING NEWSLETTER</span>
              <h2 className="cta-banner-title">Stay ahead of the architectural curve</h2>
              <p className="cta-banner-desc">
                Subscribe to get notified about deep technical case studies, zero-downtime blueprints, and open-source releases directly to your inbox.
              </p>
              <Link href="/contact" className="btn-primary">
                GET IN TOUCH
              </Link>
            </div>

            <div className="cta-banner-img">
              <img src="/assets/images/contact_cta_user.jpg" alt="Zahid Ali" width={420} height={420} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
