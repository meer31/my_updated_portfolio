const fs = require('fs');

for (const f of fs.readdirSync('.')) {
  if (!f.endsWith('.html')) continue;
  let c = fs.readFileSync(f, 'utf8');
  if (c.includes('font-size=%2290%22') || c.includes('⚡</text>')) {
    c = c.replace(/<text y=%22\.9em%22[\s\S]*?<\/svg>">/g, '');
    fs.writeFileSync(f, c, 'utf8');
    console.log('Fixed leftover svg fragment in ' + f);
  } else {
    console.log('Clean: ' + f);
  }
}
