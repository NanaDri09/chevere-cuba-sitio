// =====================
// NAVBAR: efecto al hacer scroll
// =====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// =====================
// MENÚ MÓVIL (hamburguesa)
// =====================
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.navbar-links');

function setMenu(open) {
    navbar.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', tr(open ? 'menu_cerrar' : 'menu_abrir'));
}

navToggle.addEventListener('click', () => {
    setMenu(!navbar.classList.contains('menu-open'));
});

navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 768) setMenu(false); });

// =====================
// SCROLL SUAVE A SECCIONES (descontando la altura del navbar)
// =====================
function scrollToTarget(target) {
    const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
    window.scrollTo({ top, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            scrollToTarget(target);
        }
    });
});

// Si se llega desde otra página con #seccion en la URL
window.addEventListener('load', () => {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) setTimeout(() => scrollToTarget(target), 100);
    }
});

// Mantener traducido el texto accesible del botón de menú
document.addEventListener('langchange', () => setMenu(navbar.classList.contains('menu-open')));
