'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isSolo = project.type === 'personal';

  return (
    <div
      className="modal-backdrop active"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalProjectTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        zIndex: 9999,
        padding: '30px 16px',
        overflowY: 'auto',
        alignItems: 'flex-start'
      }}
    >
      <div
        className="modal-dialog"
        style={{
          maxWidth: 820,
          width: '100%',
          margin: '20px auto 40px',
          maxHeight: 'none',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          backgroundColor: '#11212D',
          border: '1px solid rgba(74, 92, 106, 0.4)',
          boxShadow: '0 25px 60px rgba(6, 20, 27, 0.9)'
        }}
      >
        {/* Header */}
        <div
          className="modal-header"
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--border-subtle)',
            backgroundColor: '#11212D'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
              <span
                style={{
                  color: 'var(--color-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {project.category}
              </span>
              <span
                className={`project-type-badge ${isSolo ? 'badge-personal' : 'badge-collab'}`}
                style={{ fontSize: '0.72rem', padding: '3px 10px' }}
              >
                {project.projectType}
              </span>
            </div>
            <h3
              className="modal-title"
              id="modalProjectTitle"
              style={{
                fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
                fontWeight: 800,
                color: 'var(--text-white)'
              }}
            >
              {project.title}
            </h3>
            <div
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-dim)',
                marginTop: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 6
              }}
            >
              <svg style={{ width: 15, height: 15 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span><strong>Role:</strong> {project.role}</span>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close project modal"
            onClick={onClose}
            style={{ alignSelf: 'flex-start' }}
          >
            <svg style={{ width: 22, height: 22 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" style={{ padding: '24px 28px', maxHeight: '72vh', overflowY: 'auto' }}>
          {/* Project Image Banner - Full display without cropping */}
          <div
            style={{
              width: '100%',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: 24,
              border: '1px solid var(--border-subtle)',
              backgroundColor: '#07090e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxHeight: 420
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: 420,
                objectFit: 'contain',
                display: 'block',
                backgroundColor: '#07090e'
              }}
            />
          </div>

          {/* Problem & Challenge */}
          {project.problem && (
            <div
              style={{
                marginBottom: 24,
                padding: '18px 20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(74, 92, 106, 0.18)',
                border: '1px solid rgba(155, 168, 171, 0.35)'
              }}
            >
              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  color: '#CCD0CF',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <svg style={{ width: 18, height: 18, color: '#9BA8AB' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Problem &amp; Challenge
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                {project.problem}
              </p>
            </div>
          )}

          {/* Architecture & Overview */}
          <div
            style={{
              marginBottom: 24,
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(37, 55, 69, 0.25)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <h4
              style={{
                fontSize: '0.9rem',
                fontWeight: 800,
                color: 'var(--text-white)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <svg style={{ width: 18, height: 18, color: '#9BA8AB' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              {project.descHeading || 'Architecture & Technical Overview'}
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7, margin: 0 }}>
              {project.desc}
            </p>
          </div>

          {/* Outcomes & Impact */}
          {project.outcomes && project.outcomes.length > 0 && (
            <div
              style={{
                marginBottom: 24,
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(37, 55, 69, 0.35)',
                border: '1px solid rgba(155, 168, 171, 0.35)'
              }}
            >
              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  color: '#CCD0CF',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <svg style={{ width: 18, height: 18, color: '#CCD0CF' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Outcome &amp; Impact
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.75 }}>
                {project.outcomes.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Metrics Highlight */}
          {project.metrics && (
            <div
              style={{
                marginBottom: 24,
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(37, 55, 69, 0.45)',
                border: '1px solid rgba(155, 168, 171, 0.25)',
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>⚡</span>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 800, color: '#9BA8AB', letterSpacing: '1px', display: 'block' }}>
                  Key Production Metric
                </span>
                <span style={{ color: 'var(--text-white)', fontSize: '0.9rem', fontWeight: 600 }}>
                  {project.metrics}
                </span>
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div style={{ marginTop: 20 }}>
            <h4
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: 12
              }}
            >
              Technologies &amp; Architecture Tools
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {project.stack.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-white)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '18px 28px',
            borderTop: '1px solid var(--border-subtle)',
            backgroundColor: '#11212D',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12
          }}
        >
          <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
            Engineered by <strong>Zahid Ali</strong>
          </span>
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="btn-outline"
              onClick={onClose}
              style={{ padding: '10px 20px', fontSize: '0.85rem' }}
            >
              CLOSE
            </button>
            <Link
              href="/contact"
              onClick={onClose}
              className="btn-primary"
              style={{ padding: '10px 24px', fontSize: '0.85rem' }}
            >
              DISCUSS THIS ARCHITECTURE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
