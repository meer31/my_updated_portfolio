'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/components/ClientShell';

export default function ContactPage() {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in your name, email, and message.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast(`Thank you ${formData.name}! Your message has been received.`);
      setFormData({
        name: '',
        email: '',
        budget: '',
        message: ''
      });
    }, 600);
  };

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
            <span className="breadcrumb-current">CONTACT</span>
          </nav>

          <div className="watermark-heading-wrap">
            <div className="watermark-outline">Contact</div>
            <h1 className="watermark-solid-title">Contact</h1>
          </div>
        </div>
      </section>

      {/* ======================================================================
          3 Contact Cards
          ====================================================================== */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-cards-grid">
            {/* Card 1: Physical Address */}
            <div className="contact-info-card">
              <div className="contact-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="contact-card-title">Physical Address</h3>
              <div className="contact-card-lines">
                House B#3 near seerani masjid.<br />
                Hussainabad, Afzal Shah Town Nawabshah<br />
                52371
              </div>
            </div>

            {/* Card 2: Email Address */}
            <div className="contact-info-card">
              <div className="contact-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="contact-card-title">Email Address</h3>
              <div className="contact-card-lines">
                <a href="mailto:info@company.com" style={{ color: 'inherit' }}>
                  zahidali0081507@gmail.com
                </a>
                <br />
                <a href="mailto:contact@company.com" style={{ color: 'inherit' }}>
                  info@qodex-software.com
                </a>
              </div>
            </div>

            {/* Card 3: Phone Numbers */}
            <div className="contact-info-card">
              <div className="contact-card-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="contact-card-title">Phone Numbers</h3>
              <div className="contact-card-lines">
                <a href="tel:15551234567" style={{ color: 'inherit' }}>
                  +92 311 0233091
                </a>
                <br />
                <a href="tel:18001234567" style={{ color: 'inherit' }}>
                  +92 309 3946832
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Layout */}
          <div className="contact-form-layout">
            {/* Left Intro Column */}
            <div className="contact-form-intro">
              <span className="intro-kicker">GET IN TOUCH</span>
              <h2 className="intro-title">Let’s talk about your project</h2>
              <p className="intro-desc">
                Whether you need to architect distributed systems, design modern digital experiences, or have a custom project inquiry, send a message and let&apos;s build something exceptional.
              </p>

              <div className="contact-showcase-box">
                <div className="contact-showcase-photo">
                  <img src="/assets/images/get_in_touch_user.jpg" alt="Zahid Ali" className="contact-featured-img" />
                  <div className="contact-status-badge">
                    <span className="status-indicator-dot"></span>
                    <span>Available for New Projects</span>
                  </div>
                </div>
                <div className="contact-showcase-info">
                  <h4 className="showcase-author-name">Zahid Ali</h4>
                  <p className="showcase-author-desc">
                    Software Engineer &amp; Product Builder. Reach out directly for AI-enabled development, product architecture consulting, or project collaborations.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div>
              <form id="contactProjectForm" className="persona-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <input
                    type="text"
                    id="senderName"
                    name="name"
                    className="form-input"
                    placeholder="Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    id="senderEmail"
                    name="email"
                    className="form-input"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                {/* <div className="form-group">
                  <select
                    id="projectBudget"
                    name="budget"
                    className="form-select"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="" disabled>Select Budget Range (Optional)</option>
                    <option value="500-1000">$500 – $1,000</option>
                    <option value="1000-3000">$1,000 – $3,000</option>
                    <option value="3000-5000">$3,000 – $5,000</option>
                    <option value="5000-10000">$5,000 – $10,000</option>
                    <option value="10000+">$10,000+</option>
                  </select>
                </div> */}

                <div className="form-group">
                  <textarea
                    id="senderMessage"
                    name="message"
                    className="form-textarea"
                    placeholder="Comment or Message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <div className="form-btn-wrap">
                  <button type="submit" className="btn-primary" style={{ padding: '15px 36px' }} disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
