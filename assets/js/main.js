/**
 * PERSONA - Senior Software Engineer & Architect Portfolio
 * Interactive Functionality & Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initBackToTop();
  initAnimatedCounters();
  initSearchModal();
  initProjectModal();
  initContactForm();
  initBlogFilters();
  initProjectFilters();
  initWhatsAppFloat();
});

/* --------------------------------------------------------------------------
   Mobile Navigation Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    const isExpanded = navMenu.classList.contains('mobile-open');
    toggleBtn.setAttribute('aria-expanded', isExpanded);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggleBtn.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('mobile-open');
    }
  });
}

/* --------------------------------------------------------------------------
   Back to Top Floating Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   Animated Number Counters (Intersection Observer)
   -------------------------------------------------------------------------- */
function initAnimatedCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => observer.observe(stat));

  function animateValue(el) {
    const rawTarget = el.getAttribute('data-target') || el.innerText;
    const target = parseInt(rawTarget.replace(/\D/g, ''), 10);
    const suffix = el.getAttribute('data-suffix') !== null ? el.getAttribute('data-suffix') : '';
    if (isNaN(target)) return;

    let current = 0;
    const duration = 1600;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      current = Math.floor(easeProgress * target);
      const displaySuffix = suffix ? (suffix.trim() === '+' ? '+' : (suffix.startsWith(' ') ? suffix : ' ' + suffix)) : '';
      el.textContent = current.toLocaleString() + displaySuffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target.toLocaleString() + displaySuffix;
      }
    }

    requestAnimationFrame(updateCounter);
  }
}

/* --------------------------------------------------------------------------
   Interactive Search Modal
   -------------------------------------------------------------------------- */
const siteSearchData = [
  { title: "Mobile App Development (Flutter & Dart)", category: "Service", url: "services.html" },
  { title: "Custom Software Development & REST APIs", category: "Service", url: "services.html" },
  { title: "AI-Powered Solutions & Intelligent Tools", category: "Service", url: "services.html" },
  { title: "Website Development & Landing Pages", category: "Service", url: "services.html" },
  { title: "UI/UX Design & Prototyping", category: "Service", url: "services.html" },
  { title: "App Maintenance & Support", category: "Service", url: "services.html" },
  { title: "Projects & Collaborations Portfolio", category: "Projects", url: "projects.html" },
  { title: "Qodex AutoBike — Motorcycle Dealership App", category: "Solo Project", url: "projects.html#section-built-by-me" },
  { title: "Qodex CafeFlow — Offline Desktop POS & Inventory", category: "Solo Project", url: "projects.html#section-built-by-me" },
  { title: "Qodex Software — Company Website (Next.js)", category: "Solo Project", url: "projects.html#section-built-by-me" },
  { title: "Event Management System (Flutter & Firebase)", category: "Solo Project", url: "projects.html#section-built-by-me" },
  { title: "Noor (نور) — Mental Wellness App", category: "Solo Project", url: "projects.html#section-built-by-me" },
  { title: "MilKar Chalo — Ride-Sharing Mobile App", category: "Collaboration", url: "projects.html#section-collaborations" },
  { title: "Flacron Auto Social — AI Social Media Automation", category: "Collaboration", url: "projects.html#section-collaborations" },
  { title: "Technical Expertise & Engineering Stack", category: "Skills", url: "index.html#skills" },
  { title: "Engineering Experience Beyond Code", category: "Experience", url: "index.html#experience" },
  { title: "Achievements & Leadership Milestones", category: "Leadership", url: "index.html#achievements" },
  { title: "Philosophy & Approach — More Than Code", category: "Philosophy", url: "index.html#approach" },
  { title: "Currently Exploring & Continuous R&D", category: "Exploring", url: "index.html#exploring" },
  { title: "Pricing & Engagement Plans", category: "Pricing", url: "services.html#pricing" },
  { title: "Article: My First Internship Program Went Badly (24 Interns Retrospective)", category: "Article", url: "blog-post.html" },
  { title: "About Zahid Ali — Software Engineer & Founder Qodex", category: "About", url: "about.html" },
  { title: "Contact & Project Inquiry", category: "Contact", url: "contact.html" }
];

