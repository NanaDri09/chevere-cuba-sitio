// =====================
// FILTROS DE PAQUETES
// =====================
const filtros = document.querySelectorAll('.filtro-btn');
const tarjetas = document.querySelectorAll('.paquete-card');

filtros.forEach(btn => {
    btn.addEventListener('click', () => {
        filtros.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filtro = btn.dataset.filtro;

        tarjetas.forEach(card => {
            const categoria = card.dataset.categoria;
            const mostrar = filtro === 'todos' || categoria === filtro;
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
// REVEAL ON SCROLL
// =====================
const revealElements = document.querySelectorAll(
    '.paquete-card, .paso, .guia-card, .faq-item, .contacto-info, .contacto-form'
);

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

document.querySelectorAll('.paquete-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
});

document.querySelectorAll('.paso').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
});

document.querySelectorAll('.guia-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
});

document.querySelectorAll('.faq-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.07}s`;
});

// =====================
// FORMULARIO - MAILTO
// =====================
const form = document.getElementById('contactoForm');
const formExito = document.createElement('div');
formExito.className = 'form-exito';
form.appendChild(formExito);

form.addEventListener('submit', e => {
    e.preventDefault();

    const nombre  = document.getElementById('nombre').value.trim();
    const email   = document.getElementById('email').value.trim();
    const paquete = document.getElementById('paquete');
    // El correo llega al equipo, así que el nombre de la ruta va siempre en español
    const claveRuta = paquete.value ? paquete.options[paquete.selectedIndex].dataset.i18n : null;
    const paqueteTexto = claveRuta ? t.es[claveRuta] : 'No especificado';
    const mensaje = document.getElementById('mensaje').value.trim();

    const asunto = `Consulta de ruta - ${nombre}`;
    const cuerpo = `Hola, mi nombre es ${nombre}.\n\nEstoy interesado/a en la ruta: ${paqueteTexto}\n\nMensaje:\n${mensaje}\n\nPueden contactarme en: ${email}`;

    window.open(`https://mail.google.com/mail/?view=cm&to=adrianaporrata04@icloud.com&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`, '_blank', 'noopener,noreferrer');

    formExito.textContent = tr('form_exito');
    formExito.style.display = 'block';
    form.reset();
    setTimeout(() => { formExito.style.display = 'none'; }, 5000);
});
