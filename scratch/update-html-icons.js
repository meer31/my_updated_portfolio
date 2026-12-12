const fs = require('fs');

const iconBlock = [
  '  <meta name="theme-color" content="#06141B">',
  '  <link rel="icon" href="favicon.ico" sizes="any">',
  '  <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">',
  '  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">',
  '  <link rel="icon" type="image/png" sizes="48x48" href="icon-48x48.png">',
  '  <link rel="icon" type="image/png" sizes="96x96" href="icon-96x96.png">',
  '  <link rel="icon" type="image/png" sizes="144x144" href="icon-144x144.png">',
  '  <link rel="icon" type="image/png" sizes="192x192" href="icon-192x192.png">',
  '  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">',
  '  <link rel="manifest" href="site.webmanifest">'
].join('\n');

const seoBlockForIndex = [
  '  <meta name="robots" content="index, follow, max-image-preview:large">',
  '  <meta property="og:type" content="website">',
  '  <meta property="og:site_name" content="Zahid Ali — Software Engineer">',
  '  <meta property="og:title" content="Zahid Ali — Software Engineer &amp; Product Builder | Founder, Qodex Software">',
  '  <meta property="og:description" content="Zahid Ali — Software Engineer passionate about building technology that makes a difference. Specializing in Flutter mobile development, software architecture, and full-stack solutions.">',
  '  <meta property="og:image" content="assets/images/hero_slate.jpg">',
  '  <meta name="twitter:card" content="summary_large_image">',
  '  <meta name="twitter:title" content="Zahid Ali — Software Engineer &amp; Product Builder">',
  '  <meta name="twitter:description" content="Software Engineer, Flutter Developer, and Founder of Qodex Software.">',
  '  <meta name="twitter:image" content="assets/images/hero_slate.jpg">',
  '  <script type="application/ld+json">',
  '  {',
  '    "@context": "https://schema.org",',
  '    "@graph": [',
  '      {',
  '        "@type": "WebSite",',
  '        "name": "Zahid Ali",',
  '        "alternateName": ["Zahid Ali Portfolio", "Zahid Ali — Software Engineer"],',
  '        "description": "Portfolio of Zahid Ali — Software Engineer, Flutter Developer, and Founder of Qodex Software."',
  '      },',
  '      {',
  '        "@type": "Person",',
  '        "name": "Zahid Ali",',
  '        "image": "assets/images/about_user.jpg",',
  '        "jobTitle": "Software Engineer & Product Builder",',
  '        "worksFor": { "@type": "Organization", "name": "Qodex Software" },',
  '        "alumniOf": { "@type": "CollegeOrUniversity", "name": "Quaid-e-Awam University of Engineering, Science and Technology (QUEST), Nawabshah" },',
  '        "sameAs": ["https://www.linkedin.com/in/zahid-ali-7b000b2b3/"]',
  '      }',
  '    ]',
  '  }',
  '  </script>'
].join('\n');

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));
for (const file of htmlFiles) {
  let content = fs.readFileSync(file, 'utf8');
  const replacement = file === 'index.html' ? iconBlock + '\n' + seoBlockForIndex : iconBlock;
  const updated = content.replace(/^[ \t]*<link\s+rel="icon"[\s\S]*?>/m, replacement);
  if (updated !== content) {
    fs.writeFileSync(file, updated, 'utf8');
    console.log('Updated ' + file);
  } else {
    console.log('NO MATCH in ' + file);
  }
}
