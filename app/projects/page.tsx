'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/components/ClientShell';
import { soloProjectsList, collabProjectsList, allProjectsList, Project } from '@/data/projects';

export default function ProjectsPage() {
  const { openProject } = useApp();
  const [filter, setFilter] = useState<'all' | 'personal' | 'collab'>('all');

  const showSolo = filter === 'all' || filter === 'personal';
  const showCollab = filter === 'all' || filter === 'collab';

  const renderCard = (project: Project) => {
    const isSolo = project.type === 'personal';
    return (
      <div
        key={project.id}
        className="project-card-full project-filterable-card"
        onClick={() => openProject(project)}
        style={{ cursor: 'pointer' }}
      >
        <div className="showcase-thumb-wrap">
          <img src={project.image} alt={project.title} />
          <div
            className={`project-floating-badge project-type-badge ${
              isSolo ? 'badge-personal' : 'badge-collab'
            }`}
          >
            {isSolo ? '✦ Built By Me' : '👥 Team Collaboration'}
          </div>
          <div className="play-action-overlay" title="View Project Details">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        <div className="project-card-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span className="showcase-category">{project.category}</span>
            <span
              className={`project-type-badge ${isSolo ? 'badge-personal' : 'badge-collab'}`}
              style={{ fontSize: '0.68rem', padding: '2px 8px' }}
            >
              {isSolo ? 'Solo Project' : 'Team Contribution'}
            </span>
          </div>

          <h3 className="showcase-title">{project.title}</h3>

          <div className="project-role-text">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span><strong>Role:</strong> {project.role}</span>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginTop: 10, flexGrow: 1 }}>
            {project.problem}
          </p>

          <div className="project-tech-tags">
            {project.stack.slice(0, 5).map((tech, idx) => (
              <span key={idx} className="project-tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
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
            <span className="breadcrumb-current">PROJECTS</span>
          </nav>

          <div className="watermark-heading-wrap">
            <div className="watermark-outline">Works</div>
            <h1 className="watermark-solid-title">Projects</h1>
          </div>

          <p className="page-lead-desc">
            A comprehensive catalog of digital applications, production software, and systems engineering — categorized into independent solo projects and team collaborations.
          </p>
        </div>
      </section>

      {/* ======================================================================
          Interactive Category Filter Tabs
          ====================================================================== */}
      <section className="container">
        <div className="project-filter-bar">
          <button
            type="button"
            className={`filter-tab-btn project-filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            ALL PROJECTS (7)
          </button>
          <button
            type="button"
            className={`filter-tab-btn project-filter-btn ${filter === 'personal' ? 'active' : ''}`}
            onClick={() => setFilter('personal')}
          >
            ✦ BUILT BY ME (5)
          </button>
          <button
            type="button"
            className={`filter-tab-btn project-filter-btn ${filter === 'collab' ? 'active' : ''}`}
            onClick={() => setFilter('collab')}
          >
            👥 COLLABORATIONS (2)
          </button>
        </div>
      </section>

      {/* ======================================================================
          CATEGORY 1: BUILT BY ME (Solo Projects)
          ====================================================================== */}
      {showSolo && (
        <section className="showcase-section project-section-block" id="section-built-by-me" style={{ paddingTop: 10 }}>
          <div className="container">
            <div className="project-category-header">
              <div className="project-category-title-group">
                <div className="project-category-icon-box personal">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <h2 className="project-category-heading">Built By Me (Solo Projects)</h2>
                  <div className="project-category-subtitle">
                    Independent software products architected, engineered, and shipped 100% from scratch
                  </div>
                </div>
              </div>
              <span className="project-type-badge badge-personal">✦ 5 Solo Projects</span>
            </div>

            <div className="showcase-grid">
              {soloProjectsList.map(renderCard)}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================================
          CATEGORY 2: COLLABORATIVE & CLIENT WORK
          ====================================================================== */}
      {showCollab && (
        <section className="showcase-section project-section-block" id="section-collaborations" style={{ paddingTop: 10 }}>
          <div className="container">
            <div className="project-category-header">
              <div className="project-category-title-group">
                <div className="project-category-icon-box collab">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="project-category-heading">Collaborative &amp; Client Projects (Team Work)</h2>
                  <div className="project-category-subtitle">
                    Cross-functional products where I contributed as mobile architect, backend lead, or core engineer
                  </div>
                </div>
              </div>
              <span className="project-type-badge badge-collab">👥 2 Collaborations</span>
            </div>

            <div className="showcase-grid">
              {collabProjectsList.map(renderCard)}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================================
          CTA Banner Section (Let's Collaborate)
          ====================================================================== */}
      <section className="container" style={{ marginBottom: 80 }}>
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
            ✦ LET&apos;S COLLABORATE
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
            Have a Complex Project or Product in Mind?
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
            Whether you need a dedicated engineer to architect a software product from scratch or an experienced contributor to collaborate with your engineering team, let&apos;s talk.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 34px' }}>
              START A CONVERSATION
            </Link>
            <Link href="/services" className="btn-outline" style={{ padding: '14px 28px' }}>
              VIEW SERVICES
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
