// =====================
// HERO SLIDESHOW
// =====================
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

setInterval(() => goToSlide((currentSlide + 1) % slides.length), 5000);

// =====================
// REVEAL ON SCROLL
// =====================
const revealElements = document.querySelectorAll(
    '.descubre-text, .descubre-imagen, .nosotros-text, .nosotros-imagen, .highlight-card, .galeria-item, .cta-content'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// =====================
// HIGHLIGHT CARDS - DELAY ESCALONADO
// =====================
document.querySelectorAll('.highlight-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
});

document.querySelectorAll('.galeria-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`;
});

// =====================
// GALERÍA - LIGHTBOX SIMPLE
// =====================
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.innerHTML = `
    <div class="lightbox-overlay"></div>
    <div class="lightbox-content">
        <button class="lightbox-close">✕</button>
        <img src="" alt="">
        <p class="lightbox-caption"></p>
    </div>
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');

document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const titulo = item.querySelector('.galeria-overlay span').textContent;
        const texto = item.querySelector('.galeria-overlay p');
        const desc = texto ? `${titulo} · ${texto.textContent}` : titulo;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = desc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

// =====================
// TEXTOS ACCESIBLES SEGÚN IDIOMA
// =====================
document.addEventListener('langchange', () => {
    dots.forEach((dot, i) => dot.setAttribute('aria-label', `${tr('slide_aria')} ${i + 1}`));
    lightbox.querySelector('.lightbox-close').setAttribute('aria-label', tr('lightbox_cerrar'));
});