function initSearchModal() {
  const searchToggle = document.querySelector('.search-toggle-btn');
  const searchModal = document.getElementById('searchModal');
  if (!searchToggle || !searchModal) return;

  const searchInput = document.getElementById('siteSearchInput');
  const resultsContainer = document.getElementById('searchResults');
  const closeBtn = searchModal.querySelector('.modal-close-btn');

  function openSearch() {
    searchModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput && searchInput.focus(), 100);
    renderResults(siteSearchData);
  }

  function closeSearch() {
    searchModal.classList.remove('active');
    document.body.style.overflow = '';
    if (searchInput) searchInput.value = '';
  }

  searchToggle.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('active')) {
      closeSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        renderResults(siteSearchData);
        return;
      }
      const filtered = siteSearchData.filter(item => 
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );
      renderResults(filtered);
    });
  }

  function renderResults(items) {
    if (!resultsContainer) return;
    if (!items.length) {
      resultsContainer.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-dim);">No matching results found</div>';
      return;
    }
    resultsContainer.innerHTML = items.map(item => `
      <a href="${item.url}" class="search-result-item" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-radius: 8px; margin-bottom: 6px; background-color: rgba(255,255,255,0.03); border: 1px solid var(--border-subtle); color: var(--text-white); transition: all 0.2s;">
        <div>
          <span style="font-weight: 700; font-size: 0.95rem;">${item.title}</span>
        </div>
        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 800; color: var(--color-primary); background: rgba(35, 83, 71, 0.35); padding: 4px 10px; border-radius: 9999px;">${item.category}</span>
      </a>
    `).join('');
  }
}

/* --------------------------------------------------------------------------
   Project Lightbox Modal
   -------------------------------------------------------------------------- */
