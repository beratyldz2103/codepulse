/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');
const overlay = document.getElementById('overlay');

hamburger.addEventListener('click', () => { mobileMenu.classList.add('active'); overlay.classList.add('active'); });
closeMenuBtn.addEventListener('click', closeMobileMenu);
overlay.addEventListener('click', closeMobileMenu);
function closeMobileMenu() { mobileMenu.classList.remove('active'); overlay.classList.remove('active'); }

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current);
        }, 16);
    });
}

/* ===== SKILL BARS ===== */
function animateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.dataset.width;
        bar.style.width = width + '%';
    });
}

/* ===== SCROLL REVEAL ===== */
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, observerOptions);

function initScrollReveal() {
    document.querySelectorAll('.service-card, .project-card, .skill-card, .ai-feature, .ig-type, .slogan-card, .contact-card, .timeline-content, .code-window, .ig-card, .about-text, .about-visual').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

/* ===== HERO COUNTER ===== */
let counterStarted = false;
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting && !counterStarted) {
            counterStarted = true;
            animateCounters();
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

/* ===== SKILL BAR OBSERVER ===== */
let skillsStarted = false;
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting && !skillsStarted) {
            skillsStarted = true;
            animateSkillBars();
        }
    });
}, { threshold: 0.3 });

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) skillsObserver.observe(skillsGrid);

/* ===== BACK TO TOP ===== */
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => { btt.classList.toggle('visible', window.scrollY > 500); });
btt.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ===== FORM ===== */
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.innerHTML = '<i class="fas fa-check"></i> Gönderildi!';
        btn.style.background = '#10b981';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-paper-plane"></i> Gönder';
            btn.style.background = '';
            form.reset();
        }, 3000);
    });
}

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            link.style.color = scrollY >= top && scrollY < top + height ? 'var(--primary)' : '';
        }
    });
});

/* ===== TYPING EFFECT ===== */
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

/* ===== INIT ===== */
initScrollReveal();
