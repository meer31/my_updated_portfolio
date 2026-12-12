import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "My First Internship Program Went Badly — Zahid Ali",
  description:
    "An honest retrospective by Zahid Ali on mentoring 24 interns across AI, web, mobile, and software development — the timeline slips, management challenges, and what it taught me about leading engineering teams."
};

export default function InternshipRetrospectivePage() {
  return (
    <article className="container article-detail-wrap">
      {/* Breadcrumb */}
      <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
        <Link href="/">HOME</Link>
        <span className="breadcrumb-separator">&gt;</span>
        <Link href="/blog">BLOG</Link>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-current">INTERNSHIP RETROSPECTIVE</span>
      </nav>

      {/* Article Header */}
      <header className="article-header">
        <div className="article-header-tag">
          <span>✦ ENGINEERING LEADERSHIP &amp; MENTORSHIP</span>
        </div>
        <h1 className="article-main-title">
          My First Internship Program Went Badly. Here&apos;s What I Learned Running It for 24 Interns
        </h1>

        {/* Byline Row */}
        <div className="article-byline-row">
          <div className="article-author-info">
            <img src="/assets/images/about_user.jpg" alt="Zahid Ali" className="article-author-avatar" />
            <div>
              <div className="article-author-name">Zahid Ali</div>
              <div className="article-author-role">Software Engineer &amp; Founder at Qodex Software</div>
            </div>
          </div>
          <div className="article-meta-badges">
            <span>📅 Oct 2026</span>
            <span>•</span>
            <span>⏱ 6 min read</span>
            <span>•</span>
            <span>👥 24 Interns</span>
          </div>
        </div>
      </header>

      {/* Hero Banner Image */}
      <div className="article-hero-banner-box">
        <img src="/assets/images/article_internship.png" alt="My First Internship Program Went Badly - Banner" />
      </div>

      {/* Quick Stats Strip */}
      <div className="article-stat-strip">
        <div className="article-stat-box">
          <div className="stat-val">4 Wks</div>
          <div className="stat-lbl">Planned Timeline</div>
        </div>
        <div className="article-stat-box">
          <div className="stat-val" style={{ color: '#CCD0CF' }}>6 Wks</div>
          <div className="stat-lbl">Actual Delivery</div>
        </div>
        <div className="article-stat-box">
          <div className="stat-val">24</div>
          <div className="stat-lbl">Total Interns</div>
        </div>
        <div className="article-stat-box">
          <div className="stat-val">4 Tracks</div>
          <div className="stat-lbl">AI • Web • Mobile • Dev</div>
        </div>
      </div>

      {/* Article Body Content */}
      <div className="article-body-content">
        <p>
          I&apos;m <strong>Zahid Ali</strong>, a software engineer and the founder of <strong>Qodex Software</strong>. I ran my first-ever internship program with 24 interns across four specialized tracks: <strong>AI, web, mobile, and software development</strong>. It was planned as a 4-week remote program. It took 6 weeks, and a lot of it did not go the way I expected.
        </p>

        <p>
          I&apos;m writing this because most internship stories online are polished success stories. Mine isn&apos;t one. But I learned more from it than from almost anything else I&apos;ve done, and I think the honest version is far more useful to students and engineers than the polished one.
        </p>

        <h2>Why I Did It</h2>
        <p>
          Most students in our local tech ecosystem graduate without any mentorship. They watch tutorials, build a few practice projects, and never see how real software work is organized: tasks, deadlines, version control, code review.
        </p>
        <p>
          I had learned some of this the hard way through client work, and I wanted to pass it on. I was still a university student myself, so I wasn&apos;t an expert. But I had experience that many of these students hadn&apos;t had yet, and I genuinely wanted to share it.
        </p>

        <h2>What I Planned</h2>
        <ul>
          <li><strong>Four weeks, fully remote</strong> with scheduled milestones.</li>
          <li><strong>24 interns</strong> distributed across AI, web, mobile, and software development tracks.</li>
          <li><strong>Real engineering habits:</strong> Git branching, pull requests, task deadlines, and constructive feedback on submitted work.</li>
          <li><strong>A tangible goal for each intern:</strong> finish with a working, production-grade project they built and could proudly showcase.</li>
        </ul>

        <h2>What Went Wrong</h2>

        <div className="article-numbered-card">
          <h3>1. The 4-week plan became 6 weeks</h3>
          <p>The timeline was the first thing to slip. I had planned around how fast I would do the work, not how long beginners need to learn, troubleshoot, and finish it.</p>
        </div>

        <div className="article-numbered-card">
          <h3>2. Managing 24 people for the first time</h3>
          <p>I had never run a program of this size. With missed deadlines, unclear task ownership, and messages going unanswered, I quickly learned that managing people is a completely different skill from writing code, and I hadn&apos;t practiced it before.</p>
        </div>

        <div className="article-numbered-card">
          <h3>3. Expectations weren&apos;t clear enough</h3>
          <p>I assumed some things were obvious: what &quot;done&quot; means, how to ask for help when stuck, and how to submit pull requests properly. They weren&apos;t obvious to beginners.</p>
        </div>

        <div className="article-numbered-card">
          <h3>4. Different levels, one pace</h3>
          <p>Some interns were already comfortable and ready for real-world tasks. Others needed the fundamentals first. Pushing everyone at one uniform pace didn&apos;t work for either group.</p>
        </div>

        <h2>What I Learned</h2>
        
        <div className="article-callout-card">
          <div className="article-callout-title">
            <svg style={{ width: 20, height: 20, color: 'var(--color-primary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            Key Management Rules
          </div>
          <ul>
            <li><strong>Write expectations down before day one:</strong> Deadlines, deliverables, how to submit, and how to ask for help. If it isn&apos;t written down in black and white, people guess.</li>
            <li><strong>Plan for the slowest realistic pace, not the fastest:</strong> Beginners need time to get stuck, break things, fix them, and understand them. A timeline built on how fast an experienced person codes will always slip.</li>
            <li><strong>Keep the group small enough to give feedback:</strong> Detailed feedback is the single most valuable thing a mentor gives, and it simply doesn&apos;t scale to 24 people with only one reviewer.</li>
            <li><strong>Check in early with people who go quiet:</strong> A direct, 1-on-1 private message works ten times better than a generic reminder broadcasted to the whole group.</li>
            <li><strong>Finishing late is still finishing:</strong> The program took 50 percent longer than planned, but it was completed, and the lessons from the delay were worth every extra day.</li>
          </ul>
        </div>

        <h2>What I&apos;d Do Differently</h2>
        <ul>
          <li><strong>Start with fewer interns</strong> or add track leads so reviews don&apos;t bottleneck on one person.</li>
          <li><strong>Run a short skills check in week 1</strong> and split each track into a basic path and a stretch path.</li>
          <li><strong>Put the full plan, deadlines, and submission rules in one document</strong> on day one.</li>
          <li><strong>Add a mid-program check-in</strong> to catch delays in week 2 instead of discovering them in week 4.</li>
          <li><strong>Ask interns for written feedback at the end</strong> and actively iterate on it.</li>
        </ul>

        <h2>Advice for Students Without a Mentor</h2>
        <p>If you&apos;re learning software engineering on your own, here is what I wish more students knew:</p>
        
        <ol>
          <li><strong>Build something real, not just tutorials:</strong> Even a tiny application with 5 real users teaches you more about state, edge cases, and architecture than ten video courses.</li>
          <li><strong>Learn Git early:</strong> Branches, commits, pull requests, and merge conflicts are used every single day in every professional software job.</li>
          <li><strong>Ask for code review:</strong> Push your code to GitHub, share the link, and ask someone more experienced to review it honestly.</li>
          <li><strong>Write down what you learn:</strong> Writing articles like this one forces you to structure your thinking and understand topics deeply.</li>
          <li><strong>Don&apos;t wait until you feel ready:</strong> I ran an internship program for 24 people before I knew how to do it. It went badly, and I&apos;m still immensely glad I did it.</li>
        </ol>

        <h2>Final Thoughts</h2>
        <p>
          This internship was not a polished success story, and I don&apos;t want to present it as one. It was my first attempt at leading a team and mentoring beginners, and I made many mistakes. But the mistakes taught me what no online course or textbook ever could, and I&apos;d run it again in a heartbeat with what I know now.
        </p>
        <p>
          If you&apos;re a student looking for guidance, or an engineer who wants to mentor and collaborate, I&apos;d love to hear from you. You can reach out directly via the contact page on this site or on LinkedIn.
        </p>

        {/* Author Signature Card */}
        <div className="article-author-card">
          <img src="/assets/images/about_user.jpg" alt="Zahid Ali" className="article-author-card-avatar" />
          <div className="article-author-card-info">
            <h3>Zahid Ali</h3>
            <p>
              Software Engineer &amp; Founder at Qodex Software. Passionate about building robust mobile applications, modern web apps with Next.js, and mentoring early-stage engineers.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary" style={{ padding: '9px 20px', fontSize: '0.8rem' }}>
                GET IN TOUCH
              </Link>
              <a
                href="https://www.linkedin.com/in/zahid-ali-7b000b2b3/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ padding: '9px 20px', fontSize: '0.8rem' }}
              >
                CONNECT ON LINKEDIN
              </a>
            </div>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="article-nav-actions">
          <Link href="/blog" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            BACK TO ALL POSTS
          </Link>
          <Link href="/projects" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            VIEW MY PROJECTS
            <svg style={{ width: 16, height: 16 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
