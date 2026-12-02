/* Copyright (c) 2026 MD Ashikul Islam (https://aichashiq.github.io). All Rights Reserved. */
(() => {
const WORKS = [
{
img: 'assets/mascot-set.jpg?v=12',
cat: '2D Brand Mascot · Featured',
service: '2D Mascot / Character',
title: 'Multi-Pose 2D Cartoon Character Pack',
desc: 'Consistent multi-pose character lineup across construction, streetwear, tech, and corporate styles — built cleanly in vectors for brand identity, merch, and 2D motion.',
specs: 'Format: Multi-Pose Vector Set (AI, EPS, SVG, 300 DPI PNG) · Full Commercial Rights'
},
{
img: 'assets/behance-fox.jpg?v=12',
cat: 'Corporate 2D Mascot · 2026 Behance',
service: '2D Mascot / Character',
title: 'Executive Fennec Fox — Corporate 2D Brand Mascot',
desc: 'Sharp executive 2D mascot character designed in Adobe Illustrator for SaaS, finance, consulting, and premium brand identities.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + High-Res Transparent PNG'
},
{
img: 'assets/behance-tiger.jpg?v=12',
cat: 'Esports & Gaming Mascot · 2026 Behance',
service: '2D Mascot / Character',
title: 'White Tiger Ninja — Esports & Gaming 2D Mascot',
desc: 'Dynamic vector mascot character crafted with bold clean line weights for esports jerseys, creator merch, stickers, and stream branding.',
specs: 'Tool: Adobe Illustrator · Print, Merch & Digital Ready Source Files'
},
{
img: 'assets/mascot-monkey.jpg?v=12',
cat: 'Trades & Service Mascot · 2026 Behance',
service: '2D Mascot / Character',
title: 'Construction Handyman Monkey — Brand Mascot',
desc: 'Friendly, confident 2D brand mascot illustrated for construction, HVAC, roofing, plumbing, and home-service businesses across trucks, uniforms, and signage.',
specs: 'Tool: Adobe Illustrator · Print, Vehicle Wrap & Merch Ready Vector Files'
},
{
img: 'assets/mascot-cat.jpg?v=13',
cat: 'EdTech & SaaS Mascot · 2026 Behance',
service: '2D Mascot / Character',
title: 'Smart Black Cat — EdTech & Tech Mascot',
desc: 'Modern tech-savvy 2D mascot character illustrated in Adobe Illustrator for EdTech platforms, SaaS startups, mobile apps, and digital agencies.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + High-Res Transparent PNG'
},
{
img: 'assets/behance-set2.jpg?v=12',
cat: 'Character Pack · 2026 Behance',
service: '2D Mascot / Character',
title: 'Action, Chibi & Streetwear 5-Character Lineup',
desc: 'Versatile multi-style 2D character sheet covering fantasy, chibi, cartoon, and urban streetwear illustration tailored for games, comics, and apparel.',
specs: 'Tools: Adobe Illustrator & Clip Studio Paint EX · Full Commercial Rights'
},
{
img: 'assets/behance-skeleton.jpg?v=12',
cat: 'Streetwear Brand Mascot · 2026 Behance',
service: '2D Mascot / Character',
title: 'Streetwear Skeleton — Custom Client Merch Mascot',
desc: 'Custom commissioned character illustration created for bold streetwear hoodies, T-shirts, vinyl stickers, and urban packaging.',
specs: 'Client Commission · Color-Separated Print-Ready Vector Artwork'
},
{
img: 'assets/vector-8pack.jpg?v=12',
cat: 'Manual Vector Retrace · 2026',
service: 'Manual Vector Tracing',
title: '8-Character Streetwear Manual Vector Retrace Pack',
desc: 'Complete 8-character streetwear apparel set hand-traced 100% manually using the Adobe Illustrator Pen Tool for crisp commercial screen print and DTF production.',
specs: 'Tool: Adobe Illustrator · 100% Manual Pen Tool · AI, EPS, SVG, CMYK PDF'
},
{
img: 'assets/mascot-pitbull.jpg?v=12',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'American Bully Pitbull — Client Vector Retrace',
desc: '100% hand-traced Adobe Illustrator vector retrace commissioned for a client — clean scalable outlines ready for apparel, decals, kennels, and merch.',
specs: 'Tool: Adobe Illustrator · 100% Manual Pen Tool · AI, EPS, SVG, Print PDF'
},
{
img: 'assets/tracing-1.jpg?v=12',
cat: 'Manual Vector Tracing · 2026 Behance',
service: 'Manual Vector Tracing',
title: 'Low-Res Artwork → Crisp Print-Ready Vector',
desc: '100% manual Adobe Illustrator Pen Tool redraw transforming blurry raster art into clean, scalable vector paths ready for DTF, screen printing, and signage.',
specs: 'Tool: Adobe Illustrator · Deliverables: AI, EPS, SVG, CMYK PDF, 300 DPI PNG'
},
{
img: 'assets/tracing-2.jpg?v=12',
cat: 'Manual Vector Tracing · 2026 Behance',
service: 'Manual Vector Tracing',
title: 'Detailed Cartoon Chef — Manual Vector Redraw',
desc: 'Rebuilt manually from a low-resolution file with smooth curves, balanced line weights, and crisp color separation ready for embroidery and apparel.',
specs: 'Tool: Adobe Illustrator · Zero Auto-Trace · Print & Embroidery Ready'
},
{
img: 'assets/mascot-catdog.jpg?v=12',
cat: 'Manual Vector Tracing · Character Art',
service: 'Manual Vector Tracing',
title: 'Cat & Dog Duo — Print-Ready Vector Redraw',
desc: 'Playful character duo redrawn cleanly in Adobe Illustrator for pet brands, greeting cards, packaging, and die-cut vinyl stickers.',
specs: 'Tool: Adobe Illustrator · Clean Vector Layers & Print-Ready Colors'
},
{
img: 'assets/pinterest-strategy.jpg?v=12',
cat: 'Pinterest Marketing & Pin Design',
service: 'Pinterest Marketing & Pin Design',
title: '3-Angle 1000×1500 Pinterest Pin System',
desc: 'Turning one product into 3 scroll-stopping vertical Pinterest Pin angles optimized for US/UK Pinterest search. Includes Free 2-Pin Audit & live trial Pins!',
specs: 'Size: 1000×1500 (2:3) · Includes SEO Pin Titles, Descriptions & Live Analytics Test'
},
{
img: 'assets/pinterest-redesign.jpg?v=12',
cat: 'Pinterest Pin Redesign',
service: 'Pinterest Marketing & Pin Design',
title: 'Plain Product Photo → High-CTR Vertical Pin',
desc: 'Before-and-after Pin conversion redesign with clear mobile typography, strong contrast, and click-worthy value hooks for e-commerce & Etsy sellers.',
specs: 'Proven Organic Growth: 95 → 1.9k+ Monthly Views on @aichashiq'
},
{
img: 'assets/tshirt-1.jpg?v=12',
cat: 'Apparel & Merch',
service: 'Apparel & Sticker Graphics',
title: 'Custom Vector T-Shirt & Hoodie Graphic',
desc: 'Print-ready apparel graphic engineered with clean vector shapes and bold contrast for crisp DTF and screen-print production.',
specs: 'Deliverables: Print-Ready Vector + 300 DPI Transparent PNG'
},
{
img: 'assets/tshirt-2.jpg?v=12',
cat: 'Apparel & Merch',
service: 'Apparel & Sticker Graphics',
title: 'Bold Streetwear & Print-Ready Merch Art',
desc: 'Original graphic design built cleanly in vectors so typography and outlines print razor-sharp across hoodies, tees, and tote bags.',
specs: 'Format: Outlined Fonts · Color-Separated Vector Ready'
}
];
const doodleLoader = document.getElementById('doodleLoader');
const doodleRingFill = document.getElementById('doodleRingFill');
const doodlePct = document.getElementById('doodlePct');
const doodleStatus = document.getElementById('doodleStatus');
const DOODLE_CIRC = 2 * Math.PI * 54;
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let doodleRaf = null;
let doodleExitTimer = null;
let doodleDoneTimer = null;
const WF_LABELS = {
hero: 'Studio',
work: 'Portfolio',
services: 'Services',
reviews: 'Reviews',
about: 'About Me',
hire: 'Hire Hub'
};
function hashToWf(hash) {
const h = (hash || '').toLowerCase();
if (h === '#work') return 'work';
if (h === '#services') return 'services';
if (h === '#reviews') return 'reviews';
if (h === '#about') return 'about';
if (h === '#hire' || h === '#quick-brief') return 'hire';
return '';
}
function detectSectionAtScroll() {
const y = window.scrollY + 220;
const order = ['work', 'services', 'reviews', 'about', 'hire'];
let found = 'hero';
for (const id of order) {
const el = document.getElementById(id);
if (el && el.offsetTop <= y) found = id;
}
return found;
}
function saveCurrentSection(wf) {
try { sessionStorage.setItem('aichashiq_last_wf', wf); } catch {}
}
function runDoodleLoad(wfKey, durationMs, fastMode, onMidScroll) {
if (!doodleLoader) return;
if (prefersReduced) {
doodleLoader.classList.remove('is-active', 'is-exiting', 'is-fast');
doodleLoader.classList.add('is-done');
if (onMidScroll) onMidScroll();
return;
}
if (doodleRaf) cancelAnimationFrame(doodleRaf);
clearTimeout(doodleExitTimer);
clearTimeout(doodleDoneTimer);
const key = WF_LABELS[wfKey] ? wfKey : 'hero';
doodleLoader.setAttribute('data-wf', key);
saveCurrentSection(key);
if (doodleStatus) doodleStatus.textContent = WF_LABELS[key];
if (doodleRingFill) doodleRingFill.style.strokeDashoffset = String(DOODLE_CIRC);
if (doodlePct) doodlePct.textContent = '0%';
doodleLoader.classList.remove('is-done', 'is-exiting', 'is-active', 'is-fast');
void doodleLoader.offsetWidth;
if (fastMode) doodleLoader.classList.add('is-fast');
doodleLoader.classList.add('is-active');
if (onMidScroll) {
setTimeout(onMidScroll, 60);
}
const start = performance.now();
function tick(now) {
const p = Math.min(1, (now - start) / durationMs);
const eased = 1 - Math.pow(1 - p, 2.5);
const pct = Math.round(eased * 100);
if (doodleRingFill) {
doodleRingFill.style.strokeDashoffset = String(DOODLE_CIRC * (1 - eased));
}
if (doodlePct) doodlePct.textContent = `${pct}%`;
if (p < 1) {
doodleRaf = requestAnimationFrame(tick);
} else {
doodleRaf = null;
doodleExitTimer = setTimeout(() => {
doodleLoader.classList.remove('is-active');
doodleLoader.classList.add('is-exiting');
if (doodleRingFill) doodleRingFill.style.strokeDashoffset = String(DOODLE_CIRC);
doodleDoneTimer = setTimeout(() => {
doodleLoader.classList.add('is-done');
doodleLoader.classList.remove('is-exiting', 'is-fast');
}, 720);
}, fastMode ? 80 : 140);
}
}
doodleRaf = requestAnimationFrame(tick);
}
if (doodleLoader) {
let initialWf = hashToWf(location.hash);
if (!initialWf) {
const liveScrollWf = window.scrollY > 120 ? detectSectionAtScroll() : '';
let savedWf = '';
try { savedWf = sessionStorage.getItem('aichashiq_last_wf') || ''; } catch {}
initialWf = liveScrollWf || (WF_LABELS[savedWf] ? savedWf : 'hero');
}
runDoodleLoad(initialWf, 1020, false);
}
document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav a[href^="#"], .brand[href="#top"], .header-actions a[href^="#"]').forEach(link => {
link.addEventListener('click', e => {
const href = link.getAttribute('href');
if (!href || !href.startsWith('#')) return;
const target = document.querySelector(href);
if (!target) return;
e.preventDefault();
const wfKey = hashToWf(href) || 'hero';
runDoodleLoad(wfKey, 560, true, () => {
if (href === '#top') {
window.scrollTo({ top: 0, behavior: 'instant' });
} else {
target.scrollIntoView({ behavior: 'instant', block: 'start' });
}
try { history.replaceState(null, '', href); } catch {}
});
});
});
const studioEmail = ['aichashiq', 'gmail.com'].join('@');
const directEmailLink = document.getElementById('directEmailLink');
const protectedEmailText = document.getElementById('protectedEmailText');
if (protectedEmailText) {
protectedEmailText.textContent = `${studioEmail} · Send mascot references, logos & briefs`;
}
if (directEmailLink) {
directEmailLink.href = `mailto:${studioEmail}?subject=${encodeURIComponent('2D Mascot / Design Project Inquiry (From Portfolio)')}`;
}
const scrollProg = document.getElementById('scrollProgress');
const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const spySections = navAnchors
.map(a => document.querySelector(a.getAttribute('href')))
.filter(Boolean);
function onScroll() {
const doc = document.documentElement;
const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
if (scrollProg) {
scrollProg.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
}
let activeId = '';
const offset = window.scrollY + 140;
for (const sec of spySections) {
if (sec.offsetTop <= offset) activeId = sec.id;
}
navAnchors.forEach(a => {
a.classList.toggle('active-link', a.getAttribute('href') === `#${activeId}`);
});
if (doodleLoader && doodleLoader.classList.contains('is-done')) {
saveCurrentSection(activeId || 'hero');
}
}
window.addEventListener('beforeunload', () => saveCurrentSection(detectSectionAtScroll()));
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
const yearEl = document.getElementById('yearNow');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
function syncThemeUI() {
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
if (themeToggle) {
themeToggle.setAttribute('aria-pressed', String(isDark));
themeToggle.setAttribute('aria-label', isDark ? 'Switch to Light studio theme' : 'Switch to Dark studio theme');
}
}
syncThemeUI();
if (themeToggle) {
themeToggle.addEventListener('click', () => {
const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
document.documentElement.setAttribute('data-theme', next);
try { localStorage.setItem('aichashiq_theme', next); } catch {}
syncThemeUI();
});
}
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
if (menuToggle && mobileNav) {
menuToggle.addEventListener('click', () => {
const open = !mobileNav.hidden;
mobileNav.hidden = open;
menuToggle.setAttribute('aria-expanded', String(!open));
});
mobileNav.querySelectorAll('a').forEach(a => {
a.addEventListener('click', () => {
mobileNav.hidden = true;
menuToggle.setAttribute('aria-expanded', 'false');
});
});
}
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.work-card');
filterBtns.forEach(btn => {
btn.addEventListener('click', () => {
const cat = btn.dataset.filter;
filterBtns.forEach(b => {
b.classList.toggle('active', b === btn);
b.setAttribute('aria-selected', String(b === btn));
});
let visIdx = 0;
cards.forEach(c => {
const show = cat === 'all' || c.dataset.cat === cat;
c.classList.toggle('is-hidden', !show);
if (show && !prefersReduced) {
c.classList.remove('is-visible', 'from-top');
c.style.transitionDelay = '0ms';
void c.offsetWidth;
c.style.transitionDelay = `${(visIdx % 4) * 55}ms`;
c.classList.add('is-visible');
visIdx++;
}
});
});
});
let selectedService = '2D Mascot / Character';
const pills = document.querySelectorAll('#servicePills .pill');
function setService(val) {
selectedService = val;
pills.forEach(p => p.classList.toggle('active', p.dataset.val === val));
}
pills.forEach(p => p.addEventListener('click', () => setService(p.dataset.val)));
document.querySelectorAll('[data-select-service]').forEach(link => {
link.addEventListener('click', () => {
setService(link.dataset.selectService);
});
});
const directBriefForm = document.getElementById('directBriefForm');
const clientName = document.getElementById('clientName');
const clientEmail = document.getElementById('clientEmail');
const briefNotes = document.getElementById('briefNotes');
const briefHoney = document.getElementById('briefHoney');
const submitDirectBrief = document.getElementById('submitDirectBrief');
const briefStatus = document.getElementById('briefStatus');
const sendWaBrief = document.getElementById('sendWaBrief');
const sendEmailBrief = document.getElementById('sendEmailBrief');
function buildMessage() {
const name = (clientName?.value || '').trim();
const note = (briefNotes?.value || '').trim();
const intro = name ? `Hi Ashikul, I'm ${name} (visited aichashiq.github.io).` : `Hi Ashikul, I visited your portfolio (aichashiq.github.io).`;
return note
? `${intro} I'm interested in: ${selectedService}.\n\nProject details: ${note}`
: `${intro} I'm interested in ${selectedService} — could we discuss a quick project or sample?`;
}
function showBriefStatus(type, msg) {
if (!briefStatus) return;
briefStatus.hidden = false;
briefStatus.className = `qb-status ${type === 'success' ? 'is-success' : 'is-error'}`;
briefStatus.textContent = msg;
}
function trackEvent(name, params = {}) {
try {
if (typeof window.gtag === 'function') window.gtag('event', name, params);
} catch {}
}
if (directBriefForm) {
directBriefForm.addEventListener('submit', async e => {
e.preventDefault();
if (briefHoney && briefHoney.value) return;
const name = (clientName?.value || '').trim();
const email = (clientEmail?.value || '').trim();
const note = (briefNotes?.value || '').trim();
if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
showBriefStatus('error', 'Please enter your name and a valid email address so I can reply.');
return;
}
if (!note || note.length < 8) {
showBriefStatus('error', 'Please add a short line about your mascot, vector, or Pinterest project.');
return;
}
const origLabel = submitDirectBrief?.textContent || 'Send Directly to My Inbox →';
if (submitDirectBrief) {
submitDirectBrief.disabled = true;
submitDirectBrief.textContent = 'Sending to Studio Inbox...';
}
try {
const res = await fetch(`https://formsubmit.co/ajax/${studioEmail}`, {
method: 'POST',
headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
body: JSON.stringify({
name,
email,
_replyto: email,
service: selectedService,
message: note,
source: 'https://aichashiq.github.io',
_subject: `New Portfolio Inquiry: ${selectedService} from ${name}`,
_template: 'table',
_captcha: 'false'
})
});
const data = await res.json().catch(() => ({}));
if (res.ok && (data.success === 'true' || data.success === true || !String(data.message || '').toLowerCase().includes('error'))) {
trackEvent('generate_lead', { channel: 'direct_form', service: selectedService });
trackEvent('brief_submit', { channel: 'direct_form', service: selectedService });
showBriefStatus('success', `Thank you, ${name}! Your ${selectedService} brief has been sent directly to my studio inbox. Expect a reply within 2–6 hours.`);
directBriefForm.reset();
} else {
throw new Error('Submission declined');
}
} catch {
showBriefStatus('error', `Could not reach the form server right now — click "Send on WhatsApp" or email ${studioEmail} directly!`);
} finally {
if (submitDirectBrief) {
submitDirectBrief.disabled = false;
submitDirectBrief.textContent = origLabel;
}
}
});
}
const protectToast = document.getElementById('protectToast');
let toastTimer = null;
function showProtectNotice() {
if (!protectToast) return;
protectToast.hidden = false;
clearTimeout(toastTimer);
toastTimer = setTimeout(() => { protectToast.hidden = true; }, 2200);
}
document.addEventListener('contextmenu', e => {
if (e.target.closest('.work-thumb, .proof-main-shot, .sub-shot, .lb-media, img')) {
e.preventDefault();
showProtectNotice();
}
});
document.addEventListener('dragstart', e => {
if (e.target.tagName === 'IMG' || e.target.closest('.work-thumb, .proof-gallery-mini, .lb-media')) {
e.preventDefault();
}
});
document.addEventListener('keydown', e => {
const tag = (document.activeElement?.tagName || '').toLowerCase();
if (tag === 'input' || tag === 'textarea') return;
if ((e.ctrlKey || e.metaKey) && ['s', 'u'].includes(e.key.toLowerCase())) {
e.preventDefault();
showProtectNotice();
}
});
document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
a.addEventListener('click', () => trackEvent('hire_click', { platform: 'whatsapp' }));
});
document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
a.addEventListener('click', () => trackEvent('hire_click', { platform: 'email' }));
});
document.querySelectorAll('a[href*="contra.com"]').forEach(a => {
a.addEventListener('click', () => trackEvent('hire_click', { platform: 'contra' }));
});
document.querySelectorAll('a[href*="upwork.com"]').forEach(a => {
a.addEventListener('click', () => trackEvent('hire_click', { platform: 'upwork' }));
});
document.querySelectorAll('a[href*="fiverr.com"]').forEach(a => {
a.addEventListener('click', () => trackEvent('hire_click', { platform: 'fiverr' }));
});
document.querySelectorAll('a[href*="linkedin.com"]').forEach(a => {
a.addEventListener('click', () => trackEvent('social_click', { platform: 'linkedin' }));
});
if (sendWaBrief) {
sendWaBrief.addEventListener('click', () => {
trackEvent('brief_submit', { channel: 'whatsapp', service: selectedService });
const url = `https://wa.me/8801615421013?text=${encodeURIComponent(buildMessage())}`;
window.open(url, '_blank', 'noopener');
});
}
if (sendEmailBrief) {
sendEmailBrief.addEventListener('click', () => {
trackEvent('brief_submit', { channel: 'email', service: selectedService });
const subj = `Project Inquiry: ${selectedService}`;
window.location.href = `mailto:${studioEmail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(buildMessage())}`;
});
}
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
copyBtn.addEventListener('click', async () => {
trackEvent('hire_click', { platform: 'email_copy' });
try {
await navigator.clipboard.writeText(studioEmail);
copyBtn.textContent = 'Copied ✓';
setTimeout(() => (copyBtn.textContent = 'Copy Email'), 2000);
} catch {
window.prompt('Copy email address:', studioEmail);
}
});
}
const statCards = document.querySelectorAll('.circle-stat-card');
const STAT_CIRC = 2 * Math.PI * 50;
const statRafMap = new WeakMap();
function resetStatCard(card) {
const prevRaf = statRafMap.get(card);
if (prevRaf) cancelAnimationFrame(prevRaf);
statRafMap.delete(card);
const ring = card.querySelector('.stat-fill');
const numEl = card.querySelector('.count-num');
const dec = parseInt(card.dataset.decimal || '0', 10);
if (ring) {
ring.style.transition = 'none';
ring.style.strokeDashoffset = String(STAT_CIRC);
}
if (numEl) numEl.textContent = dec ? '0.0' : '0';
}
function animateStatCard(card) {
const prevRaf = statRafMap.get(card);
if (prevRaf) cancelAnimationFrame(prevRaf);
const target = parseFloat(card.dataset.target || '0');
const dec = parseInt(card.dataset.decimal || '0', 10);
const pct = parseFloat(card.dataset.percent || '100') / 100;
const ring = card.querySelector('.stat-fill');
const numEl = card.querySelector('.count-num');
if (prefersReduced) {
if (ring) ring.style.strokeDashoffset = String(STAT_CIRC * (1 - pct));
if (numEl) numEl.textContent = dec ? target.toFixed(dec) : String(Math.round(target));
return;
}
if (ring) {
ring.style.transition = 'none';
ring.style.strokeDashoffset = String(STAT_CIRC);
void ring.getBoundingClientRect();
ring.style.transition = 'stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1)';
requestAnimationFrame(() => {
ring.style.strokeDashoffset = String(STAT_CIRC * (1 - pct));
});
}
const start = performance.now();
const dur = 1250;
function step(now) {
const p = Math.min(1, (now - start) / dur);
const eased = 1 - Math.pow(1 - p, 3);
const val = target * eased;
if (numEl) numEl.textContent = dec ? val.toFixed(dec) : String(Math.round(val));
if (p < 1) {
statRafMap.set(card, requestAnimationFrame(step));
} else {
statRafMap.delete(card);
}
}
statRafMap.set(card, requestAnimationFrame(step));
}
if (statCards.length) {
if (!prefersReduced && 'IntersectionObserver' in window) {
const statIO = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
animateStatCard(entry.target);
} else {
resetStatCard(entry.target);
}
});
}, { threshold: 0.18 });
statCards.forEach(c => statIO.observe(c));
} else {
statCards.forEach(animateStatCard);
}
}
const revealTargets = document.querySelectorAll('.client-ribbon, .hero-copy, .proof-frame, .section-head, .work-card, .portfolio-more, .service-card, .circle-stat-card, .review-card, .about-portrait-card, .timeline-item, .cred-card, .hire-panel, .neon-callout, .faq-list details');
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
revealTargets.forEach((el, idx) => {
el.classList.add('reveal');
el.dataset.stagger = String((idx % 4) * 55);
});
const io = new IntersectionObserver(entries => {
entries.forEach(entry => {
const el = entry.target;
if (entry.isIntersecting) {
el.style.transitionDelay = `${el.dataset.stagger || 0}ms`;
el.classList.add('is-visible');
} else {
el.style.transitionDelay = '0ms';
el.classList.remove('is-visible');
el.classList.toggle('from-top', entry.boundingClientRect.top < 0);
}
});
}, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
revealTargets.forEach(el => io.observe(el));
}
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCat = document.getElementById('lbCat');
const lbTitle = document.getElementById('lbTitle');
const lbDesc = document.getElementById('lbDesc');
const lbSpecs = document.getElementById('lbSpecs');
const lbHireBtn = document.getElementById('lbHireBtn');
const lbNextBtn = document.getElementById('lbNextBtn');
const lbClose = document.getElementById('lbClose');
const lbBackdrop = document.getElementById('lbBackdrop');
let activeIdx = 0;
function openLightbox(idx) {
activeIdx = ((idx % WORKS.length) + WORKS.length) % WORKS.length;
const w = WORKS[activeIdx];
lbImg.src = w.img;
lbImg.alt = w.title;
lbCat.textContent = w.cat;
lbTitle.textContent = w.title;
lbDesc.textContent = w.desc;
lbSpecs.textContent = w.specs;
lbHireBtn.textContent = w.service === 'Pinterest Marketing & Pin Design'
? 'Claim Free 2-Pin Trial →'
: 'Request 1 Rough Preview →';
lbHireBtn.onclick = () => {
setService(w.service);
closeLightbox();
};
lightbox.hidden = false;
document.body.style.overflow = 'hidden';
}
function closeLightbox() {
lightbox.hidden = true;
document.body.style.overflow = '';
}
document.querySelectorAll('[data-lightbox]').forEach(el => {
el.addEventListener('click', () => openLightbox(Number(el.dataset.lightbox)));
});
if (lbNextBtn) lbNextBtn.addEventListener('click', () => openLightbox(activeIdx + 1));
if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
if (lightbox.hidden) return;
if (e.key === 'Escape') closeLightbox();
if (e.key === 'ArrowRight') openLightbox(activeIdx + 1);
if (e.key === 'ArrowLeft') openLightbox(activeIdx - 1);
});
})();