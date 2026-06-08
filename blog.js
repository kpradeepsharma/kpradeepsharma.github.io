/* =========================================================
   Pradeep Sharma — Blog
   Powers the listing page (blog.html) and post page
   (blog-post.html). Posts are Markdown files indexed in
   blog/posts.json. Content is repo-authored; rendered
   Markdown is sanitized as defense-in-depth.
   ========================================================= */

const POSTS_INDEX = 'blog/posts.json';
const POSTS_DIR = 'blog/posts/';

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

function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

async function loadIndex() {
    const res = await fetch(POSTS_INDEX);
    if (!res.ok) throw new Error(`Failed to load posts index: ${res.status}`);
    const data = await res.json();
    const posts = Array.isArray(data.posts) ? data.posts : [];
    // Most popular first (by likes), then newest first as a tie-breaker
    return posts.slice().sort((a, b) =>
        ((b.likes || 0) - (a.likes || 0)) || (new Date(b.date) - new Date(a.date)));
}

/* ---------- Listing page ---------- */
async function renderListing() {
    const list = $('#blogList');
    const empty = $('#blogEmpty');
    try {
        const posts = await loadIndex();
        list.innerHTML = '';
        if (!posts.length) {
            if (empty) empty.hidden = false;
            return;
        }
        posts.forEach(post => {
            const card = el('a', 'blog-card reveal');
            card.href = `blog-post.html?post=${encodeURIComponent(post.slug)}`;

            const top = el('div', 'blog-top');
            if (post.tag) top.appendChild(el('span', 'blog-tag', post.tag));
            top.appendChild(el('span', null,
                `${formatDate(post.date)}${post.readTime ? ' · ' + post.readTime : ''}`));

            card.appendChild(top);
            card.appendChild(el('h3', 'blog-title', post.title));
            if (post.excerpt) card.appendChild(el('p', 'blog-excerpt', post.excerpt));
            card.appendChild(el('span', 'blog-link', 'Read article <i class="bi bi-arrow-right"></i>'));

            list.appendChild(card);
        });
        requestAnimationFrame(initReveal);
    } catch (err) {
        console.error(err);
        if (empty) {
            empty.textContent = 'Could not load posts right now.';
            empty.hidden = false;
        }
    }
}

/* ---------- Post page ---------- */
function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function showNotFound() {
    $('#postContent')?.setAttribute('hidden', '');
    const nf = $('#postNotFound');
    if (nf) nf.hidden = false;
}

async function renderPost() {
    const slug = getParam('post');
    const contentEl = $('#postContent');

    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
        showNotFound();
        return;
    }

    try {
        const posts = await loadIndex();
        const meta = posts.find(p => p.slug === slug);
        if (!meta) {
            showNotFound();
            return;
        }

        // Header + document metadata
        document.title = `${meta.title} — Pradeep Sharma`;
        const desc = $('meta[name="description"]');
        if (desc && meta.excerpt) desc.setAttribute('content', meta.excerpt);

        setText('#postTag', meta.tag || '');
        if (!meta.tag) $('#postTag')?.setAttribute('hidden', '');
        setText('#postDate', formatDate(meta.date));
        setText('#postReadTime', meta.readTime ? `· ${meta.readTime}` : '');
        setText('#postTitle', meta.title);
        setText('#postAuthor', meta.author || 'Pradeep Sharma');
        $('#postHead').hidden = false;

        // Fetch the Markdown body
        const res = await fetch(`${POSTS_DIR}${slug}.md`);
        if (!res.ok) throw new Error(`Failed to load post: ${res.status}`);
        const markdown = await res.text();

        // Convert + sanitize
        const rawHtml = window.marked ? window.marked.parse(markdown) : markdown;
        const safeHtml = window.DOMPurify
            ? window.DOMPurify.sanitize(rawHtml, { ADD_ATTR: ['target', 'rel'] })
            : rawHtml;

        contentEl.innerHTML = safeHtml;

        // Open external links in a new tab
        $$('#postContent a').forEach(a => {
            const href = a.getAttribute('href') || '';
            if (/^https?:\/\//i.test(href)) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
        });

        $('#postFoot').hidden = false;
    } catch (err) {
        console.error(err);
        showNotFound();
    }
}

/* ---------- Shared UI ---------- */
function initUI() {
    const nav = $('#navbar');
    const navLinks = $('#navLinks');
    const navToggle = $('#navToggle');
    const backToTop = $('#backToTop');
    const progress = $('#scrollProgress');

    function onScroll() {
        const y = window.scrollY;
        if (nav) nav.classList.toggle('scrolled', y > 10);
        if (backToTop) backToTop.classList.toggle('show', y > 500);
        if (progress) {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = docH > 0 ? `${(y / docH) * 100}%` : '0%';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    renderFooterSocial();
    setText('#year', new Date().getFullYear());
}

const SOCIAL = [
    { href: 'mailto:kpradeepsharma@hotmail.com', icon: 'bi-envelope-at', label: 'Email' },
    { href: 'https://www.linkedin.com/in/pradeep-k-sharma/', icon: 'bi-linkedin', label: 'LinkedIn' },
    { href: 'https://github.com/pradeep-k-sharma/', icon: 'bi-github', label: 'GitHub' },
    { href: 'https://techcommunity.microsoft.com/users/pradeepsharma/1742551/', icon: 'bi-microsoft', label: 'MS Tech Community' }
];

function renderFooterSocial() {
    const container = $('#footerSocial');
    if (!container) return;
    container.innerHTML = '';
    SOCIAL.forEach(item => {
        const a = el('a', 'social-icon');
        a.href = item.href;
        a.setAttribute('aria-label', item.label);
        a.setAttribute('title', item.label);
        if (!item.href.startsWith('mailto:')) {
            a.target = '_blank';
            a.rel = 'noopener';
        }
        a.appendChild(el('i', `bi ${item.icon}`));
        container.appendChild(a);
    });
}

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

/* ---------- Bootstrap ---------- */
document.addEventListener('DOMContentLoaded', () => {
    initUI();
    if ($('#blogList')) renderListing();
    if ($('#postArticle')) renderPost();
});
