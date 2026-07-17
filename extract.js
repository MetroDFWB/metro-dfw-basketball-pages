const fs = require('fs');
const src = fs.readFileSync('C:/Dev/metro-dfw-basketball/supabase/functions/public-pages/index.ts', 'utf8');

function extract(name) {
  const marker = 'const ' + name + ' = `';
  const start = src.indexOf(marker);
  if (start === -1) throw new Error('not found: ' + name);
  const bodyStart = start + marker.length;
  const end = src.indexOf('`;', bodyStart);
  return src.slice(bodyStart, end);
}

fs.writeFileSync('privacy-policy.html', extract('PRIVACY_POLICY'));
fs.writeFileSync('email-confirmed.html', extract('EMAIL_CONFIRMED'));
fs.writeFileSync('index.html', '<!DOCTYPE html><html><body><p>Metro DFW Basketball</p></body></html>');
console.log('done');
