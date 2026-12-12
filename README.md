# Zahid Ali — Senior Software Engineer Portfolio (Next.js)

A modern, high-performance portfolio website engineered with **Next.js 14**, **React 18**, and **TypeScript**.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Custom Modular CSS with CSS Variables & Dark Aesthetics
- **Deployment:** Vercel / Node.js Hosting

---

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx                              # Root Layout with Font & Meta setup
│   ├── page.tsx                                # Home Page (All 10 Sections)
│   ├── globals.css                             # Global styles
│   ├── about/page.tsx                          # About Page (Bio, Pillars, Recognition)
│   ├── projects/page.tsx                       # Projects Page (Solo & Collab Filters)
│   ├── services/page.tsx                       # Services Page (6 Offerings + Article)
│   ├── blog/page.tsx                           # Blog Page with Category Filters
│   ├── blog/internship-retrospective/page.tsx  # Full Published Retrospective Article
│   ├── blog-post/page.tsx                      # Legacy/Alias Route to Article
│   └── contact/page.tsx                        # Contact Page & Interactive Form
├── components/
│   ├── Header.tsx                              # Global Navigation with Active State
│   ├── Footer.tsx                              # Footer with Socials & Newsletter
│   ├── ClientShell.tsx                         # Client Provider (Modals & Toast)
│   ├── SearchModal.tsx                         # Instant Full-Site Search Dialog
│   ├── ProjectModal.tsx                        # Project Lightbox with Full Case Studies
│   ├── AnimatedCounter.tsx                     # Eased Number Counters on Scroll
│   └── BackToTop.tsx                           # Smooth Scroll Floating Button
├── data/
│   ├── projects.ts                             # All 7 Projects Case Studies Data
│   ├── search.ts                               # Search Index Items
│   └── services.ts                             # 6 Services Data & Tags
├── public/
│   └── assets/                                 # Images, Icons, and Media
├── package.json
└── tsconfig.json
```

---

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Deploy to Vercel

Push this repository to GitHub and import it directly into [Vercel](https://vercel.com/) for zero-config production deployment.