const projectDetailsData = {
  "autobike": {
    title: "Qodex AutoBike",
    category: "Mobile Application",
    projectType: "Built By Me (Solo Project)",
    role: "Solo Mobile Architect & Flutter Developer",
    image: "assets/images/project_autobike.jpg",
    problem: "Manual showroom management makes tracking bikes, customers, sales, and outstanding payments difficult.",
    descHeading: "Architecture & Technical Overview",
    desc: "Built with a modular architecture using Provider for state management and Supabase for backend, authentication, and database operations.",
    outcomes: [
      "Centralized showroom management into a single mobile dashboard.",
      "Organized bike inventory and comprehensive customer records.",
      "Simplified sales tracking and real-time profit analytics.",
      "Improved visibility and tracking of outstanding credit (udhar) payments."
    ],
    metrics: "Production-ready dealership management system covering inventory, sales, and customer khata.",
    stack: ["Flutter", "Dart", "Provider", "Supabase", "Firebase"]
  },
  "cafeflow": {
    title: "Qodex CafeFlow",
    category: "Desktop Application",
    projectType: "Built By Me (Solo Project)",
    role: "Solo Desktop & POS Developer",
    image: "assets/images/project_cafeflow.jpg",
    problem: "Manual order processing and record-keeping make daily cafe operations time-consuming and difficult to manage.",
    descHeading: "Architecture & Technical Overview",
    desc: "Developed using a modular application structure, Provider for state management, and SQLite for local data storage with integrated ESC/POS thermal receipt printing.",
    outcomes: [
      "Simplified cafe sales and order workflows.",
      "Organized product catalog and shift transaction records.",
      "Centralized 100% offline-first local data management.",
      "Streamlined everyday POS workflows with instant thermal receipt printing."
    ],
    metrics: "100% Offline-First POS, zero internet required, instant thermal print, live shift tracking.",
    stack: ["Flutter", "Dart", "Provider", "SQLite", "ESC/POS", "Windows"]
  },
  "qodex-web": {
    title: "Qodex Software: Company Website",
    category: "Web Application / Agency Website",
    projectType: "Built By Me (Solo Project)",
    role: "Founder & Lead Full-Stack Engineer",
    image: "assets/images/project_qodex_website.jpg",
    problem: "Qodex Software needed a professional online presence to win clients in the USA and UAE. The goal was a fast, trustworthy, search-friendly website that turns visitors into leads.",
    descHeading: "Architecture & Technical Overview",
    desc: "Multi-section marketing site built with Next.js 14/15: Hero, Services, About, Portfolio, Pricing, Contact. SEO-first setup with comprehensive metadata and Google Search Console integration. Fully responsive UI with a glass-style navbar, an animated hero, and conversion CTAs ('Start a Project', 'Book a Meeting'). Deployed on Vercel with a custom domain configured through Namecheap.",
    outcomes: [
      "Live in production on a custom domain.",
      "Fully indexed and tracked through Google Search Console.",
      "Optimized for international conversion with clear CTAs and appointment booking."
    ],
    metrics: "Live in Production on Custom Domain, Indexed on Google Search Console, High PageSpeed score.",
    stack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Vercel", "Google Search Console", "Namecheap"]
  },
  "event-system": {
    title: "Event Management System",
    category: "Mobile Application",
    projectType: "Built By Me (Solo Project)",
    role: "Solo Mobile Developer & UI Designer",
    image: "assets/images/project_event_management.jpg",
    problem: "Managing event information and related activities manually can be time-consuming and difficult to organize.",
    descHeading: "Architecture & Technical Overview",
    desc: "Developed using Flutter with Provider for state management and Firebase for backend services, real-time ticket booking, and data integration.",
    outcomes: [
      "Organized event-related information and multi-category event discovery.",
      "Simplified event discovery, nearby venue mapping, and ticket booking workflows.",
      "Integrated seamless Firebase cloud authentication and data services.",
      "Improved application structure and user experience for event attendees and organizers."
    ],
    metrics: "Instant event discovery, nearby venue mapping, and easy ticket booking & management.",
    stack: ["Flutter", "Dart", "Provider", "Firebase", "Firestore", "Authentication"]
  },
  "noor": {
    title: "Noor (نور) — Bilingual Mental Wellness App",
    category: "Mobile Application / HealthTech",
    projectType: "Built By Me (Solo Project)",
    role: "Founder & Lead Mobile Engineer",
    image: "assets/images/project_noor.jpg",
    problem: "Pakistan mein 24M log mental health support chahte hain, lekin 90% ko ilaaj nahi milta. Stigma, cost aur language barriers sabse bade masle hain, aur existing apps English-only aur USD mein hain.",
    descHeading: "Architecture & Technical Overview",
    desc: "Flutter app with Supabase backend (anonymous auth, real-time peer circles, Row Level Security). English aur Urdu (RTL) do alag editions hain. 12-segment onboarding user ko sahi peer circle mein assign karta hai, aur crisis screen hamesha available hai.",
    outcomes: [
      "Built full interactive prototype (mood tracker, 5 clinically-backed exercises, peer circles).",
      "Scaffolded clean Flutter structure, strategy documentation, and investor pitch deck.",
      "Selected and applied for National Incubation Center (NIC) Hyderabad Cohort 9.",
      "Entire architecture operates at PKR 0/month in pre-launch stage."
    ],
    metrics: "100% Anonymous, Urdu-First & English, PKR 0/month operating cost, NIC Hyderabad Cohort 9 applicant.",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Realtime", "PostHog", "Sentry", "Noto Nastaliq Urdu"]
  },
  "milkar-chalo": {
    title: "MilKar Chalo — Ride-Sharing Mobile App",
    category: "Mobile Application & Web Platform",
    projectType: "Collaborative Project",
    role: "Core Mobile & Backend Contributor (Team Project)",
    image: "assets/images/project_milkar_chalo.png",
    problem: "Informal ride-sharing methods lack organized driver verification, booking management, and live ride tracking.",
    descHeading: "My Contribution & Engineering",
    desc: "Developed driver onboarding and vehicle registration flows. Fixed ride posting, search, and booking workflows. Implemented booking request Accept/Reject functionality. Developed admin driver approval and management features. Integrated Google Maps and Socket.IO for real-time live ride tracking. Worked on REST APIs, database migrations, and authentication.",
    outcomes: [
      "Completed the end-to-end ride booking and tracking workflow.",
      "Enabled admin management of pending and approved drivers.",
      "Fixed 6 reported critical application bugs.",
      "Automated database migrations and handed over project through GitHub with setup documentation."
    ],
    metrics: "Full end-to-end ride booking completed, live Socket.IO & GPS tracking, 6 critical bugs resolved.",
    stack: ["Flutter", "Dart", "Node.js", "Express.js", "Socket.IO", "MySQL", "Google Maps", "JWT", "Flutter Web", "Postman"]
  },
  "flacron": {
    title: "Flacron Auto Social — AI Social Media Automation",
    category: "SaaS Platform & AI Automation",
    projectType: "Collaborative Project",
    role: "Backend Lead & Cloud Architect (Team Project)",
    image: "assets/images/project_flacron.jpg",
    problem: "Businesses manage Facebook, Instagram, X and LinkedIn in separate tools. Flacron Auto Social brings content creation, scheduling, analytics and team approval into one workspace.",
    descHeading: "My Contribution & Cloud Architecture",
    desc: "Built the entire Firebase backend (31 Cloud Functions in TypeScript): role-based team workspaces, OAuth for Meta, X and LinkedIn with encrypted tokens, scheduled auto-publishing with retries, Stripe billing integration, and Gemini AI content generation.",
    outcomes: [
      "Secure multi-tenant backend with zero TypeScript compile errors.",
      "Automated workspace provisioning for new users upon signup.",
      "Streamlined team collaboration with multi-network approval and publishing controls."
    ],
    metrics: "31 TypeScript Cloud Functions, 0 compile errors, automated multi-network publishing, AI content generation.",
    stack: ["Firebase Cloud Functions", "TypeScript", "Firestore", "Stripe", "Gemini API", "Meta Graph API", "X API", "LinkedIn API", "Flutter"]
  }
};

