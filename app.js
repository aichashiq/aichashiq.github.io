/* Copyright (c) 2026 MD Ashikul Islam (https://aichashiq.github.io). All Rights Reserved. */
(() => {
const WORKS = [
{
img: 'assets/mascot-set.jpg?v=36',
cat: '2D Brand Mascot · Featured',
service: '2D Mascot / Character',
title: 'Multi-Pose 2D Cartoon Character Pack',
desc: 'Consistent multi-pose character lineup across construction, streetwear, tech, and corporate styles — built cleanly in vectors for brand identity, merch, and 2D motion.',
specs: 'Format: Multi-Pose Vector Set (AI, EPS, SVG, 300 DPI PNG) · Full Commercial Rights'
},
{
img: 'assets/behance-fox.jpg?v=36',
cat: 'Corporate 2D Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Executive Fennec Fox — Corporate 2D Brand Mascot',
desc: 'Sharp executive 2D mascot character designed in Adobe Illustrator for SaaS, finance, consulting, and premium brand identities.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + High-Res Transparent PNG'
},
{
img: 'assets/behance-tiger.jpg?v=36',
cat: 'Esports & Gaming Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'White Tiger Ninja — Esports & Gaming 2D Mascot',
desc: 'Dynamic vector mascot character crafted with bold clean line weights for esports jerseys, creator merch, stickers, and stream branding.',
specs: 'Tool: Adobe Illustrator · Print, Merch & Digital Ready Source Files'
},
{
img: 'assets/mascot-monkey.jpg?v=36',
cat: 'Trades & Service Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Construction Handyman Monkey — Brand Mascot',
desc: 'Friendly, confident 2D brand mascot illustrated for construction, HVAC, roofing, plumbing, and home-service businesses across trucks, uniforms, and signage.',
specs: 'Tool: Adobe Illustrator · Print, Vehicle Wrap & Merch Ready Vector Files'
},
{
img: 'assets/mascot-cat.jpg?v=36',
cat: 'EdTech & SaaS Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Smart Black Cat — EdTech & Tech Mascot',
desc: 'Modern tech-savvy 2D mascot character illustrated in Adobe Illustrator for EdTech platforms, SaaS startups, mobile apps, and digital agencies.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + High-Res Transparent PNG'
},
{
img: 'assets/behance-set2.jpg?v=36',
cat: 'Character Pack · 2026 Studio',
service: '2D Mascot / Character',
title: 'Action, Chibi & Streetwear 5-Character Lineup',
desc: 'Versatile multi-style 2D character sheet covering fantasy, chibi, cartoon, and urban streetwear illustration tailored for games, comics, and apparel.',
specs: 'Tools: Adobe Illustrator & Clip Studio Paint EX · Full Commercial Rights'
},
{
img: 'assets/behance-skeleton.jpg?v=36',
cat: 'Streetwear Brand Mascot · 2026 Studio',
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
img: 'assets/mascot-pitbull.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'American Bully Pitbull — Client Vector Retrace',
desc: '100% hand-traced Adobe Illustrator vector retrace commissioned for a client — clean scalable outlines ready for apparel, decals, kennels, and merch.',
specs: 'Tool: Adobe Illustrator · 100% Manual Pen Tool · AI, EPS, SVG, Print PDF'
},
{
img: 'assets/tracing-1.jpg?v=12',
cat: 'Manual Vector Tracing · 2026 Studio',
service: 'Manual Vector Tracing',
title: 'Low-Res Artwork → Crisp Print-Ready Vector',
desc: '100% manual Adobe Illustrator Pen Tool redraw transforming blurry raster art into clean, scalable vector paths ready for DTF, screen printing, and signage.',
specs: 'Tool: Adobe Illustrator · Deliverables: AI, EPS, SVG, CMYK PDF, 300 DPI PNG'
},
{
img: 'assets/tracing-2.jpg?v=12',
cat: 'Manual Vector Tracing · 2026 Studio',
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
},
{
img: 'assets/mascot-chibi.jpg?v=36',
cat: 'Anime & Chibi Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Chibi Action Agent — 2D Anime Mascot Vector',
desc: 'Crisp anime chibi agent character illustrated in Adobe Illustrator for gaming creators, YouTube channels, stickers, and merch.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + 300 DPI PNG'
},
{
img: 'assets/mascot-ninja.jpg?v=36',
cat: 'Game & Creator Art · 2026 Studio',
service: '2D Mascot / Character',
title: 'Stylized Female Ninja Assassin — 2D Game Art',
desc: 'Dynamic stylized 2D character illustration crafted with bold line weights and clean shading for game branding, posters, and esports.',
specs: 'Tools: Adobe Illustrator & Clip Studio Paint EX · Full Commercial Rights'
},
{
img: 'assets/mascot-pinkdog.jpg?v=36',
cat: 'Streetwear Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Streetwear Pink Dog — Custom Merch Mascot',
desc: 'High-attitude urban streetwear cartoon dog mascot built in clean print-ready vector layers for hoodies, tees, and die-cut stickers.',
specs: 'Client Commission · Print-Ready Vector Artwork (AI, EPS, SVG, PNG)'
},
{
img: 'assets/mascot-shaman.jpg?v=36',
cat: 'Fantasy 2D Mascot · 2026 Studio',
service: '2D Mascot / Character',
title: 'Wild Cartoon Shaman — Original 2D Mascot',
desc: 'Expressive comic-style character mascot with dynamic motion pose crafted for tabletop games, comics, and bold brand packaging.',
specs: 'Tool: Adobe Illustrator · Editable Vector Layers & Print-Ready Colors'
},
{
img: 'assets/mascot-strongman.jpg?v=36',
cat: 'Client Commission · 2D Mascot',
service: '2D Mascot / Character',
title: 'Minimalist Cartoon Strongman — Client Character',
desc: 'Clean custom cartoon brand character created directly for a client with bold vector outlines ready for digital branding, merch, and stickers.',
specs: 'Client Commission · Scalable Adobe Illustrator Vector (AI, EPS, SVG, PNG)'
},
{
img: 'assets/mascot-rogue.jpg?v=36',
cat: 'Fantasy Character Art · 2026 Studio',
service: '2D Mascot / Character',
title: 'Fantasy Adventurer Rogue — 2D Vector Character',
desc: 'Stylized full-body 2D fantasy adventurer illustrated with crisp line art and cel-shading for indie games, book covers, and tabletop RPGs.',
specs: 'Tools: Adobe Illustrator & Clip Studio Paint EX · Full Commercial Rights'
},
{
img: 'assets/retrace-clown.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Streetwear Clown Character — Client Vector Retrace',
desc: '100% hand-traced Adobe Illustrator vector redraw commissioned for a streetwear apparel brand — razor-sharp outlines for DTF & screen print.',
specs: '100% Manual Pen Tool · AI, EPS, SVG, CMYK PDF & 300 DPI PNG'
},
{
img: 'assets/retrace-poncho.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Checkered Poncho Character — Client Vector Retrace',
desc: 'Precision manual vector tracing capturing every checkered pattern line cleanly for commercial clothing & vinyl sticker production.',
specs: '100% Manual Pen Tool · Zero Auto-Trace · Print-Ready Vector Layers'
},
{
img: 'assets/retrace-flag.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Flag Pride Streetwear Character — Client Vector Retrace',
desc: 'Detailed client character and emblem redrawn 100% manually in Adobe Illustrator with clean color separation for apparel drops.',
specs: '100% Manual Pen Tool · Color-Separated Print & Embroidery Vector'
},
{
img: 'assets/retrace-girl.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Urban Streetwear Female Character — Client Retrace',
desc: 'Clean scalable vector character rebuild from low-resolution client reference art — smooth anchor points and crisp shading.',
specs: '100% Manual Pen Tool · AI, EPS, SVG & 300 DPI Transparent PNG'
},
{
img: 'assets/retrace-lifter.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: '“Chino Loco” Dumbbell Lifter — Client Vector Retrace',
desc: 'Custom gym & streetwear client artwork rebuilt manually in vector paths so typography, tattoos, and outlines print sharp at any scale.',
specs: '100% Manual Pen Tool · Print, Merch & Decal Ready Vector'
},
{
img: 'assets/retrace-coat.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Curly-Haired Coat Character — Client Vector Retrace',
desc: 'Detailed hair texture and apparel folds hand-traced cleanly in Adobe Illustrator for high-resolution merch & sticker printing.',
specs: '100% Manual Pen Tool · Editable AI, EPS, SVG & Print PDF'
},
{
img: 'assets/retrace-retro.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Retro Hat & Suspenders Character — Client Retrace',
desc: 'Clean vector redraw of a vintage streetwear client character with balanced line weights and crisp print-safe color fills.',
specs: '100% Manual Pen Tool · AI, EPS, SVG & High-Res PNG'
},
{
img: 'assets/retrace-shades.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: 'Shades & Poncho Character — Client Vector Retrace',
desc: 'Commissioned client mascot character manually retraced for sharp commercial printing across apparel, decals, and packaging.',
specs: '100% Manual Pen Tool · Clean Vector Paths · Zero Auto-Trace'
},
{
img: 'assets/retrace-dj.jpg?v=36',
cat: 'Manual Vector Retrace · Client Order',
service: 'Manual Vector Tracing',
title: '“HOMIES” DJ Clown Turntable — Client Vector Retrace',
desc: 'Custom DJ mascot graphic manually redrawn with razor-sharp vector typography and bold print-ready contrast for streetwear merch.',
specs: '100% Manual Pen Tool · AI, EPS, SVG, CMYK PDF & 300 DPI PNG'
},
{
img: 'assets/mascot-spongebob.jpg?v=39',
cat: 'Custom Character Pose · 2026 Studio',
service: '2D Mascot / Character',
title: 'SpongeBob — Custom 2D Character Pose Illustration',
desc: 'Dynamic full-color custom cartoon character pose hand-crafted cleanly in Adobe Illustrator with bold expressive vector linework.',
specs: 'Tool: Adobe Illustrator · Scalable Vector AI/EPS/SVG + 300 DPI PNG'
},
{
img: 'assets/tracing-bmo.jpg?v=39',
cat: 'Manual Vector Tracing · 2026 Studio',
service: 'Manual Vector Tracing',
title: 'BMO Pixel Art → Crisp Print-Ready Vector Redraw',
desc: '100% manual Adobe Illustrator Pen Tool redraw transforming blurry pixelated character art into sharp, scalable vector paths ready for print & merch.',
specs: 'Tool: Adobe Illustrator · 100% Manual Pen Tool · AI, EPS, SVG, CMYK PDF'
}
];
const rootEl = document.documentElement;
const doodleCircle = document.getElementById('doodleCircle');
const doodleRingFill = document.getElementById('doodleRingFill');
const doodlePct = document.getElementById('doodlePct');
const DOODLE_CIRC = 2 * Math.PI * 42;
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVG_NS = 'http://www.w3.org/2000/svg';
let doodleExited = false;
let doodleStage = null;
const rand = (min, max) => Math.round(min + Math.random() * (max - min));
const rf = (min, max) => min + Math.random() * (max - min);
function shakySegment(x1, y1, x2, y2, amp, moveFirst) {
const dist = Math.hypot(x2 - x1, y2 - y1) || 1;
const steps = Math.max(3, Math.min(20, Math.round(dist / 36)));
let d = moveFirst ? `M ${x1.toFixed(1)} ${y1.toFixed(1)}` : '';
const dx = (x2 - x1) / steps;
const dy = (y2 - y1) / steps;
const nx = -(y2 - y1) / dist;
const ny = (x2 - x1) / dist;
for (let i = 1; i <= steps; i++) {
const isEnd = i === steps;
const jEnd = isEnd ? 0 : (Math.random() - 0.5) * 2 * amp;
const jMid = (Math.random() - 0.5) * 2 * amp * 1.25;
const px = x1 + dx * i + nx * jEnd;
const py = y1 + dy * i + ny * jEnd;
const cx = x1 + dx * (i - 0.5) + nx * jMid;
const cy = y1 + dy * (i - 0.5) + ny * jMid;
d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
}
return d;
}
function shakyClosedRect(x1, y1, x2, y2, amp) {
return (
shakySegment(x1, y1, x2, y1, amp, true) +
shakySegment(x2, y1, x2, y2, amp, false) +
shakySegment(x2, y2, x1, y2, amp, false) +
shakySegment(x1, y2, x1, y1, amp, false) +
' Z'
);
}
function makeStrokePath(d, width, opacity, inMin, inMax, outMin, outMax) {
const p = document.createElementNS(SVG_NS, 'path');
p.setAttribute('d', d);
p.setAttribute('pathLength', '100');
p.setAttribute('class', 'ds-stroke');
p.setAttribute('stroke-width', String(width));
if (opacity < 1) p.setAttribute('stroke-opacity', String(opacity));
p.style.setProperty('--s-in', `${rand(inMin, inMax)}ms`);
p.style.setProperty('--s-dur', `${rand(380, 560)}ms`);
p.style.setProperty('--s-out', `${rand(outMin, outMax)}ms`);
p.style.setProperty('--s-edur', `${rand(380, 540)}ms`);
p.style.setProperty('--s-edir', Math.random() < 0.5 ? '102' : '-102');
return p;
}
function buildDoodleStage() {
const scrollX = window.scrollX;
const scrollY = window.scrollY;
const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, window.innerHeight);
const stage = document.createElement('div');
stage.className = 'doodle-stage';
stage.setAttribute('aria-hidden', 'true');
stage.style.height = `${docH}px`;
const paper = document.createElement('div');
paper.className = 'doodle-paper-sheet';
const textLayer = document.createElement('div');
textLayer.className = 'doodle-text-layer';
const linesLayer = document.createElement('div');
linesLayer.className = 'doodle-lines-layer';
const hdrLayer = document.createElement('div');
hdrLayer.className = 'doodle-header-layer';
const hdrBg = document.createElement('div');
hdrBg.className = 'doodle-header-bg';
const hdrText = document.createElement('div');
hdrText.className = 'doodle-header-text';
hdrLayer.appendChild(hdrBg);
hdrLayer.appendChild(hdrText);
stage.appendChild(paper);
stage.appendChild(textLayer);
stage.appendChild(linesLayer);
stage.appendChild(hdrLayer);
const placeSvg = (target, left, top, w, h) => {
const svg = document.createElementNS(SVG_NS, 'svg');
svg.setAttribute('class', 'doodle-box-svg');
svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
svg.style.left = `${left}px`;
svg.style.top = `${top}px`;
svg.style.width = `${w}px`;
svg.style.height = `${h}px`;
target.appendChild(svg);
return svg;
};
const vh = window.innerHeight || 800;
const isNearView = r => r.bottom >= -vh * 0.9 && r.top <= vh * 1.9;
const isSmallScreen = (window.innerWidth || 1200) < 768;
const addBoxAt = (el, isImgBox, isCompact, isFixed) => {
const r = el.getBoundingClientRect();
const w = Math.round(r.width);
const h = Math.round(r.height);
if (w < 16 || h < 14) return;
if (!isFixed && !isNearView(r)) return;
const left = Math.round(r.left + (isFixed ? 0 : scrollX));
const top = Math.round(r.top + (isFixed ? 0 : scrollY));
const host = isFixed ? hdrLayer : linesLayer;
const svg = placeSvg(host, left, top, w, h);
const pad = 1.5;
const amp = isCompact ? 1.55 : 2.1;
svg.appendChild(makeStrokePath(shakyClosedRect(pad, pad, w - pad, h - pad, amp), isCompact ? 1.65 : 1.9, 0.92, 0, 380, 0, 360));
if (!isCompact && !isSmallScreen) {
svg.appendChild(makeStrokePath(shakyClosedRect(pad + 1, pad + 1, w - pad - 1, h - pad - 1, amp + 0.4), 1.05, 0.3, 40, 420, 20, 380));
}
if (isImgBox) {
svg.appendChild(makeStrokePath(shakySegment(pad, pad, w - pad, h - pad, 2.2, true), 1.45, 0.58, 50, 400, 0, 340));
svg.appendChild(makeStrokePath(shakySegment(w - pad, pad, pad, h - pad, 2.2, true), 1.45, 0.58, 50, 400, 0, 340));
const iw = isSmallScreen ? 56 : 68;
const ih = isSmallScreen ? 44 : 52;
const ico = document.createElementNS(SVG_NS, 'svg');
ico.setAttribute('class', 'doodle-box-svg');
ico.setAttribute('viewBox', '0 0 100 80');
ico.style.left = `${Math.round(left + (w - iw) / 2)}px`;
ico.style.top = `${Math.round(top + (h - ih) / 2)}px`;
ico.style.width = `${iw}px`;
ico.style.height = `${ih}px`;
const boxPath = shakyClosedRect(10, 11, 90, 69, 1.8);
const bg = document.createElementNS(SVG_NS, 'path');
bg.setAttribute('d', boxPath);
bg.setAttribute('class', 'ds-box-fill');
bg.style.setProperty('--s-in', `${rand(80, 280)}ms`);
ico.appendChild(bg);
ico.appendChild(makeStrokePath(boxPath, 2.0, 0.95, 60, 380, 20, 360));
ico.appendChild(makeStrokePath('M 33 25 A 6 6 0 1 0 33.1 25 Z', 1.7, 0.9, 100, 420, 0, 350));
ico.appendChild(makeStrokePath('M 33 15 V 12 M 43 25 H 46 M 33 35 V 38 M 23 25 H 20', 1.35, 0.82, 120, 420, 0, 340));
ico.appendChild(makeStrokePath('M 16 62 Q 35 37 50 50 Q 66 32 84 62', 1.95, 0.92, 90, 410, 0, 360));
host.appendChild(ico);
}
};
const addLabelAt = (el, isHand, isHatch, isFixed) => {
const r = el.getBoundingClientRect();
if (r.width < 4 || r.height < 4) return;
if (!isFixed && !isNearView(r)) return;
const raw = typeof el.innerText === 'string' ? el.innerText : (el.textContent || '');
const txt = raw.replace(/\s+/g, ' ').trim();
if (!txt) return;
const cs = getComputedStyle(el);
const node = document.createElement('div');
node.className = 'doodle-label-copy' + (isHand ? ' is-hand' : '') + (isHatch ? ' is-hatch' : '');
node.textContent = txt;
node.style.left = `${Math.round(r.left + (isFixed ? 0 : scrollX))}px`;
node.style.top = `${Math.round(r.top + (isFixed ? 0 : scrollY))}px`;
node.style.width = `${Math.ceil(r.width) + 2}px`;
node.style.height = `${Math.ceil(r.height) + 2}px`;
node.style.fontFamily = cs.fontFamily;
node.style.fontSize = cs.fontSize;
node.style.fontWeight = cs.fontWeight;
node.style.lineHeight = cs.lineHeight;
node.style.letterSpacing = cs.letterSpacing;
const lhNum = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.35) || 20;
if (isHand || r.height <= lhNum * 1.55) node.style.whiteSpace = 'nowrap';
if (!isHand) node.style.textAlign = cs.textAlign;
(isFixed ? hdrText : textLayer).appendChild(node);
};
const hdr = document.querySelector('.site-header');
if (hdr) {
const hr = hdr.getBoundingClientRect();
hdrLayer.style.height = `${Math.round(hr.bottom)}px`;
const hSvg = placeSvg(hdrLayer, 0, Math.round(hr.bottom) - 6, Math.round(hr.width), 12);
hSvg.appendChild(makeStrokePath(shakySegment(0, 6, Math.round(hr.width), 6, 2.0, true), 1.85, 0.9, 10, 200, 30, 340));
hdr.querySelectorAll('.brand-mark').forEach(el => {
addBoxAt(el, false, true, true);
addLabelAt(el, true, false, true);
});
hdr.querySelectorAll('.brand-text strong, .brand-text small, .nav-links a').forEach(el => addLabelAt(el, false, false, true));
hdr.querySelectorAll('.theme-toggle, .header-actions .btn').forEach(el => {
addBoxAt(el, false, true, true);
addLabelAt(el, true, el.classList.contains('btn-primary'), true);
});
}
const boxSel = '.client-ribbon, .proof-frame, .work-card, .service-card, .circle-stat-card, .review-card, .about-portrait-card, .cred-card, .hire-panel, .all-work-banner, .channel-card, .payment-box, .quick-brief, .portfolio-more, .faq-list details, .timeline-item';
const compactSel = 'main .btn, .filter-btn, .pill, .eyebrow, .spec-pill, .panel-badge, .service-tag, .pay-badge, .cred-tag, .quick-brief input, .quick-brief textarea';
const imgSel = '.work-thumb, .proof-main-shot, .sub-shot, .gig-gallery, .gig-reels-strip';
document.querySelectorAll(boxSel).forEach(el => addBoxAt(el, false, false, false));
document.querySelectorAll(compactSel).forEach(el => {
if (!el.closest('#lightbox')) addBoxAt(el, false, true, false);
});
document.querySelectorAll(imgSel).forEach(el => addBoxAt(el, true, false, false));
const headlineSel = 'main h1, main h2, main h3, main h4, .section-kicker, .client-ribbon > span, .designer-chip strong, .designer-chip span, .shot-caption-bar strong, .sub-shot span, .zoom-pill, .circle-value, .circle-label, .rev-stars, .rev-platform, .service-num, .service-link, .faq-list summary';
document.querySelectorAll(headlineSel).forEach(el => {
if (!el.closest('#lightbox')) addLabelAt(el, false, false, false);
});
document.querySelectorAll('main .btn, .filter-btn, .pill, .eyebrow, .spec-pill, .panel-badge, .service-tag, .pay-badge, .cred-tag').forEach(el => {
if (!el.closest('#lightbox')) {
const isHatch = el.classList.contains('btn-primary') || el.classList.contains('active') || el.classList.contains('spec-pill') || el.classList.contains('panel-badge');
addLabelAt(el, true, isHatch, false);
}
});
const wavySel = [
'.hero-lead',
'.trust-strip li',
'.work-meta p',
'.work-cat',
'.proof-footer strong',
'.proof-footer .mono-label',
'.service-card p',
'.service-list li',
'.review-card p',
'.rev-author',
'.about-copy p',
'.timeline-item p',
'.cred-card p',
'.hire-panel > p',
'.channel-card span',
'.payment-box span',
'.all-work-banner p',
'.work-page-lead',
'.faq-list details p',
'.site-footer p'
].join(',');
document.querySelectorAll(wavySel).forEach(el => {
if (el.closest('#lightbox')) return;
const r = el.getBoundingClientRect();
const w = Math.round(r.width);
const h = Math.round(r.height);
if (w < 24 || h < 12 || !isNearView(r)) return;
const cs = getComputedStyle(el);
const lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.45) || 22;
const lines = Math.max(1, Math.min(5, Math.round(h / lh)));
const svg = placeSvg(linesLayer, Math.round(r.left + scrollX), Math.round(r.top + scrollY), w, h);
const stepY = h / lines;
for (let i = 0; i < lines; i++) {
const y = stepY * (i + 0.5);
const isLast = i === lines - 1 && lines > 1;
const endX = w * (isLast ? rf(0.52, 0.78) : rf(0.84, 0.98));
const startX = rf(1, 5);
const d = shakySegment(startX, y, endX, y + rf(-1.4, 1.4), 1.85, true);
const sw = i === 0 && lines > 2 ? 2.15 : 1.65;
svg.appendChild(makeStrokePath(d, sw, 0.78, 20, 440, 0, 380));
}
});
document.body.appendChild(stage);
return stage;
}
function forceCleanupDoodle() {
if (doodleStage) {
doodleStage.remove();
doodleStage = null;
}
rootEl.classList.remove('is-doodle-veil', 'is-doodle-active');
if (doodleCircle) doodleCircle.classList.remove('is-visible', 'is-exiting');
}
function runDoodleStageExit() {
if (doodleExited) return;
doodleExited = true;
window.removeEventListener('resize', onLoadResize);
window.removeEventListener('orientationchange', onLoadResize);
if (doodleRingFill) doodleRingFill.style.strokeDashoffset = '0';
if (doodlePct) doodlePct.textContent = '100%';
if (doodleStage) doodleStage.classList.add('is-erasing');
if (doodleCircle) doodleCircle.classList.add('is-exiting');
setTimeout(forceCleanupDoodle, 980);
}
const initW = window.innerWidth;
function onLoadResize() {
if (!doodleExited && Math.abs(window.innerWidth - initW) > 24) runDoodleStageExit();
}
const doodleAlreadySeen = (() => {
try { return sessionStorage.getItem('aichashiq_doodle_seen') === '1'; } catch { return false; }
})();
if (doodleCircle) {
if (prefersReduced || doodleAlreadySeen) {
forceCleanupDoodle();
} else {
try { sessionStorage.setItem('aichashiq_doodle_seen', '1'); } catch {}
try {
doodleStage = buildDoodleStage();
} catch {
forceCleanupDoodle();
}
rootEl.classList.remove('is-doodle-veil');
if (doodleStage) {
window.addEventListener('resize', onLoadResize, { passive: true });
window.addEventListener('orientationchange', onLoadResize, { passive: true });
if (doodleRingFill) doodleRingFill.style.strokeDashoffset = String(DOODLE_CIRC);
if (doodlePct) doodlePct.textContent = '0%';
requestAnimationFrame(() => {
if (doodleExited) return;
requestAnimationFrame(() => {
if (doodleExited) return;
if (doodleStage) doodleStage.classList.add('is-drawing');
doodleCircle.classList.add('is-visible');
const loadDuration = 1220;
const start = performance.now();
function tickIn(now) {
if (doodleExited) return;
const p = Math.min(1, (now - start) / loadDuration);
const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const pct = Math.round(eased * 100);
if (doodleRingFill) {
doodleRingFill.style.strokeDashoffset = String(DOODLE_CIRC * (1 - eased));
}
if (doodlePct) doodlePct.textContent = `${pct}%`;
if (p < 1) {
requestAnimationFrame(tickIn);
} else {
setTimeout(runDoodleStageExit, 180);
}
}
requestAnimationFrame(tickIn);
});
});
setTimeout(runDoodleStageExit, 2600);
setTimeout(forceCleanupDoodle, 3800);
}
}
}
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
}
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
const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
const cards = document.querySelectorAll('.work-card');
const portfolioGrid = document.getElementById('portfolioGrid');
const motionShowcase = document.getElementById('motionShowcase');
const toggleAllReelsBtn = document.getElementById('toggleAllReelsBtn');
function updateReelsToggleLabel() {
if (!toggleAllReelsBtn || !motionShowcase) return;
const expanded = motionShowcase.classList.contains('is-expanded');
toggleAllReelsBtn.textContent = expanded ? 'Show Top 6 Reels ↑' : 'Show All 18 Animation Reels ↓';
toggleAllReelsBtn.setAttribute('aria-expanded', String(expanded));
}
if (toggleAllReelsBtn && motionShowcase) {
toggleAllReelsBtn.addEventListener('click', () => {
motionShowcase.classList.toggle('is-expanded');
updateReelsToggleLabel();
});
}
filterBtns.forEach(btn => {
btn.addEventListener('click', () => {
const cat = btn.dataset.filter;
filterBtns.forEach(b => {
b.classList.toggle('active', b === btn);
b.setAttribute('aria-selected', String(b === btn));
});
if (cat === 'motion') {
if (portfolioGrid) portfolioGrid.style.display = 'none';
if (motionShowcase) {
motionShowcase.classList.remove('is-hidden');
motionShowcase.classList.add('is-solo', 'is-expanded');
updateReelsToggleLabel();
}
return;
}
if (portfolioGrid) portfolioGrid.style.display = '';
if (motionShowcase) {
motionShowcase.classList.add('is-hidden');
motionShowcase.classList.remove('is-solo');
}
let visIdx = 0;
cards.forEach(c => {
const show = cat === 'all' || (cat === 'recent' ? c.dataset.recent === 'true' : c.dataset.cat === cat);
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
const GIG_GALLERIES = {
mascot: [
{ img: 'assets/fv-mascot-1.jpg?v=31', title: 'Custom 2D Brand Mascots — Official Fiverr Gig Showcase', cat: 'Fiverr Gig Sample · 2D Mascots', service: '2D Mascot / Character' },
{ img: 'assets/fv-mascot-2.jpg?v=31', title: 'Custom 2D Cartoon Character Sheet — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · 2D Mascots', service: '2D Mascot / Character' },
{ img: 'assets/fv-mascot-3.jpg?v=31', title: 'Original Character Design Lineup — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · 2D Mascots', service: '2D Mascot / Character' },
{ img: 'assets/fv-logo-1.jpg?v=31', title: 'Custom Cartoon Mascot Logo — Fiverr Gig Showcase', cat: 'Fiverr Gig Sample · Mascot Logo', service: '2D Mascot / Character' },
{ img: 'assets/fv-logo-2.jpg?v=31', title: 'Business & Gaming Mascot Logo — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Mascot Logo', service: '2D Mascot / Character' },
{ img: 'assets/fv-logo-3.jpg?v=31', title: 'Esports & Brand Mascot Emblem — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Mascot Logo', service: '2D Mascot / Character' },
{ img: 'assets/mascot-set.jpg?v=36', title: 'Multi-Pose 2D Cartoon Character Pack', cat: 'Studio Portfolio · 2D Mascots', service: '2D Mascot / Character' },
{ img: 'assets/behance-fox.jpg?v=36', title: 'Executive Fennec Fox — Brand Mascot', cat: 'Studio Portfolio · 2026 Studio', service: '2D Mascot / Character' },
{ img: 'assets/behance-tiger.jpg?v=36', title: 'White Tiger Ninja — Esports 2D Mascot', cat: 'Studio Portfolio · 2026 Studio', service: '2D Mascot / Character' },
{ img: 'assets/mascot-spongebob.jpg?v=39', title: 'SpongeBob — Custom 2D Character Pose', cat: 'Studio Portfolio · Custom Pose', service: '2D Mascot / Character' }
],
vector: [
{ img: 'assets/fv-vector-1.jpg?v=31', title: 'Manual Vector Tracing Before & After — Official Fiverr Gig', cat: 'Fiverr Gig Sample · Vector Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/fv-vector-2.jpg?v=31', title: 'Logo Redraw & Raster to Vector — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Vector Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/fv-vector-3.jpg?v=31', title: 'Clean Hand-Traced Vector Conversion — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Vector Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/tracing-1.jpg?v=12', title: 'Low-Res Artwork → Crisp Print-Ready Vector', cat: 'Studio Portfolio · Manual Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/tracing-2.jpg?v=12', title: 'Detailed Cartoon Chef — Manual Vector Redraw', cat: 'Studio Portfolio · Manual Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/tracing-bmo.jpg?v=39', title: 'BMO Pixel Art → Crisp Print-Ready Vector Redraw', cat: 'Studio Portfolio · Manual Tracing', service: 'Manual Vector Tracing' },
{ img: 'assets/vector-8pack.jpg?v=12', title: '8-Character Streetwear Manual Vector Retrace Pack', cat: 'Studio Portfolio · Manual Retrace', service: 'Manual Vector Tracing' }
],
pinterest: [
{ img: 'assets/fv-pin-1.jpg?v=31', title: 'Viral Pinterest & Product Pins — Official Fiverr Gig', cat: 'Fiverr Gig Sample · Pinterest SEO', service: 'Pinterest Marketing & Pin Design' },
{ img: 'assets/fv-pin-2.jpg?v=31', title: 'High-CTR Pinterest Pin Pack — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Pinterest SEO', service: 'Pinterest Marketing & Pin Design' },
{ img: 'assets/fv-pin-3.jpg?v=31', title: 'Pinterest SEO & Board Growth — Fiverr Gig Sample', cat: 'Fiverr Gig Sample · Pinterest SEO', service: 'Pinterest Marketing & Pin Design' },
{ img: 'assets/pinterest-strategy.jpg?v=12', title: '3-Angle 1000×1500 Pinterest Pin System', cat: 'Studio Portfolio · Pinterest SEO', service: 'Pinterest Marketing & Pin Design' },
{ img: 'assets/pinterest-redesign.jpg?v=12', title: 'Plain Product Photo → High-CTR Vertical Pin', cat: 'Studio Portfolio · Pinterest Redesign', service: 'Pinterest Marketing & Pin Design' }
],
merch: [
{ img: 'assets/tshirt-1.jpg?v=12', title: 'Custom Vector T-Shirt & Hoodie Graphic', cat: 'Apparel & Merch · Vector Art', service: 'Apparel & Sticker Graphics' },
{ img: 'assets/tshirt-2.jpg?v=12', title: 'Bold Streetwear & Print-Ready Merch Art', cat: 'Apparel & Merch · Streetwear', service: 'Apparel & Sticker Graphics' },
{ img: 'assets/behance-skeleton.jpg?v=36', title: 'Streetwear Skeleton — Custom Client Merch Mascot', cat: 'Apparel & Merch · Commission', service: 'Apparel & Sticker Graphics' },
{ img: 'assets/mascot-pinkdog.jpg?v=36', title: 'Streetwear Pink Dog — Custom Merch Mascot', cat: 'Apparel & Merch · Commission', service: 'Apparel & Sticker Graphics' }
],
print: [
{ img: 'assets/sticker-checklist.jpg?v=12', title: 'Print-Ready Vector & Prepress Rules (CMYK, Bleed & Cut-Lines)', cat: 'Brand Print · Prepress Ready', service: 'Print Collateral & Packaging' }
]
};
let activeGigGallery = null;
let activeGigIndex = 0;
document.querySelectorAll('.gig-gallery[data-gig-gallery]').forEach(gal => {
const key = gal.dataset.gigGallery;
const slides = GIG_GALLERIES[key];
if (!slides || !slides.length) return;
const imgBtn = gal.querySelector('.gig-img-btn');
const imgEl = imgBtn?.querySelector('img');
const badgeEl = gal.querySelector('.gig-slide-badge');
const dotsWrap = gal.querySelector('.gig-dots');
const prevBtn = gal.querySelector('.gig-prev');
const nextBtn = gal.querySelector('.gig-next');
let cur = 0;
if (dotsWrap && slides.length > 1) {
dotsWrap.innerHTML = slides
.map((_, i) => `<button type="button" class="gig-dot${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`)
.join('');
}
const dotBtns = dotsWrap ? [...dotsWrap.querySelectorAll('.gig-dot')] : [];
function renderSlide(nextIdx) {
cur = ((nextIdx % slides.length) + slides.length) % slides.length;
const s = slides[cur];
if (imgEl) {
imgEl.src = s.img;
imgEl.alt = s.title;
}
if (badgeEl) badgeEl.textContent = `${cur + 1} / ${slides.length}`;
dotBtns.forEach((d, i) => d.classList.toggle('active', i === cur));
}
if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); renderSlide(cur - 1); });
if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); renderSlide(cur + 1); });
dotBtns.forEach(d => d.addEventListener('click', e => { e.stopPropagation(); renderSlide(Number(d.dataset.idx)); }));
if (imgBtn) {
imgBtn.addEventListener('click', () => {
activeGigGallery = slides;
activeGigIndex = cur;
openCustomSlideLightbox(slides[cur]);
});
}
});
const REEL_ITEMS = [
{ src: 'assets/reel-1.mp4?v=31',  poster: 'assets/reel-1-poster.jpg?v=31',  viewsNum: '656k',  views: '@aichashiquniverse · ▶ 656k · EN',  title: 'Eye Contact with Crush (Twist)',      tag: '2D Comedy Reel' },
{ src: 'assets/reel-2.mp4?v=31',  poster: 'assets/reel-2-poster.jpg?v=31',  viewsNum: '313k',  views: '@aichashiquniverse · ▶ 313k · EN',  title: 'The Friend Who Slowly Fades',         tag: '2D Storytelling' },
{ src: 'assets/reel-3.mp4?v=31',  poster: 'assets/reel-3-poster.jpg?v=31',  viewsNum: '129k',  views: '@aichashiquniverse · ▶ 129k · EN',  title: '“I\'m So Brave” (Telling Dad)',       tag: '2D Dialogue Comedy' },
{ src: 'assets/reel-4.mp4?v=36',  poster: 'assets/reel-4-poster.jpg?v=36',  viewsNum: '102k',  views: '@aichashiquniverse · ▶ 102k · EN',  title: 'New Year News Interview Twist',       tag: '2D Comedy Skit' },
{ src: 'assets/reel-5.mp4?v=36',  poster: 'assets/reel-5-poster.jpg?v=36',  viewsNum: '42.2k', views: '@aichashiquniverse · ▶ 42.2k · EN', title: 'Heartbreak Street Encounter',         tag: '2D Emotional Story' },
{ src: 'assets/reel-6.mp4?v=36',  poster: 'assets/reel-6-poster.jpg?v=36',  viewsNum: '31.3k', views: '@aichashiquniverse · ▶ 31.3k · EN', title: 'Recording Audio vs. Noisy Family',    tag: '2D Relatable Comedy' },
{ src: 'assets/reel-7.mp4?v=36',  poster: 'assets/reel-7-poster.jpg?v=36',  viewsNum: '25.4k', views: '@aichashiquniverse · ▶ 25.4k · EN', title: '1:01 AM Upside-Down Phone Call',      tag: '2D Comedy Skit' },
{ src: 'assets/reel-8.mp4?v=36',  poster: 'assets/reel-8-poster.jpg?v=36',  viewsNum: '6.4k',  views: '@aichashiquniverse · ▶ 6.4k · EN',  title: 'Party Night Squad Glow-Up',           tag: '2D Collab Motion' },
{ src: 'assets/reel-9.mp4?v=36',  poster: 'assets/reel-9-poster.jpg?v=36',  viewsNum: '5.1k',  views: '@aichashiquniverse · ▶ 5.1k · EN',  title: 'Called Her Cute… Her Brother Came',   tag: '2D Comedy Short' },
{ src: 'assets/reel-10.mp4?v=36', poster: 'assets/reel-10-poster.jpg?v=36', viewsNum: '2.1k',  views: '@aichashiquniverse · ▶ 2.1k · EN',  title: 'Library Study Crush (Anime Loop)',    tag: '2D Anime Short' },
{ src: 'assets/reel-11.mp4?v=36', poster: 'assets/reel-11-poster.jpg?v=36', viewsNum: '2.1k',  views: '@aichashiquniverse · ▶ 2.1k · EN',  title: 'Exam Night vs. Crying Physics Book',  tag: '2D Character Comedy' },
{ src: 'assets/reel-12.mp4?v=36', poster: 'assets/reel-12-poster.jpg?v=36', viewsNum: '1.7k',  views: '@aichashiquniverse · ▶ 1.7k · EN',  title: 'Street Interview: Real Life Talk',    tag: '2D Dialogue Skit' },
{ src: 'assets/reel-13.mp4?v=36', poster: 'assets/reel-13-poster.jpg?v=36', viewsNum: '1.6k',  views: '@aichashiquniverse · ▶ 1.6k · EN',  title: 'Chaotic Squad Singing Collab',        tag: '2D Animated Collab' },
{ src: 'assets/reel-14.mp4?v=36', poster: 'assets/reel-14-poster.jpg?v=36', viewsNum: '1.4k',  views: '@aichashiquniverse · ▶ 1.4k · EN',  title: 'Loud Music Next to You (Meme)',       tag: '2D Loop Animation' },
{ src: 'assets/reel-15.mp4?v=36', poster: 'assets/reel-15-poster.jpg?v=36', viewsNum: '1.2k',  views: '@aichashiquniverse · ▶ 1.2k · EN',  title: '“Daddy\'s Home” Suit Motion Edit',    tag: '2D Motion Ad Style' },
{ src: 'assets/reel-16.mp4?v=36', poster: 'assets/reel-16-poster.jpg?v=36', viewsNum: '988',   views: '@aichashiquniverse · ▶ 988 · EN',   title: 'Mountain Reflection (Life Realization)', tag: '2D Atmospheric Loop' },
{ src: 'assets/reel-17.mp4?v=36', poster: 'assets/reel-17-poster.jpg?v=36', viewsNum: '899',   views: '@aichashiquniverse · ▶ 899 · EN',   title: 'Hand-Drawn Coloring & Shading BTS',   tag: 'Studio Process Reel' },
{ src: 'assets/reel-18.mp4?v=36', poster: 'assets/reel-18-poster.jpg?v=36', viewsNum: '843',   views: '@aichashiquniverse · ▶ 843 · EN',   title: 'Lo-Fi Chill Music Character Loop',    tag: '2D Animated GIF Loop' }
];
const REEL_SUBS = [
[
[0, 4.8, '♪ Romantic music...'],
[4.8, 9.8, 'Both lock eyes & blush...'],
[9.8, 13.8, '“Wait... she\'s smiling at me?!”'],
[13.8, 40, 'Wall sign: “DO NOT PEE HERE!” 😭']
],
[
[0, 2.7, '“Have you ever noticed...”'],
[2.7, 6.1, '“Your best friend didn\'t really leave you...”'],
[6.1, 9.6, '2015: Laughing together every day'],
[9.6, 12.6, '2021: Still inseparable best friends'],
[12.6, 40, '“Bro, when are you free? Miss hanging out.”']
],
[
[0, 3.2, 'Her: “Told your dad about us?”'],
[3.2, 4.3, 'Him: “Oh no...”'],
[4.3, 8.2, '“Wait, telling him now — not scared!”'],
[8.2, 13.5, 'Practice: “Dad, I want to marry her...”'],
[13.5, 40, '(Still practicing nervously...)']
],
[
[0, 3.2, 'Reporter: “What did you pray for this New Year?”'],
[3.2, 7.2, '“Sir, I pray God blesses everyone...”'],
[7.2, 11.8, '“...just start with ME first!” 😂'],
[11.8, 14.5, '“Happy New Year!”'],
[14.5, 19.0, 'Friend: “Wait — doesn\'t the world end in 2026?!”'],
[19.0, 40, 'Enjoy Today · Happy New Year!']
],
[
[0, 6.2, 'Walking down the street on an ordinary day...'],
[6.2, 12.2, 'Spots her holding someone else\'s hand...'],
[12.2, 20.0, 'She freezes when their eyes meet...'],
[20.0, 27.2, 'Flashback: All their happy memories together...'],
[27.2, 40, 'Her: “Sorry... I love someone else now.”']
],
[
[0, 5.2, '“Okay listen, I wanted to tell you...”'],
[5.2, 12.0, '(Instant household chaos erupts outside!)'],
[12.0, 17.2, 'Family: “Who\'s been in the bathroom an hour?!”'],
[17.2, 25.0, '(Soul leaves his body — dogs barking too!)'],
[25.0, 40, '“...I give up recording today.” 😭']
],
[
[0, 3.8, 'Reads phone upside down (1:01 AM looks like 10:11!)'],
[3.8, 13.8, '♪ Loud ringtone: “Pick up your phone!”'],
[13.8, 21.5, '“It\'s 10 AM! We had to meet the bride at 9!”'],
[21.5, 27.0, 'Friend checks clock (1:13 AM): “BRO IT\'S 1 AM!!”'],
[27.0, 40, '“Wait what are you on?! Hanging up!” 😂']
],
[
[0, 6.5, 'Her: “Are you coming to the party?” · “Definitely!”'],
[6.5, 14.2, 'Friends on calls: “Yeah, I\'m coming too!”'],
[14.2, 19.2, 'Everyone: “Count me in for tonight!”'],
[19.2, 28.0, '♪ Party Night: Squad pulls up in sharp suits!'],
[28.0, 40, '♪ Full 2D creator squad transformation!']
],
[
[0, 2.8, '“Come on, you\'re making such a big deal...”'],
[2.8, 7.2, '(Her angry brother shows up with a nailed bat!)'],
[7.2, 11.2, '“I literally only said one thing...”'],
[11.2, 40, '“...that you look very beautiful today!” 😅']
],
[
[0, 3.8, '♪ Studying quietly in the library...'],
[3.8, 10.5, 'She leans in to help him write… *instant blush*'],
[10.5, 14.8, '♪ Daydreaming about her all afternoon...'],
[14.8, 40, '♪ Chilling with love songs (@AichAshiq cord)']
],
[
[0, 5.5, '*Big yawn* Waking up at his study desk...'],
[5.5, 11.5, '“I\'m tired from sleeping… need another nap!”'],
[11.5, 16.5, '“Exam is tomorrow! Better study a little...”'],
[16.5, 25.0, 'Book singing: “Don\'t touch me! Stay away!”'],
[25.0, 40, 'Crying Physics Book: “Let me go! You\'ll never get me!” 😭']
],
[
[0, 4.8, 'Reporter: “Suppose you\'re poor…” · “I AM poor!”'],
[4.8, 9.2, '“We\'re middle class — that\'s just called poor!”'],
[9.2, 14.8, 'Reporter: “Suppose you had a GF — why would she stay?”'],
[14.8, 21.5, '“Probably because she\'s even poorer than me!”'],
[21.5, 26.5, 'Reporter: “Maybe she truly loves you?”'],
[26.5, 40, '“Bro, without money even family forgets you…” 😢']
],
[
[0, 4.2, '“When the squad hasn\'t caused chaos in days...”'],
[4.2, 7.2, 'Friend #2 joins in with a mic at full blast!'],
[7.2, 40, 'Friend #3: “Why am I even friends with them…” 😂']
],
[
[0, 12.0, 'POV: Stranger next to you blasts loud music on speaker…'],
[12.0, 27.0, 'Trying to survive the noise without losing it… 🎧'],
[27.0, 40, '*Finally snaps & knocks the speaker out!* 💥']
],
[
[0, 4.5, 'Custom 2D Character Motion & Glitch Transition'],
[4.5, 15.5, '♪ Beat-synced frame flashes & dynamic lighting'],
[15.5, 40, '“Daddy\'s Home” — High-Impact 2D Social Ad Style']
],
[
[0, 6.0, '“When you realize who you were…”'],
[6.0, 13.5, '“…who you could have been, and where you are.”'],
[13.5, 40, 'Created by @AichAshiqUniverse · 2D Motion']
],
[
[0, 3.0, 'Final 2D Character Frame — 100% Hand-Crafted'],
[3.0, 13.0, 'Step 1: Clean Vector Line Art & Flat Coloring'],
[13.0, 26.0, 'Step 2: Custom Lighting, Shadows & Cel-Shading'],
[26.0, 40, 'Step 3: Final Polish Ready for 2D Animation!']
],
[
[0, 10.0, '♪ Smooth 2D Lo-Fi Character Animation Loop'],
[10.0, 20.0, 'Subtle breathing & floating musical notes'],
[20.0, 40, 'Ideal for Spotify Canvas, YouTube Lo-Fi & GIF Ads']
]
];
function getSubLine(idx, t) {
const cues = REEL_SUBS[idx] || [];
if (!cues.length) return '';
const cue = cues.find(c => t >= c[0] && t < c[1]) || cues[cues.length - 1];
return cue ? cue[2] : '';
}
const reelTiles = [...document.querySelectorAll('#gigReelsStrip .reel-tile')];
const motionReelsGrid = document.getElementById('motionReelsGrid');
const reelModal = document.getElementById('reelModal');
const reelModalBackdrop = document.getElementById('reelModalBackdrop');
const reelModalClose = document.getElementById('reelModalClose');
const rmVideo = document.getElementById('rmVideo');
const rmSub = document.getElementById('rmSub');
const rmViews = document.getElementById('rmViews');
const rmTitle = document.getElementById('rmTitle');
const rmMuteBtn = document.getElementById('rmMuteBtn');
const rmPlayIndicator = document.getElementById('rmPlayIndicator');
const rmBookBtn = document.getElementById('rmBookBtn');
const reelPrevBtn = document.getElementById('reelPrevBtn');
const reelNextBtn = document.getElementById('reelNextBtn');
let activeReelIdx = 0;
function syncModalSub() {
if (!rmVideo || !rmSub) return;
rmSub.textContent = getSubLine(activeReelIdx, rmVideo.currentTime || 0);
}
function openReelModal(idx) {
if (!reelModal || !rmVideo) return;
activeReelIdx = ((idx % REEL_ITEMS.length) + REEL_ITEMS.length) % REEL_ITEMS.length;
const item = REEL_ITEMS[activeReelIdx];
reelTiles.forEach(t => {
const v = t.querySelector('video');
if (v) { v.muted = true; v.pause(); }
});
if (motionReelsGrid) {
motionReelsGrid.querySelectorAll('.motion-reel-card').forEach(card => {
card.classList.remove('is-hover-playing');
const v = card.querySelector('video');
if (v) { v.muted = true; v.pause(); }
});
}
document.querySelectorAll('.work-card-reel').forEach(card => {
card.classList.remove('is-hover-playing');
const v = card.querySelector('video');
if (v) { v.muted = true; v.pause(); }
});
rmVideo.src = item.src;
rmVideo.poster = item.poster;
rmVideo.muted = false;
rmVideo.currentTime = 0;
if (rmViews) rmViews.textContent = item.views;
if (rmTitle) rmTitle.textContent = `${activeReelIdx + 1}/${REEL_ITEMS.length} · ${item.title}`;
if (rmMuteBtn) rmMuteBtn.textContent = '🔊';
if (rmPlayIndicator) rmPlayIndicator.hidden = true;
syncModalSub();
reelModal.hidden = false;
document.body.style.overflow = 'hidden';
rmVideo.play().catch(() => {
if (rmPlayIndicator) rmPlayIndicator.hidden = false;
});
trackEvent('reel_modal_open', { reel: activeReelIdx + 1, title: item.title });
}
function closeReelModal() {
if (!reelModal || reelModal.hidden) return;
if (rmVideo) {
rmVideo.pause();
rmVideo.muted = true;
}
reelModal.hidden = true;
document.body.style.overflow = '';
reelTiles.forEach(t => {
const v = t.querySelector('video');
if (v) {
v.muted = true;
v.play().catch(() => {});
}
});
}
if (rmVideo) {
rmVideo.addEventListener('timeupdate', syncModalSub);
rmVideo.addEventListener('seeked', syncModalSub);
rmVideo.addEventListener('click', () => {
if (rmVideo.paused) {
rmVideo.play().catch(() => {});
if (rmPlayIndicator) rmPlayIndicator.hidden = true;
} else {
rmVideo.pause();
if (rmPlayIndicator) rmPlayIndicator.hidden = false;
}
});
}
if (rmPlayIndicator && rmVideo) {
rmPlayIndicator.addEventListener('click', () => {
rmVideo.play().catch(() => {});
rmPlayIndicator.hidden = true;
});
}
if (rmMuteBtn && rmVideo) {
rmMuteBtn.addEventListener('click', () => {
rmVideo.muted = !rmVideo.muted;
rmMuteBtn.textContent = rmVideo.muted ? '🔇' : '🔊';
});
}
if (reelPrevBtn) reelPrevBtn.addEventListener('click', () => openReelModal(activeReelIdx - 1));
if (reelNextBtn) reelNextBtn.addEventListener('click', () => openReelModal(activeReelIdx + 1));
if (reelModalClose) reelModalClose.addEventListener('click', closeReelModal);
if (reelModalBackdrop) reelModalBackdrop.addEventListener('click', closeReelModal);
if (rmBookBtn) rmBookBtn.addEventListener('click', closeReelModal);
const canHoverDevice = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
document.querySelectorAll('.work-card-reel[data-reel-card]').forEach(card => {
const idx = Number(card.dataset.reelCard);
const vid = card.querySelector('.wtr-vid');
const subEl = card.querySelector('.wtr-sub');
const btn = card.querySelector('[data-open-reel]');
let lastLine = '';
if (vid && subEl) {
vid.addEventListener('timeupdate', () => {
const line = getSubLine(idx, vid.currentTime || 0);
if (line && line !== lastLine) {
lastLine = line;
subEl.textContent = line;
}
});
}
if (canHoverDevice && vid) {
card.addEventListener('mouseenter', () => {
if (!vid.getAttribute('src')) vid.setAttribute('src', vid.dataset.src);
vid.muted = true;
card.classList.add('is-hover-playing');
vid.play().catch(() => {});
});
card.addEventListener('mouseleave', () => {
card.classList.remove('is-hover-playing');
vid.pause();
});
}
if (btn) btn.addEventListener('click', () => openReelModal(idx));
});
if (motionReelsGrid) {
motionReelsGrid.innerHTML = REEL_ITEMS.map((item, idx) => `
<article class="motion-reel-card" data-reel-idx="${idx}" role="button" tabindex="0" aria-label="Play ${item.title} with voice and English subtitles">
<div class="mr-media">
<img src="${item.poster}" alt="${item.title} — 2D Animation Reel" loading="lazy" />
<video muted loop playsinline preload="none" data-src="${item.src}"></video>
<span class="mr-views">▶ ${item.viewsNum} · EN</span>
<span class="mr-play" aria-hidden="true">▶</span>
<div class="mr-sub" aria-live="off">${getSubLine(idx, 0)}</div>
</div>
<div class="mr-caption">
<strong>${item.title}</strong>
<span>${item.tag}</span>
</div>
</article>
`).join('');
motionReelsGrid.querySelectorAll('.motion-reel-card').forEach(card => {
const idx = Number(card.dataset.reelIdx);
const vid = card.querySelector('video');
const subEl = card.querySelector('.mr-sub');
let lastLine = '';
if (vid && subEl) {
vid.addEventListener('timeupdate', () => {
const line = getSubLine(idx, vid.currentTime || 0);
if (line && line !== lastLine) {
lastLine = line;
subEl.textContent = line;
}
});
}
if (canHoverDevice && vid) {
card.addEventListener('mouseenter', () => {
if (!vid.getAttribute('src')) vid.setAttribute('src', vid.dataset.src);
vid.muted = true;
card.classList.add('is-hover-playing');
vid.play().catch(() => {});
});
card.addEventListener('mouseleave', () => {
card.classList.remove('is-hover-playing');
vid.pause();
});
}
card.addEventListener('click', () => openReelModal(idx));
card.addEventListener('keydown', e => {
if (e.key === 'Enter' || e.key === ' ') {
e.preventDefault();
openReelModal(idx);
}
});
});
}
if (reelTiles.length) {
reelTiles.forEach((tile, idx) => {
const reelIdx = Number(tile.dataset.reelIdx ?? idx);
const v = tile.querySelector('video');
const subEl = tile.querySelector('.reel-sub');
if (v && subEl) {
let lastLine = '';
const syncSub = () => {
const line = getSubLine(reelIdx, v.currentTime || 0);
if (line && line !== lastLine) {
lastLine = line;
subEl.textContent = line;
}
};
v.addEventListener('timeupdate', syncSub);
v.addEventListener('seeked', syncSub);
syncSub();
}
tile.addEventListener('click', () => openReelModal(reelIdx));
});
}
const PACKAGES = {
mascot: {
service: '2D Mascot / Character',
shortTitle: 'Custom 2D Brand Mascot',
ctaTail: 'Rough Sketch First →',
basic: {
tierLabel: 'Basic',
name: 'Simple Character',
price: 15,
days: '3 Days Delivery',
restMeta: '3 Revisions',
expDays: 'Express 2-Day Delivery',
expAdd: 5,
items: [
'1 Custom Half-Body or Chibi Character + Full Color',
'High-Res 300 DPI Transparent PNG & JPG',
'1 Rough Concept Sketch Preview Before Order'
]
},
standard: {
tierLabel: 'Standard',
name: 'Full Custom Cartoon Character',
price: 35,
days: '4 Days Delivery',
restMeta: '6 Revisions',
expDays: 'Express 3-Day Delivery',
expAdd: 10,
items: [
'1 Custom Character with Custom Pose, Outfit & Expression',
'Full Color + High-Res 300 DPI Transparent PNG',
'Editable Vector Source File + Commercial Use Included'
]
},
premium: {
tierLabel: 'Premium',
name: 'Professional Detailed Character',
price: 70,
days: '6 Days Delivery',
restMeta: 'Unlimited Revisions',
expDays: 'Express 4-Day Delivery',
expAdd: 20,
items: [
'Full-Body Character with Custom Pose, Outfit & Accessories',
'Detailed Shading + Custom Background / Scene Included',
'All Editable Source Files + Full Commercial Use Rights'
]
}
},
vector: {
service: 'Manual Vector Tracing',
shortTitle: 'Manual Vector Tracing',
ctaTail: 'Rough Preview First →',
basic: {
tierLabel: 'Basic',
name: 'Basic Vector Tracing',
price: 10,
days: '2 Days Delivery',
restMeta: '2 Revisions',
expDays: 'Express 24h Rush Delivery',
expAdd: 5,
items: [
'100% Manual Vector Tracing (Zero Auto-Trace)',
'1 Simple Logo or Icon Image with Clean Vector Paths',
'Deliverables: AI, EPS, SVG & High-Res PNG'
]
},
standard: {
tierLabel: 'Standard',
name: 'Professional Vector Tracing',
price: 25,
days: '3 Days Delivery',
restMeta: '3 Revisions',
expDays: 'Express 1-Day Delivery',
expAdd: 10,
items: [
'100% Manual Vector Tracing or Redesign (Zero Auto-Trace)',
'1 Standard Logo, Mascot, or Graphic with Detailed Paths',
'Full Print & Web Pack: AI, EPS, SVG, PDF & 300 DPI PNG'
]
},
premium: {
tierLabel: 'Premium',
name: 'Advanced Vector Tracing',
price: 50,
days: '4 Days Delivery',
restMeta: '5 Revisions',
expDays: 'Express 2-Day Delivery',
expAdd: 15,
items: [
'100% Manual Complex Tracing (Illustration, Mascot, or T-Shirt Art)',
'High-Quality Precision Vector Redrawing & Color Separation',
'Complete Production Pack: AI, EPS, SVG, PDF & 300 DPI PNG'
]
}
},
pinterest: {
service: 'Pinterest Marketing & Pin Design',
shortTitle: 'Pinterest Pin Pack',
ctaTail: 'Free 2-Pin Audit →',
basic: {
tierLabel: 'Basic',
name: '5 Custom Pinterest Pins',
price: 10,
days: '2 Days Delivery',
restMeta: '3 Revisions · 5 Posts',
items: [
'5 Custom Pinterest or Product Pins (1000×1500px PNG/JPG)',
'High-CTR Pin Titles Crafted for Pinterest Search',
'Includes Free 2-Pin Analytics Audit Before Ordering'
]
},
standard: {
tierLabel: 'Standard',
name: '15 Pinterest Pins + SEO Copy',
price: 25,
days: '3 Days Delivery',
restMeta: '5 Revisions · Source Files',
items: [
'15 Custom Pinterest & Product Pins (1000×1500px)',
'Keyword-Researched Pin Titles & SEO Descriptions',
'Editable Source Files Included (Plus Free 2-Pin Trial Audit)'
]
},
premium: {
tierLabel: 'Premium',
name: '30 Pins + Pinterest Manager',
price: 50,
days: '5 Days Delivery',
restMeta: 'Unlimited Revisions · Source Files',
items: [
'30 Custom Viral & Product Pins Optimized for Clicks & Saves',
'Full Pinterest SEO Copy + Complete Board Setup',
'Editable Source Files + Unlimited Revisions Included'
]
}
},
merch: {
service: 'Apparel & Sticker Graphics',
shortTitle: 'T-Shirt / Sticker Art',
ctaTail: 'Rough Concept First →',
basic: {
tierLabel: 'Basic',
name: 'Starter Artwork (Entry Level)',
price: 10,
days: '2 Days Delivery',
restMeta: '2 Revisions · 1 Concept',
items: [
'1 Simple T-Shirt or Sticker Design (Typography, Text & Shapes)',
'High-Res Transparent 300 DPI PNG & JPG',
'Ready for Immediate Print & Merch Upload'
]
},
standard: {
tierLabel: 'Standard',
name: 'Professional Artwork',
price: 25,
days: '3 Days Delivery',
restMeta: '3 Revisions · Source File',
items: [
'1 Custom Graphic T-Shirt or Sticker Design',
'Vector Illustration + Custom Typography & Creative Details',
'Editable Source Files: AI, EPS, SVG, 300 DPI PNG & JPG'
]
},
premium: {
tierLabel: 'Premium',
name: 'Premium Illustration',
price: 50,
days: '4 Days Delivery',
restMeta: '5 Revisions · Commercial Use',
items: [
'1 Highly Detailed Custom Artwork or Original Character Illustration',
'Advanced Vector Artwork, Professional Typography & Composition',
'AI, EPS, SVG, PDF, PNG, JPG + Editable Source + Commercial Use'
]
}
},
motion: {
service: '2D Animated Ads & Shorts',
shortTitle: '2D Animated Social Ad / GIF',
ctaTail: 'Rough Storyboard First →',
basic: {
tierLabel: 'Basic',
name: 'Simple Animated Design (5–7s)',
price: 25,
days: '5 Days Delivery',
restMeta: '2 Revisions · 1 Concept',
expDays: 'Express 3-Day Delivery',
expAdd: 10,
items: [
'5–7 Seconds Simple 2D Social Media Ad or Animated GIF',
'2D Motion Graphics, Animated Text, Logo & Basic Elements',
'Delivered in Crisp MP4 or GIF Format'
]
},
standard: {
tierLabel: 'Standard',
name: 'Professional Animation (10–15s)',
price: 65,
days: '8 Days Delivery',
restMeta: '3 Revisions · 2–3 Scenes',
expDays: 'Express 5-Day Delivery',
expAdd: 20,
items: [
'10–15s Custom 2D Social Ad or GIF with Character/Object Motion',
'Custom 2D Illustrations, Animated Typography & Transitions',
'Background Music & Sound Effects · Delivered in MP4 or GIF'
]
},
premium: {
tierLabel: 'Premium',
name: 'Advanced 2D Animation (20–30s)',
price: 130,
days: '20 Days Delivery',
restMeta: '4 Revisions · 3–4 Scenes',
expDays: 'Express 12-Day Delivery',
expAdd: 35,
items: [
'20–30s Premium Social Ad or GIF with Custom Character Animation',
'3–4 Scenes, Pro Transitions, Effects, SFX & Background Music',
'MP4 or GIF in 2 Aspect Ratios + Editable Source File Included'
]
}
}
};
document.querySelectorAll('.service-card[data-pkg-service]').forEach(card => {
const key = card.dataset.pkgService;
const svc = PACKAGES[key];
if (!svc) return;
const tabs = card.querySelectorAll('.pkg-tab[data-tier]');
const nameEl = card.querySelector('.pkg-name');
const metaEl = card.querySelector('.pkg-meta');
const priceEl = card.querySelector('.pkg-price');
const listEl = card.querySelector('.pkg-list');
const ctaEl = card.querySelector('.pkg-cta');
const expWrap = card.querySelector('.pkg-express');
const expCb = card.querySelector('.pkg-exp-cb');
const expText = card.querySelector('.pkg-exp-text');
const expAddEl = card.querySelector('.pkg-exp-add');
let activeTier = 'standard';
function renderPkg() {
const pkg = svc[activeTier];
if (!pkg) return;
const hasExp = Boolean(pkg.expAdd && expCb);
const isExp = Boolean(hasExp && expCb.checked);
const total = pkg.price + (isExp ? pkg.expAdd : 0);
const deliveryTxt = isExp ? `⚡ ${pkg.expDays}` : pkg.days;
if (nameEl) nameEl.textContent = pkg.name;
if (metaEl) metaEl.textContent = `${deliveryTxt} · ${pkg.restMeta}`;
if (priceEl) {
priceEl.textContent = `$${total}`;
priceEl.classList.toggle('is-express', isExp);
}
if (expWrap) expWrap.classList.toggle('is-checked', isExp);
if (hasExp && expText) expText.innerHTML = `Need it faster? <strong>${pkg.expDays}</strong>`;
if (hasExp && expAddEl) expAddEl.textContent = `+$${pkg.expAdd}`;
if (listEl) {
listEl.innerHTML = pkg.items.map(i => `<li>${i}</li>`).join('');
}
if (ctaEl) {
ctaEl.textContent = isExp
? `Book Direct / Contra ($${total} · Express) · ${svc.ctaTail}`
: `Book Direct / Contra ($${total}) · ${svc.ctaTail}`;
ctaEl.dataset.pkgLabel = isExp
? `${svc.shortTitle} — ${pkg.tierLabel} ($${total} incl. ${pkg.expDays} +$${pkg.expAdd}) · 0% Fee Direct/Contra`
: `${svc.shortTitle} — ${pkg.tierLabel} ($${total} · ${pkg.name}) · 0% Fee Direct/Contra`;
}
}
tabs.forEach(tab => {
tab.addEventListener('click', () => {
const tierKey = tab.dataset.tier;
if (!svc[tierKey]) return;
activeTier = tierKey;
tabs.forEach(t => {
t.classList.toggle('active', t === tab);
t.setAttribute('aria-selected', String(t === tab));
});
if (expCb) expCb.checked = false;
renderPkg();
});
});
if (expCb) {
expCb.addEventListener('change', () => {
renderPkg();
trackEvent('express_toggle', { service: key, tier: activeTier, checked: expCb.checked });
});
}
renderPkg();
});
const hireModal = document.getElementById('hireModal');
const hireModalBackdrop = document.getElementById('hireModalBackdrop');
const hireModalClose = document.getElementById('hireModalClose');
const hirePaneDirect = document.getElementById('hirePaneDirect');
const hirePanePlatform = document.getElementById('hirePanePlatform');
function openHireModal(mode) {
if (!hireModal) return;
if (hirePaneDirect) hirePaneDirect.hidden = mode !== 'direct';
if (hirePanePlatform) hirePanePlatform.hidden = mode !== 'platform';
hireModal.hidden = false;
document.body.style.overflow = 'hidden';
trackEvent('hire_modal_open', { track: mode });
}
function closeHireModal() {
if (!hireModal || hireModal.hidden) return;
hireModal.hidden = true;
document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-hire-modal]').forEach(btn => {
btn.addEventListener('click', () => openHireModal(btn.dataset.openHireModal));
});
if (hireModalClose) hireModalClose.addEventListener('click', closeHireModal);
if (hireModalBackdrop) hireModalBackdrop.addEventListener('click', closeHireModal);
if (directEmailLink) directEmailLink.addEventListener('click', closeHireModal);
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
const pkgLabel = link.dataset.pkgLabel;
const notesEl = document.getElementById('briefNotes');
if (pkgLabel && notesEl) {
const prefix = `Selected Package: ${pkgLabel}\nProject details: `;
if (!notesEl.value.trim() || notesEl.value.startsWith('Selected Package:')) {
notesEl.value = prefix;
}
}
if (pkgLabel) trackEvent('package_select', { package: pkgLabel });
setTimeout(() => document.getElementById('clientName')?.focus({ preventScroll: true }), 420);
});
});
const floatingBriefBtn = document.getElementById('floatingBriefBtn');
if (floatingBriefBtn) {
floatingBriefBtn.addEventListener('click', () => {
trackEvent('hire_click', { platform: 'floating_free_preview_cta' });
setTimeout(() => document.getElementById('clientName')?.focus({ preventScroll: true }), 420);
});
}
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
function openCustomSlideLightbox(s) {
if (!s || !lightbox) return;
lbImg.src = s.img;
lbImg.alt = s.title;
lbCat.textContent = s.cat;
lbTitle.textContent = s.title;
lbDesc.textContent = 'Official studio sample matching our Fiverr & direct service packages. Click below to request a free rough concept preview before committing.';
lbSpecs.textContent = '100% Original Hand-Crafted Studio Artwork · Full Commercial Files Included in Standard & Premium';
lbHireBtn.textContent = s.service === 'Pinterest Marketing & Pin Design'
? 'Claim Free 2-Pin Trial →'
: 'Request 1 Rough Preview →';
lbHireBtn.onclick = () => {
setService(s.service);
closeLightbox();
};
lightbox.hidden = false;
document.body.style.overflow = 'hidden';
}
function openLightbox(idx) {
activeGigGallery = null;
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
function stepLightbox(dir) {
if (activeGigGallery && activeGigGallery.length) {
activeGigIndex = ((activeGigIndex + dir) % activeGigGallery.length + activeGigGallery.length) % activeGigGallery.length;
openCustomSlideLightbox(activeGigGallery[activeGigIndex]);
} else {
openLightbox(activeIdx + dir);
}
}
function closeLightbox() {
lightbox.hidden = true;
document.body.style.overflow = '';
}
document.querySelectorAll('[data-lightbox]').forEach(el => {
el.addEventListener('click', () => openLightbox(Number(el.dataset.lightbox)));
});
if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepLightbox(1));
if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
if (reelModal && !reelModal.hidden) {
if (e.key === 'Escape') closeReelModal();
if (e.key === 'ArrowRight') openReelModal(activeReelIdx + 1);
if (e.key === 'ArrowLeft') openReelModal(activeReelIdx - 1);
return;
}
if (e.key === 'Escape' && hireModal && !hireModal.hidden) {
closeHireModal();
return;
}
if (!lightbox || lightbox.hidden) return;
if (e.key === 'Escape') closeLightbox();
if (e.key === 'ArrowRight') stepLightbox(1);
if (e.key === 'ArrowLeft') stepLightbox(-1);
});
})();