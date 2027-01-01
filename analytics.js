/* Cloudflare Web Analytics. It counts visits without cookies, and only on the live site. */
const CF_TOKEN = '884c82878c6a4c5db931b34822ee250e';

if (CF_TOKEN && location.hostname === 'monique095.github.io') {
  const s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.dataset.cfBeacon = JSON.stringify({ token: CF_TOKEN });
  document.head.append(s);

  const f = document.querySelector('footer');
  if (f) f.append(' \u00a0\u00b7\u00a0 I count visits without cookies');
}
