/* Fêtes : neige, guirlande et traîneau, du 24 décembre au 3 janvier inclus (heure suisse), rien dès le 4. Rien ne bloque la page, rien n'est envoyé. */
'use strict';
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const day = new Date().toLocaleDateString('en-CA', {timeZone: 'Europe/Zurich'}).slice(5);
  if (q !== '1' && day < '12-24' && day > '01-03') return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;   // animations coupées : seulement le bouton
  const newYear = day >= '12-31' || day <= '01-03', wish = newYear ? 'Happy New Year!' : 'Merry Christmas!';
  const KEY = 'xmas_off', mem = {get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }};
  const cv = document.createElement('canvas'), cx = cv.getContext('2d'), small = innerWidth < 700;
  cv.setAttribute('aria-hidden', 'true');
  Object.assign(cv.style, {position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '40'});
  const box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  Object.assign(box.style, {position: 'fixed', left: '0', top: small ? '120px' : '110px', width: small ? '330px' : '620px', pointerEvents: 'none', zIndex: '41', transform: 'translateX(-700px)', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.35))'});
  const deer = (x, y, nose) => `<g transform="translate(${x} ${y})"><path d="M4 20c5-5 17-5 23-2l5-9 7 1-2 5-5 3c0 5-3 8-7 9H9c-4 0-6-4-5-7z" fill="#a56a3a"/><path d="M8 26l-6 9M12 27l1 10M24 26l7 8M27 25l10 4" stroke="#8a552c" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M33 9c-1-5-5-6-7-9M34 9c1-4 4-5 5-9M30 4l-5 1M36 4l5 1" stroke="#d9b88c" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="35" cy="12" r="1" fill="#1c1410"/><circle cx="39.5" cy="12.5" r="${nose ? 2.3 : 1.3}" fill="${nose ? '#ff4d4d' : '#3a2417'}"/><path d="M21 17l4 10" stroke="#d62f3a" stroke-width="2.4"/></g>`;
  box.innerHTML = `<svg viewBox="-190 -8 500 104" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M-22 52L10 56M-22 66L10 60" stroke="#c9a24b" stroke-width="1.6"/><path d="M-186 42c30-8 50 8 82 1s52-6 82 0v32c-30-6-50 8-82 1s-52 6-82-1l12-17z" fill="#fff" stroke="#d62f3a" stroke-width="3" stroke-linejoin="round"/><text x="-100" y="65" text-anchor="middle" style="font:700 16.5px system-ui,sans-serif;fill:#b81f2b">${wish}</text><path d="M92 52C140 40 180 42 300 38" fill="none" stroke="#c9a24b" stroke-width="1.6"/>
    <path d="M6 82h82c10 0 14-5 14-11" fill="none" stroke="#e0b64f" stroke-width="4" stroke-linecap="round"/><path d="M22 72v9M74 72v9" stroke="#e0b64f" stroke-width="3"/>
    <path d="M10 40c0 20 6 33 20 33h50c12 0 17-10 17-21-9 6-24 4-31-5-9 6-22 6-28-3-5-5-12-8-28-4z" fill="#c62834"/><path d="M10 40c10-3 22-2 28 4" fill="none" stroke="#ffd777" stroke-width="3" stroke-linecap="round"/>
    <path d="M14 42c-5-12 1-23 10-24 11-1 17 12 13 25z" fill="#7a4a26"/><path d="M20 18l8 0M22 18l-3-6M26 18l3-6" stroke="#ffd777" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M46 52c-2-14 4-24 14-24s16 10 15 23z" fill="#d62f3a"/><path d="M47 45h28" stroke="#1f1f27" stroke-width="4"/><rect x="58" y="42" width="7" height="6" rx="1" fill="#ffd777"/><path d="M70 36c7 1 12 4 17 9" stroke="#d62f3a" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="88" cy="46" r="3.6" fill="#fff"/>
    <circle cx="62" cy="20" r="8" fill="#f3c6a5"/><path d="M54 21c0 11 5 16 10 16s8-6 7-14c-4 3-12 3-17-2z" fill="#fff"/><path d="M53 15c1-10 13-13 18-5l-1 4z" fill="#d62f3a"/><path d="M53 16c5-3 13-3 19-1" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M56 9c-5 0-9 3-11 8" stroke="#d62f3a" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="44" cy="19" r="3.4" fill="#fff"/><circle cx="66" cy="19" r="1.1" fill="#1f1f27"/>
    ${deer(128, 34)}${deer(192, 30)}${deer(256, 27, 1)}</svg>`;
  const gar = document.createElement('div');
  gar.setAttribute('aria-hidden', 'true');
  Object.assign(gar.style, {position: 'fixed', left: '0', top: '0', width: '100%', height: '46px', pointerEvents: 'none', zIndex: '41', overflow: 'hidden'});
  const lights = () => {
    const n = Math.ceil(innerWidth / 160), C = ['#ff4d4d', '#ffd24d', '#4dd67a', '#4da6ff', '#ff8ad1'];
    let h = '', k = 0;
    for (let i = 0; i < n; i++) {
      const x = i * 160;
      h += `<path d="M${x} 0Q${x + 80} 34 ${x + 160} 0" fill="none" stroke="#2f7d4a" stroke-width="2.5"/>`;
      for (const u of [.14, .38, .62, .86]) { const c = C[k % 5], y = 68 * u * (1 - u); h += `<g class="xl" style="animation-delay:${-(k % 4) * .45}s"><circle cx="${x + 160 * u}" cy="${y + 9}" r="11" fill="${c}" opacity=".28"/><ellipse cx="${x + 160 * u}" cy="${y + 9}" rx="4.6" ry="6.8" fill="${c}"/></g><rect x="${x + 160 * u - 2.5}" y="${y - 1}" width="5" height="4" fill="#2f7d4a"/>`; k++; }
    }
    gar.innerHTML = `<style>.xl{animation:xl 1.8s ease-in-out infinite}@keyframes xl{50%{opacity:.35}}</style><svg width="${n * 160}" height="46" xmlns="http://www.w3.org/2000/svg">${h}</svg>`;
  };
  const place = () => {
    let y = 0;
    for (const e of document.querySelectorAll('header,.ticker,#ticker,[class*="ticker"]')) {
      const q = e.getBoundingClientRect();
      if (q.width > innerWidth * .6 && q.height < 160 && q.top < 170 && q.bottom > y) y = q.bottom;
    }
    gar.style.top = Math.max(0, y - 1) + 'px'; box.style.top = Math.max(0, y) + (small ? 34 : 24) + 'px';
  };
  const b = document.createElement('button');
  b.type = 'button';
  Object.assign(b.style, {position: 'fixed', left: '14px', bottom: '14px', zIndex: '42', minHeight: '40px', padding: '0 14px', borderRadius: '20px', border: '1px solid rgba(140,160,190,.55)', background: 'rgba(16,22,32,.86)', color: '#fff', font: '600 13px system-ui,sans-serif', cursor: 'pointer'});
  const SNOW = false;   // neige coupée le 30.12.2026 : elle passait devant le texte. true pour la remettre
  let W, H, F = [], on = false, last = 0, fly = null, timer = 0;
  const light = () => { const m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [0, 0, 0]; return (+m[0] + +m[1] + +m[2]) / 3 > 140; };
  let col = '#fff';
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0); };
  const flake = y => ({x: Math.random() * W, y: y ?? Math.random() * H, r: 1.4 + Math.random() * 3.4, v: 14 + Math.random() * 30, a: Math.random() * 6.3, o: .5 + Math.random() * .5});
  function draw(t) {
    if (!on) return;
    requestAnimationFrame(draw);
    if (t - last < 33) return;   // 30 images par seconde au plus
    const d = Math.min(.1, (t - last) / 1000); last = t;
    cx.clearRect(0, 0, W, H); cx.fillStyle = col;
    for (const f of F) {
      f.y += f.v * d; f.a += d; f.x += Math.sin(f.a) * 9 * d;
      if (f.y > H + 4) Object.assign(f, flake(-4));
      cx.globalAlpha = f.o; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.3); cx.fill();
    }
  }
  const SLEIGH = false;   // traîneau coupé le 30.12.2026 : il passait devant le titre. true pour le remettre
  function ride() {
    if (!on || !SLEIGH) return;
    const w = box.offsetWidth, end = innerWidth + 40, k = [];
    for (let i = 0; i <= 12; i++) k.push({transform: `translate(${-w - 20 + (end + w + 20) * i / 12}px,${Math.sin(i * 1.05) * 16}px) rotate(${Math.cos(i * 1.05) * -2.5}deg)`});
    fly = box.animate(k, {duration: small ? 13000 : 19000, easing: 'linear'});
    fly.onfinish = () => { timer = setTimeout(ride, 20000); };
  }
  const label = () => { b.textContent = on ? (SNOW ? '❄ Stop the snow' : '🎄 Lights off') : '🎄'; b.setAttribute('aria-label', on ? (SNOW ? 'Stop the snow' : 'Turn the lights off') : (SNOW ? 'Start the snow' : 'Turn the lights on')); };
  function start() { on = true; size(); col = light() ? '#7fa6d6' : '#fff'; F = Array.from({length: small ? 50 : 130}, () => flake()); lights(); document.body.append(...(SNOW ? [cv, gar, box] : [gar, box])); place(); if (SNOW) requestAnimationFrame(t => { last = t; draw(t + 40); }); timer = setTimeout(ride, 1500); label(); }
  function stop() { on = false; clearTimeout(timer); if (fly) { fly.onfinish = null; fly.cancel(); } cv.remove(); box.remove(); gar.remove(); label(); }
  b.addEventListener('click', () => { on ? stop() : start(); mem.set(on ? '' : '1'); });
  addEventListener('resize', () => { if (on) { size(); lights(); place(); } });
  addEventListener('scroll', () => on && place(), {passive: true});
  document.body.append(b);
  mem.get() || calm ? label() : start();
})();
