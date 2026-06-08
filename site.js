/* =========================================================
   Pradeep Sharma — Personal Site
   Data-driven rendering + UI interactions
   ========================================================= */

const CONFIG_URL = 'userConfig.json';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
}

function setText(sel, value) {
    const node = $(sel);
    if (node && value != null) node.textContent = value;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function fallbackHandler(src) {
    return function () {
        if (this.dataset.fallbackApplied) return;
        this.dataset.fallbackApplied = '1';
        this.src = src;
    };
}

/* ---------- Renderers ---------- */
function renderProfile(p) {
    if (!p) return;
    setText('#heroGreeting', p.greeting || 'Hello, this is');
    setText('#heroName', p.name);
    setText('#heroRole', p.role);

    const contact = $('#heroContact');
    if (contact && p.email) contact.href = `mailto:${p.email}`;

    const photo = $('#heroPhoto');
    if (photo && p.photo) {
        photo.src = p.photo;
        photo.alt = `Portrait of ${p.name}`;
    }

    if (p.resume) {
        $$('a[href$="Resume.pdf"]').forEach(a => (a.href = p.resume));
    }
}

function renderSocial(list) {
    if (!Array.isArray(list)) return;
    ['#heroSocial', '#footerSocial'].forEach(sel => {
        const container = $(sel);
        if (!container) return;
        container.innerHTML = '';
        list.forEach(item => {
            const a = el('a', 'social-icon');
            a.href = item.href;
            a.setAttribute('aria-label', item.label || item.text || 'Link');
            a.setAttribute('title', item.label || item.text || '');
            if (!item.href.startsWith('mailto:')) {
                a.target = '_blank';
                a.rel = 'noopener';
            }
            a.appendChild(el('i', `bi ${item.icon}`));
            container.appendChild(a);
        });
    });
}

function renderHeroCode(code) {
    const body = $('#codeBody');
    if (!body || !code) return;
    const file = $('.code-file');
    if (file) file.textContent = `${code.objectName || 'profile'}.js`;

    const k = (s) => `<span class="tok-key">${escapeHtml(s)}</span>`;
    const p = (s) => `<span class="tok-prop">${escapeHtml(s)}</span>`;
    const str = (s) => `<span class="tok-string">'${escapeHtml(s)}'</span>`;
    const b = (s) => `<span class="tok-bool">${s}</span>`;
    const u = (s) => `<span class="tok-punct">${escapeHtml(s)}</span>`;
    const fn = (s) => `<span class="tok-fn">${escapeHtml(s)}</span>`;

    const lines = [];
    lines.push(`${k('const')} ${fn(code.objectName || 'profile')} ${u('=')} ${u('{')}`);

    (code.lines || []).forEach(line => {
        let val;
        if (line.type === 'array' && Array.isArray(line.value)) {
            val = u('[') + line.value.map(v => str(v)).join(u(', ')) + u(']');
        } else if (line.type === 'bool') {
            val = b(String(line.value));
        } else {
            val = str(line.value);
        }
        lines.push(`  ${p(line.key)}${u(':')} ${val}${u(',')}`);
    });

    lines.push(`  ${p('available')}${u(':')} ${k('function')}${u('()')} ${u('{')}`);
    lines.push(`    ${k('return')} ${b('true')}${u(';')}`);
    lines.push(`  ${u('}')}`);
    lines.push(u('}') + u(';'));

    body.innerHTML = lines.join('\n');
}

function renderHighlights(list) {
    const container = $('#heroHighlights');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const box = el('div', 'highlight');
        box.appendChild(el('div', 'highlight-value', item.value));
        box.appendChild(el('div', 'highlight-label', item.label));
        container.appendChild(box);
    });
}

function renderSummary(paragraphs) {
    const container = $('#summaryBody');
    if (!container || !Array.isArray(paragraphs)) return;
    container.innerHTML = '';
    paragraphs.forEach(text => container.appendChild(el('p', null, text)));
}

function renderFocusTags(tags) {
    const container = $('#focusTags');
    if (!container || !Array.isArray(tags)) return;
    container.innerHTML = '';
    tags.forEach(t => container.appendChild(el('span', 'focus-tag', t)));
}

function renderSkills(list) {
    const container = $('#skillGrid');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const card = el('div', 'skill-card');
        card.appendChild(el('i', 'bi bi-check2-circle'));
        card.appendChild(el('span', null, item.text));
        container.appendChild(card);
    });
}

function renderExperience(list) {
    const container = $('#timeline');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const row = el('div', 'tl-item');

        const logo = el('div', 'tl-logo');
        if (item.imageSrc) {
            const img = el('img');
            img.src = item.imageSrc;
            img.alt = `${item.company} logo`;
            img.loading = 'lazy';
            logo.appendChild(img);
        }

        const body = el('div', 'tl-body');
        if (item.date) body.appendChild(el('div', 'tl-date', item.date));
        body.appendChild(el('h3', 'tl-role', item.jobTitle));
        body.appendChild(el('div', 'tl-company', item.company));
        if (item.location) body.appendChild(el('div', 'tl-loc', `<i class="bi bi-geo-alt"></i> ${item.location}`));

        row.appendChild(logo);
        row.appendChild(body);
        container.appendChild(row);
    });
}

function renderEducation(list) {
    const container = $('#eduGrid');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const card = el('div', 'edu-card');
        const logo = el('div', 'edu-logo');
        if (item.imageSrc) {
            const img = el('img');
            img.src = item.imageSrc;
            img.alt = `${item.institution} logo`;
            img.loading = 'lazy';
            logo.appendChild(img);
        }
        const info = el('div');
        info.appendChild(el('h3', null, item.institution));
        info.appendChild(el('p', null, item.degree || item.detail || ''));
        card.appendChild(logo);
        card.appendChild(info);
        container.appendChild(card);
    });
}

