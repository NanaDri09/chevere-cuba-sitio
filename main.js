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
const revealSelectors = [
    '.descubre-text', '.descubre-imagen',
    '.nosotros-text', '.nosotros-imagen',
    '.highlight-card', '.galeria-item',
    '.paquete-card', '.paso', '.guia-card', '.faq-item',
    '.contacto-info', '.contacto-form'
];

const revealElements = document.querySelectorAll(revealSelectors.join(', '));
revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// Delays escalonados
[
    ['.highlight-card', 0.1],
    ['.galeria-item',   0.08],
    ['.paquete-card',   0.08],
    ['.paso',           0.12],
    ['.guia-card',      0.1],
    ['.faq-item',       0.07],
].forEach(([sel, step]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
        el.style.transitionDelay = `${i * step}s`;
    });
});

// =====================
// GALERÍA - LIGHTBOX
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

const lightboxImg     = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');

document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', () => {
        const img    = item.querySelector('img');
        const titulo = item.querySelector('.galeria-overlay span').textContent;
        const texto  = item.querySelector('.galeria-overlay p');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = texto ? `${titulo} · ${texto.textContent}` : titulo;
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
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// =====================
// FILTROS DE RUTAS
// =====================
const filtros  = document.querySelectorAll('.filtro-btn');
const tarjetas = document.querySelectorAll('.paquete-card');

filtros.forEach(btn => {
    btn.addEventListener('click', () => {
        filtros.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filtro = btn.dataset.filtro;
        tarjetas.forEach(card => {
            const mostrar = filtro === 'todos' || card.dataset.categoria === filtro;
            card.classList.toggle('oculto', !mostrar);
            if (mostrar) {
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = 'fadeInUp 0.4s ease forwards';
            }
        });
    });
});

// =====================
// FORMULARIO - GMAIL
// =====================
const form = document.getElementById('contactoForm');
if (form) {
    const formExito = document.createElement('div');
    formExito.className = 'form-exito';
    form.appendChild(formExito);

    form.addEventListener('submit', e => {
        e.preventDefault();

        const nombre  = document.getElementById('nombre').value.trim();
        const email   = document.getElementById('email').value.trim();
        const paquete = document.getElementById('paquete');
        const claveRuta = paquete.value ? paquete.options[paquete.selectedIndex].dataset.i18n : null;
        const paqueteTexto = claveRuta ? t.es[claveRuta] : 'No especificado';
        const mensaje = document.getElementById('mensaje').value.trim();

        const asunto = `Consulta de ruta - ${nombre}`;
        const cuerpo = `Hola, mi nombre es ${nombre}.\n\nEstoy interesado/a en la ruta: ${paqueteTexto}\n\nMensaje:\n${mensaje}\n\nPueden contactarme en: ${email}`;

        window.open(
            `https://mail.google.com/mail/?view=cm&to=adrianaporrata04@icloud.com&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`,
            '_blank', 'noopener,noreferrer'
        );

        formExito.textContent = tr('form_exito');
        formExito.style.display = 'block';
        form.reset();
        setTimeout(() => { formExito.style.display = 'none'; }, 5000);
    });
}
