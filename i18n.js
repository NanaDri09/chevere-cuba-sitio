// =====================
// IDIOMAS (ES / EN / FR)
// Los textos viven en translations.js; el HTML los marca con:
//   data-i18n="clave"              -> reemplaza el contenido del elemento
//   data-i18n-placeholder="clave"  -> reemplaza el placeholder
// =====================
const IDIOMAS = ['es', 'en', 'fr'];
let idiomaActual = 'es';

function tr(clave) {
    return (t[idiomaActual] && t[idiomaActual][clave]) || t.es[clave] || '';
}

function idiomaInicial() {
    try {
        const guardado = localStorage.getItem('idioma');
        if (IDIOMAS.includes(guardado)) return guardado;
    } catch (e) { /* localStorage no disponible */ }
    const delNavegador = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return IDIOMAS.includes(delNavegador) ? delNavegador : 'es';
}

function aplicarIdioma(lang) {
    if (!IDIOMAS.includes(lang)) lang = 'es';
    idiomaActual = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const valor = t[lang][el.dataset.i18n];
        if (valor !== undefined) el.innerHTML = valor;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const valor = t[lang][el.dataset.i18nPlaceholder];
        if (valor !== undefined) el.placeholder = valor;
    });

    // Título y descripción de la página
    const pagina = document.body.dataset.page;
    if (pagina) {
        document.title = tr('title_' + pagina);
        const descripcion = tr('meta_desc_' + pagina);
        document.querySelectorAll('meta[name="description"], meta[property="og:description"]')
            .forEach(m => m.setAttribute('content', descripcion));
        const ogTitulo = document.querySelector('meta[property="og:title"]');
        if (ogTitulo) ogTitulo.setAttribute('content', tr('title_' + pagina));
    }

    // Estado del selector
    document.querySelectorAll('.lang-switch button').forEach(btn => {
        const activo = btn.dataset.lang === lang;
        btn.classList.toggle('active', activo);
        btn.setAttribute('aria-pressed', activo);
    });

    try { localStorage.setItem('idioma', lang); } catch (e) { /* ignorar */ }

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => aplicarIdioma(btn.dataset.lang));
});

// Se aplica al terminar de cargar el resto de scripts (common.js y main.js escuchan 'langchange')
window.addEventListener('DOMContentLoaded', () => aplicarIdioma(idiomaInicial()));