function renderBlogs(list) {
    const container = $('#blogGrid');
    const section = $('#blogs');
    if (!container) return;
    if (!Array.isArray(list) || list.length === 0) {
        if (section) section.style.display = 'none';
        return;
    }
    container.innerHTML = '';
    list.forEach(item => {
        const hasLink = item.url && item.url !== '#';
        const isExternal = hasLink && /^https?:\/\//i.test(item.url);
        const card = el(hasLink ? 'a' : 'div', 'blog-card');
        if (hasLink) {
            card.href = item.url;
            if (isExternal) {
                card.target = '_blank';
                card.rel = 'noopener';
            }
        }

        const top = el('div', 'blog-top');
        if (item.tag) top.appendChild(el('span', 'blog-tag', item.tag));
        const meta = el('span', null, `${item.date || ''}${item.date && item.readTime ? ' · ' : ''}${item.readTime || ''}`);
        top.appendChild(meta);

        card.appendChild(top);
        card.appendChild(el('h3', 'blog-title', item.title));
        if (item.excerpt) card.appendChild(el('p', 'blog-excerpt', item.excerpt));
        card.appendChild(el('span', 'blog-link',
            hasLink ? 'Read article <i class="bi bi-arrow-right"></i>' : 'Coming soon <i class="bi bi-hourglass-split"></i>'));

        container.appendChild(card);
    });
}

function renderBadges(list) {
    const container = $('#badgeGrid');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const card = el('div', 'badge-card');
        const img = el('img');
        img.src = item.imageUrl;
        img.alt = item.altText || item.title || 'Badge';
        img.loading = 'lazy';
        if (item.fallbackImageUrl) img.onerror = fallbackHandler(item.fallbackImageUrl);
        card.appendChild(img);
        if (item.title) card.appendChild(el('div', 'badge-title', item.title));
        container.appendChild(card);
    });
}

function renderGithub(gh) {
    const container = $('#githubGrid');
    const section = $('#github');
    if (!container || !gh) return;
    container.innerHTML = '';
    let added = 0;
    [gh.overview, gh.languages].forEach(src => {
        if (!src) return;
        const card = el('div', 'github-card');
        const img = el('img');
        img.src = src;
        img.alt = 'GitHub statistics';
        img.loading = 'lazy';
        img.onerror = function () {
            card.remove();
            if (!container.children.length && section) section.style.display = 'none';
        };
        card.appendChild(img);
        container.appendChild(card);
        added++;
    });
    if (!added && section) section.style.display = 'none';
}

function renderCertificates(list) {
    const container = $('#certGrid');
    if (!container || !Array.isArray(list)) return;
    container.innerHTML = '';
    list.forEach(item => {
        const card = el('div', 'cert-card');
        const img = el('img');
        img.src = item.imageUrl;
        img.alt = item.altText || 'Certificate';
        img.loading = 'lazy';
        card.appendChild(img);
        card.addEventListener('click', () => openLightbox(item.imageUrl, img.alt));
        container.appendChild(card);
    });
}

/* ---------- Lightbox ---------- */
function openLightbox(src, alt) {
    const box = $('#lightbox');
    const img = $('#lightboxImg');
    if (!box || !img) return;
    img.src = src;
    img.alt = alt || '';
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const box = $('#lightbox');
    if (!box) return;
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

/* ---------- UI interactions ---------- */
function initUI() {
    const nav = $('#navbar');
    const navLinks = $('#navLinks');
    const navToggle = $('#navToggle');
    const backToTop = $('#backToTop');
    const progress = $('#scrollProgress');
    const sections = $$('main section[id]');
    const linkMap = new Map();
    $$('.nav-link').forEach(link => {
        const id = link.getAttribute('href').replace('#', '');
        linkMap.set(id, link);
    });

    function onScroll() {
        const y = window.scrollY;
        if (nav) nav.classList.toggle('scrolled', y > 10);
        if (backToTop) backToTop.classList.toggle('show', y > 500);

        if (progress) {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = docH > 0 ? `${(y / docH) * 100}%` : '0%';
        }

        let current = '';
        const offset = window.innerHeight * 0.35;
        sections.forEach(sec => {
            if (sec.getBoundingClientRect().top <= offset) current = sec.id;
        });
        linkMap.forEach((link, id) => link.classList.toggle('active', id === current));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
        });
        navLinks.addEventListener('click', e => {
            if (e.target.closest('a')) {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const lightbox = $('#lightbox');
    $('#lightboxClose')?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', e => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeLightbox();
    });

    setText('#year', new Date().getFullYear());
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach(i => i.classList.add('visible'));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(i => observer.observe(i));
}

/* ---------- Bootstrapping ---------- */
async function init() {
    initUI();
    try {
        const res = await fetch(CONFIG_URL);
        if (!res.ok) throw new Error(`Failed to load config: ${res.status}`);
        const data = await res.json();

        renderProfile(data.profile);
        renderSocial(data.social);
        renderHeroCode(data.heroCode);
        renderHighlights(data.highlights);
        renderSummary(data.summary);
        renderFocusTags(data.focusTags);
        renderExperience(data.experienceConfig);
        renderSkills(data.skillsConfig);
        renderEducation(data.educationConfig);
        renderBlogs(data.blogConfig);
        renderBadges(data.badgeConfig);
        renderGithub(data.github);
        renderCertificates(data.certificateConfig);
    } catch (err) {
        console.error(err);
    } finally {
        requestAnimationFrame(initReveal);
    }
}

document.addEventListener('DOMContentLoaded', init);
