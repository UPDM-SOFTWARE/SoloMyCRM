import { chromium } from 'playwright';
import fs from 'fs';

const W = 1920, H = 1080;
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext({
  viewport: { width: W, height: H }, ignoreHTTPSErrors: true,
  recordVideo: { dir: 'rec', size: { width: W, height: H } },
});
await c.addInitScript(() => {
  const mk = () => {
    if (document.getElementById('__cur')) return;
    const st = document.createElement('style');
    st.textContent = `
    #__cur{position:fixed;left:0;top:0;width:34px;height:34px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);will-change:transform;filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))}
    #__cur svg{transition:transform .12s cubic-bezier(.22,1,.36,1);transform-origin:4px 3px}
    #__cur.down svg{transform:scale(.82)}
    .__rip{position:fixed;z-index:2147483646;pointer-events:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:rgba(59,130,246,.35);border:2px solid rgba(59,130,246,.7);animation:__r .6s cubic-bezier(.22,1,.36,1) forwards}
    @keyframes __r{to{transform:scale(4.5);opacity:0}}`;
    document.head.appendChild(st);
    const d = document.createElement('div'); d.id = '__cur';
    d.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 3l15 7.2-6.2 1.9L10 18.5z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.body.appendChild(d);
    addEventListener('mousemove', e => { d.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 3}px)`; }, true);
    addEventListener('mousedown', e => { d.classList.add('down'); const r = document.createElement('div'); r.className = '__rip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 700); }, true);
    addEventListener('mouseup', () => d.classList.remove('down'), true);
  };
  if (document.body) mk(); else document.addEventListener('DOMContentLoaded', mk);
  new MutationObserver(mk).observe(document.documentElement, { childList: true });
});
const p = await c.newPage();
let cx = W / 2, cy = H / 2;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const wait = ms => p.waitForTimeout(ms);
async function moveXY(x, y, dur) {
  const dist = Math.hypot(x - cx, y - cy);
  dur = dur ?? Math.min(1400, 450 + dist * 0.8);
  const n = Math.max(20, Math.round(dur / 16));
  const sx = cx, sy = cy;
  const mx = (sx + x) / 2 + (y - sy) * 0.12, my = (sy + y) / 2 - (x - sx) * 0.12; // slight curve
  for (let i = 1; i <= n; i++) {
    const t = ease(i / n), u = 1 - t;
    const px = u * u * sx + 2 * u * t * mx + t * t * x, py = u * u * sy + 2 * u * t * my + t * t * y;
    await p.mouse.move(px, py);
    await wait(16);
  }
  cx = x; cy = y;
}
async function pos(sel) {
  const l = typeof sel === 'string' ? p.locator(sel).first() : sel.first();
  await l.waitFor({ state: 'visible', timeout: 15000 });
  const bb = await l.boundingBox();
  return [bb.x + bb.width / 2, bb.y + bb.height / 2];
}
async function go(sel, dur) { const [x, y] = await pos(sel); await moveXY(x, y, dur); await wait(250); }
async function click(sel, after = 900) {
  await go(sel); await p.mouse.down(); await wait(90); await p.mouse.up(); await wait(after);
}
async function type(sel, text) {
  await click(sel, 300);
  for (const ch of text) { await p.keyboard.type(ch); await wait(90); }
}
async function scroll(dy, steps = 40) {
  for (let i = 0; i < steps; i++) { await p.mouse.wheel(0, dy / steps); await wait(16); }
}

// --- Login
await p.goto('https://localhost:5173/', { waitUntil: 'networkidle' });
await wait(1800);
await moveXY(W * .6, H * .5, 900);
await type('input[placeholder="Usuario"]', 'brayan');
await type('input[type=password]', '123456');
await click('button:has-text("INGRESAR")', 3500);

// --- Dashboard
await moveXY(700, 300, 1000);
await wait(900);
await click('button:has-text("Semana")', 1300);
await click('button:has-text("Mes")', 1300);
await click('button:has-text("Hoy")', 800);
await moveXY(380, 700, 1100); await wait(500);
await moveXY(1250, 560, 1100); await wait(500);
await moveXY(1650, 420, 1000); await wait(800);

// --- Calendario
await click('a[href="/vendedor/calendario"]', 1800);
await moveXY(800, 600, 900); await wait(500);
await click('text=20 >> nth=0', 800).catch(() => {});
await moveXY(1180, 700, 800);
await click('text=AGENDAR >> nth=1', 1500).catch(() => {});
await click('text=AGENDA >> nth=0', 800).catch(() => {});

// --- Prospectos
await click('a[href="/vendedor/prospectos"]', 2000);
await type('input[placeholder^="Buscar"]', 'Arody');
await wait(1500);
for(let i=0;i<5;i++){await p.keyboard.press('Backspace');await wait(110);}
await wait(1200);
await go('text=Arody Mata Salazar', 900); await wait(500);
await moveXY(1100, 500, 900); await wait(500);
await moveXY(1650, 430, 900); await wait(900);

// --- Clientes
await click('a[href="/vendedor/clientes"]', 2000);
await moveXY(700, 330, 1000); await wait(700);
await moveXY(900, 450, 800); await wait(600);
await moveXY(1100, 700, 900); await wait(1000);

// --- Oportunidades
await click('a[href="/vendedor/oportunidades"]', 2800);
await moveXY(700, 400, 1000); await wait(800);
await moveXY(1100, 600, 1000); await wait(800);
await moveXY(1500, 450, 1000); await wait(1000);

// --- Back to dashboard
await click('a[href="/vendedor"]', 2500);
await moveXY(960, 540, 900); await wait(800);

const vp = await p.video().path();
await c.close(); await b.close();
fs.copyFileSync(vp, 'raw.webm');
console.log('done', vp);

