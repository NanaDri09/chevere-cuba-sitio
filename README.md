# Chévere Cuba · Caminos con alma

Sitio web informativo para **Chévere Cuba**, una cooperativa de cinco guías cubanos que ofrece tours a pie, excursiones de un día y circuitos de varios días por Cuba.

---

## Estructura del proyecto

```
chevere-cuba/
├── index.html          # Landing page principal
├── paquetes.html       # Página de rutas y tours
├── styles.css          # Estilos globales (paleta, navbar, hero, galería...)
├── paquetes.css        # Estilos específicos de paquetes.html
├── main.js             # JS de index.html (slideshow, lightbox, scroll)
├── paquetes.js         # JS de paquetes.html (filtros, formulario, scroll)
├── translations.js     # Textos en ES, EN y FR
├── i18n.js             # Lógica del selector de idioma
├── common.js           # Funciones compartidas entre páginas
├── imagenes/           # Todas las fotos del sitio
└── info/               # Archivo fuente con la información del negocio
```

---

## Tecnologías

- HTML5, CSS3, JavaScript vanilla
- Sin frameworks ni dependencias externas
- Fuentes: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) + [Lato](https://fonts.google.com/specimen/Lato) vía Google Fonts

---

## Paleta de colores

| Color       | Hex       | Uso                        |
|-------------|-----------|----------------------------|
| Azul        | `#002A8F` | Principal, navbar, títulos |
| Rojo        | `#CF142B` | Acento, badges, precios    |
| Blanco      | `#FFFFFF` | Fondos, texto sobre oscuro |
| Dorado      | `#f0c040` | Subtítulos hero, detalles  |
| Crema       | `#f9f5f0` | Fondos de sección alternos |

---

## Páginas

### `index.html` — Landing page
- Navbar fijo con links internos
- Hero slideshow automático (5 slides, 5 s)
- Sección "Descubre Cuba"
- Highlights (4 cards)
- Quiénes somos con estadísticas
- Galería con lightbox (clic para ampliar, descripción al hover)
- CTA hacia `paquetes.html`
- Footer

### `paquetes.html` — Rutas y tours
- Hero estático
- Filtros por categoría: Todos / La Habana / Excursiones / Circuitos
- 10 tarjetas de rutas con precio en euros
- Cómo reservar (4 pasos numerados)
- Sección del equipo (5 guías)
- Preguntas frecuentes (acordeón nativo)
- Formulario de contacto → abre Gmail con mensaje pre-rellenado
- Footer

---

## Idiomas

El sitio soporta **español, inglés y francés**. El selector está en el navbar. La preferencia se guarda en `localStorage`.

- `translations.js` — objeto con todas las claves en los 3 idiomas
- `i18n.js` — lógica de cambio: lee `data-i18n` en el DOM y sustituye textos

---

## Rutas disponibles

| Categoría    | Ruta                            | Precio desde |
|--------------|---------------------------------|--------------|
| La Habana    | Habana Vieja a pie              | 22 €         |
| La Habana    | La Habana de punta a punta      | 45 €         |
| La Habana    | Arte y barrio                   | 32 €         |
| La Habana    | Habana sabrosa                  | 32 €         |
| Excursión    | Valle de Viñales                | 60 €         |
| Excursión    | Trinidad colonial               | 38 €         |
| Excursión    | Cienfuegos, la perla del sur    | 38 €         |
| Circuito     | Circuito Occidente (2 días)     | 85 € / día   |
| Circuito     | Circuito Centro (4-5 días)      | 85 € / día   |
| Circuito     | La gran ruta (7+ días)          | 85 € / día   |

Precios en euros por persona. Grupo pequeño o privado de 2 personas.

---

## Contacto del negocio

| Canal     | Dato                          |
|-----------|-------------------------------|
| WhatsApp  | +53 5136 5016                 |
| Email     | adrianaporrata04@icloud.com   |
| Instagram | @cheverecuba                  |
| Facebook  | /cheverecuba                  |
| TikTok    | @cheverecuba                  |

> El email no se muestra en pantalla. El formulario abre Gmail con el mensaje pre-rellenado.

---

## Imágenes

Todas las fotos están en `/imagenes/`. Las imágenes usadas en la galería tienen descripciones en los 3 idiomas definidas en `translations.js`.

---

## Pendiente

- [ ] Confirmar ciudades de cada guía (Ayerim, Mileidys, Geisa, Fulano, Mengano)
- [ ] Confirmar URLs reales de redes sociales
- [ ] Completar implementación del selector de idioma (`i18n.js`)
- [ ] Añadir fotos de perfil de los guías