// Numerical ID aliases for compatibility
projectDetailsData[1] = projectDetailsData["autobike"];
projectDetailsData[2] = projectDetailsData["cafeflow"];
projectDetailsData[3] = projectDetailsData["qodex-web"];
projectDetailsData[4] = projectDetailsData["event-system"];
projectDetailsData[5] = projectDetailsData["noor"];
projectDetailsData[6] = projectDetailsData["milkar-chalo"];
projectDetailsData[7] = projectDetailsData["flacron"];

function initProjectModal() {
  const cards = document.querySelectorAll('.showcase-card, .project-card-full');
  const modal = document.getElementById('projectModal');
  if (!cards.length || !modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-project-id') || 'autobike';
      const data = projectDetailsData[id] || projectDetailsData['autobike'] || projectDetailsData[1];
      
      const titleEl = modal.querySelector('#modalProjectTitle');
      const catEl = modal.querySelector('#modalProjectCategory');
      const typeEl = modal.querySelector('#modalProjectType');
      const roleEl = modal.querySelector('#modalProjectRole');
      const imgEl = modal.querySelector('#modalProjectImg');
      const problemEl = modal.querySelector('#modalProjectProblem');
      const descHeading = modal.querySelector('#modalDescHeading');
      const descEl = modal.querySelector('#modalProjectDesc');
      const outcomeList = modal.querySelector('#modalProjectOutcome');
      const metricsEl = modal.querySelector('#modalProjectMetrics');
      const stackEl = modal.querySelector('#modalProjectStack');

      if (titleEl) titleEl.textContent = data.title;
      if (catEl) catEl.textContent = data.category;
      
      if (typeEl && data.projectType) {
        typeEl.textContent = data.projectType;
        if (data.projectType.toLowerCase().includes('solo') || data.projectType.toLowerCase().includes('built by me')) {
          typeEl.className = 'project-type-badge badge-personal';
        } else {
          typeEl.className = 'project-type-badge badge-collab';
        }
      }
      
      if (roleEl && data.role) {
        roleEl.innerHTML = `<span><strong>Role:</strong> ${data.role}</span>`;
      }
      
      if (imgEl) imgEl.src = data.image;

      if (problemEl) {
        problemEl.textContent = data.problem || '';
        const problemBlock = modal.querySelector('#modalProblemBlock');
        if (problemBlock) problemBlock.style.display = data.problem ? 'block' : 'none';
      }

      if (descHeading) {
        descHeading.innerHTML = `
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
          ${data.descHeading || 'Architecture & Technical Overview'}
        `;
      }

      if (descEl) descEl.textContent = data.desc || '';

      if (outcomeList) {
        if (data.outcomes && data.outcomes.length) {
          outcomeList.innerHTML = data.outcomes.map(item => `<li>${item}</li>`).join('');
          outcomeList.style.display = 'block';
        } else {
          outcomeList.innerHTML = '';
          outcomeList.style.display = 'none';
        }
      }

      if (metricsEl) metricsEl.textContent = data.metrics || '';

      if (stackEl) {
        stackEl.innerHTML = data.stack.map(s => 
          `<span style="background: rgba(35, 83, 71, 0.35); color: var(--color-primary); border: 1px solid rgba(142, 182, 155, 0.35); padding: 4px 12px; border-radius: 9999px; font-size: 0.78rem; font-weight: 700;">${s}</span>`
        ).join('');
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      const modalBody = modal.querySelector('.modal-body');
      if (modalBody) modalBody.scrollTop = 0;
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  const allCloseBtns = modal.querySelectorAll('.modal-close-btn, .modal-close-btn-action');
  allCloseBtns.forEach(btn => btn.addEventListener('click', closeModal));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   Contact Form Submission Handler
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactProjectForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = `
      <svg style="animation: spin 1s linear infinite; width: 18px; height: 18px; margin-right: 8px; vertical-align: middle;" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="3" stroke-dasharray="32" stroke-linecap="round"/>
      </svg>
      Sending...
    `;

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = originalText;
      form.reset();
      showToast("Thank you! Your project inquiry has been received. Zahid will respond within 24 hours.");
    }, 900);
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg style="width: 20px; height: 20px; color: #8EB69B;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/* --------------------------------------------------------------------------
   Blog Filter Tabs
   -------------------------------------------------------------------------- */
function initBlogFilters() {
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const articles = document.querySelectorAll('.blog-article-card');
  if (!filterBtns.length || !articles.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      articles.forEach(article => {
        const cat = article.getAttribute('data-category') || '';
        if (filter === 'all' || cat.toLowerCase() === filter.toLowerCase()) {
          article.style.display = '';
          article.style.opacity = '1';
        } else {
          article.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Projects Filter Tabs (Built by Me vs Collaborations)
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-filterable-card');
  const sectionPersonal = document.getElementById('section-built-by-me');
  const sectionCollab = document.getElementById('section-collaborations');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const type = card.getAttribute('data-type') || '';
        if (filter === 'all' || type.toLowerCase() === filter.toLowerCase()) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });

      if (sectionPersonal && sectionCollab) {
        if (filter === 'all') {
          sectionPersonal.style.display = 'block';
          sectionCollab.style.display = 'block';
        } else if (filter === 'personal') {
          sectionPersonal.style.display = 'block';
          sectionCollab.style.display = 'none';
        } else if (filter === 'collab') {
          sectionPersonal.style.display = 'none';
          sectionCollab.style.display = 'block';
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Floating WhatsApp Quick-Chat Button
   -------------------------------------------------------------------------- */
function initWhatsAppFloat() {
  if (document.querySelector('.whatsapp-float-wrap')) return;

  const phone = '923110233091';
  const msg = encodeURIComponent('Hi Zahid, I visited your portfolio and would like to discuss a project.');
  const wrap = document.createElement('div');
  wrap.className = 'whatsapp-float-wrap';
  wrap.innerHTML = `
    <span class="whatsapp-tooltip" aria-hidden="true">Chat on WhatsApp</span>
    <a
      href="https://wa.me/${phone}?text=${msg}"
      target="_blank"
      rel="noopener noreferrer"
      class="whatsapp-float-btn"
      aria-label="Chat with Zahid Ali on WhatsApp"
      title="Message on WhatsApp"
    >
      <span class="whatsapp-pulse-ring" aria-hidden="true"></span>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.69 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
      </svg>
    </a>
  `;
  document.body.appendChild(wrap);
}
