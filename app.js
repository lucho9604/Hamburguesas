/* ══════════════════════════════════════════════════════════════
   app.js  –  hHunger Website
   Funciones: navegación, render de burgers, filtros,
              detalle, carrito, toast notifications.
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── 1. DATOS ──────────────────────────────────────────────── */
const burgers = [
  {
    id: 0, name: 'Classic hHunger', emoji: '🍔',
    tag: 'Clásica', tagColor: '#ee0014', badge: '⭐ #1',
    price: '$16.900', shortDesc: 'La original. La inigualable.',
    desc: 'Nuestra hamburguesa fundadora. Carne 100% res de 180g a la parrilla, lechuga fresca, tomate maduro, cebolla caramelizada, pepinillos artesanales y nuestra salsa secreta hH — todo en un brioche tostado.',
    ingredients: ['Carne de res 180g','Lechuga romana','Tomate cherry','Cebolla caramelizada','Pepinillos artesanales','Salsa hH','Brioche tostado','Queso americano'],
    cal:'620 kcal', prot:'38g', carb:'52g', fat:'28g',
    category:'clasica', featured:true
  },
  {
    id: 1, name: 'Double Stack', emoji: '🍔',
    tag: 'Clásica', tagColor: '#ee0014', badge: 'Doble',
    price: '$22.900', shortDesc: 'El doble de todo lo que amas.',
    desc: 'Dos presas de carne de res de 150g, queso cheddar derretido, lechuga iceberg, cebolla crujiente y mayonesa de chipotle en pan brioche artesanal.',
    ingredients: ['2x Carne de res 150g','2x Queso cheddar','Lechuga iceberg','Cebolla crujiente','Mayonesa chipotle','Pepinillos','Kétchup artesanal','Brioche artesanal'],
    cal:'890 kcal', prot:'61g', carb:'56g', fat:'48g',
    category:'clasica', featured:false
  },
  {
    id: 2, name: 'Bacon Inferno', emoji: '🥓',
    tag: 'Especial', tagColor: '#a80010', badge: '🔥 Hot',
    price: '$21.900', shortDesc: 'Crispy bacon + fuego para los valientes.',
    desc: 'Carne de res 180g, tres tiras de bacon ahumado extra-crujiente, queso pepper jack, jalapeños frescos y escabeche, sriracha casera y mayonesa de habanero. Una explosión de picante.',
    ingredients: ['Carne de res 180g','Bacon ahumado x3','Queso pepper jack','Jalapeños frescos','Jalapeños escabeche','Sriracha casera','Mayo habanero','Pan negro brioche'],
    cal:'780 kcal', prot:'45g', carb:'48g', fat:'42g',
    category:'especial', featured:true
  },
  {
    id: 3, name: 'Mushroom Swiss', emoji: '🍄',
    tag: 'Especial', tagColor: '#a80010', badge: 'Chef',
    price: '$20.900', shortDesc: 'Sofisticación en cada bocado.',
    desc: 'Carne de res 180g, champiñones salteados en mantequilla y tomillo, queso suizo fundido, rúcula fresca y salsa demi-glace artesanal en pan de centeno tostado.',
    ingredients: ['Carne de res 180g','Champiñones salteados','Queso suizo','Rúcula fresca','Salsa demi-glace','Cebolla crispy','Mostaza Dijon','Pan de centeno'],
    cal:'650 kcal', prot:'40g', carb:'50g', fat:'30g',
    category:'especial', featured:false
  },
  {
    id: 4, name: 'Green Garden', emoji: '🌱',
    tag: 'Veggie', tagColor: '#2d7a1f', badge: '🌿 Veggie',
    price: '$18.900', shortDesc: 'Plant-based sin sacrificar el sabor.',
    desc: 'Presa plant-based 160g de guisante y remolacha, aguacate, tomate heirloom, microgreens, queso vegano de anacardos y salsa tahini-limón en pan integral artesanal.',
    ingredients: ['Presa plant-based 160g','Aguacate laminado','Tomate heirloom','Microgreens','Queso vegano','Salsa tahini-limón','Cebolla morada','Pan integral'],
    cal:'510 kcal', prot:'24g', carb:'58g', fat:'22g',
    category:'veggie', featured:true
  },
  {
    id: 5, name: 'Crispy Chicken', emoji: '🍗',
    tag: 'Pollo', tagColor: '#8b4500', badge: 'Nuevo',
    price: '$17.900', shortDesc: 'Pollo crujiente en su máxima expresión.',
    desc: 'Pechuga marinada 24h en suero de leche, empanizada en panko japonés. Con coleslaw cremoso, encurtidos de pepino y salsa ranch de hierbas en pan brioche.',
    ingredients: ['Pechuga de pollo 200g','Panko japonés','Coleslaw cremoso','Encurtidos pepino','Salsa ranch hierbas','Lechuga butter','Tomate','Pan brioche sésamo'],
    cal:'590 kcal', prot:'42g', carb:'55g', fat:'24g',
    category:'pollo', featured:false
  },
  {
    id: 6, name: 'BBQ Smokehouse', emoji: '🍖',
    tag: 'Especial', tagColor: '#a80010', badge: 'Favorita',
    price: '$23.900', shortDesc: 'Ahumado lento, sabor eterno.',
    desc: 'Carne de res 200g con humo de nogal, salsa BBQ casera de 6 horas, anillos de cebolla crispy, queso gouda ahumado, bacon canadiense y pepinillos B&B en brioche negro.',
    ingredients: ['Carne de res 200g','Salsa BBQ casera','Queso gouda ahumado','Anillos cebolla crispy','Bacon canadiense','Pepinillos B&B','Lechuga roble','Brioche negro'],
    cal:'840 kcal', prot:'52g', carb:'60g', fat:'44g',
    category:'especial', featured:false
  },
  {
    id: 7, name: 'Spicy Chicken', emoji: '🌶️',
    tag: 'Pollo', tagColor: '#8b4500', badge: '🔥 Picante',
    price: '$18.900', shortDesc: 'Pollo de fuego para los atrevidos.',
    desc: 'Pollo marinado en ají amarillo y especias coreanas, con panko y sriracha. Servido con mayo de kimchi, jalapeños encurtidos y salsa gochujang.',
    ingredients: ['Pechuga pollo 200g','Marinada ají amarillo','Panko + sriracha','Mayonesa kimchi','Jalapeños encurtidos','Salsa gochujang','Lechuga','Pan brioche sésamo negro'],
    cal:'620 kcal', prot:'44g', carb:'54g', fat:'26g',
    category:'pollo', featured:false
  }
];

/* ─── 2. ESTADO ─────────────────────────────────────────────── */
let previousPage = 'home';
let cart = [];
let toastTimer = null;

/* ─── 3. NAVEGACIÓN ─────────────────────────────────────────── */

/**
 * Muestra la página indicada y marca la pestaña activa.
 * @param {string} pageId  ID base (sin '-page')
 */
function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

  const page = document.getElementById(pageId + '-page');
  if (page) page.classList.add('active');

  const tab = document.querySelector(`.nav-tab[data-page="${pageId}"]`);
  if (tab) tab.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Clicks en pestañas de navegación
document.querySelectorAll('.nav-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.dataset.page === 'menu') renderMenuGrid('all');
    goToPage(tab.dataset.page);
  });
});

/* ─── 4. BOTONES HEADER ─────────────────────────────────────── */
document.getElementById('btn-ordenar').addEventListener('click', () => {
  renderMenuGrid('all');
  goToPage('menu');
});

document.getElementById('btn-ubicacion').addEventListener('click', () => {
  goToPage('locations');
});

/* ─── 5. BOTONES HERO ────────────────────────────────────────── */
document.getElementById('btn-ver-menu').addEventListener('click', () => {
  renderMenuGrid('all');
  goToPage('menu');
});

document.getElementById('btn-ver-promos').addEventListener('click', () => {
  goToPage('promos');
});

/* ─── 6. RENDER DE TARJETAS ─────────────────────────────────── */

/**
 * Crea el HTML de una tarjeta de hamburguesa.
 * @param {Object} b  Objeto burger
 * @returns {string}
 */
function createBurgerCard(b) {
  return `
    <div class="burger-card" data-id="${b.id}" role="button" tabindex="0"
         aria-label="Ver detalle de ${b.name}">
      <div class="burger-img"
           style="background:linear-gradient(135deg,${b.tagColor}44 0%,${b.tagColor}cc 100%)">
        <span>${b.emoji}</span>
        <span class="tag">${b.badge}</span>
      </div>
      <div class="burger-info">
        <h3>${b.name}</h3>
        <p>${b.shortDesc}</p>
        <div class="burger-footer">
          <span class="burger-price">${b.price}</span>
          <button class="add-btn" data-id="${b.id}"
                  aria-label="Añadir ${b.name} al pedido">+ Añadir</button>
        </div>
      </div>
    </div>`;
}

/**
 * Adjunta eventos de click a tarjetas y botones dentro de un contenedor.
 * @param {HTMLElement} container
 */
function attachCardEvents(container) {
  container.querySelectorAll('.burger-card').forEach(card => {
    card.addEventListener('click', () => openDetail(Number(card.dataset.id)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openDetail(Number(card.dataset.id));
    });
  });

  container.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id));
    });
  });
}

/**
 * Renderiza el grid del menú filtrando por categoría.
 * @param {string} category  'all' o nombre de categoría
 */
function renderMenuGrid(category) {
  const grid = document.getElementById('menu-grid');
  const list = category === 'all' ? burgers : burgers.filter(b => b.category === category);
  grid.innerHTML = list.map(createBurgerCard).join('');
  attachCardEvents(grid);
}

/**
 * Renderiza las burgers destacadas en el inicio.
 */
function renderFeaturedGrid() {
  const grid = document.getElementById('home-featured-grid');
  grid.innerHTML = burgers.filter(b => b.featured).map(createBurgerCard).join('');
  attachCardEvents(grid);
}

/* ─── 7. FILTROS DE CATEGORÍA ───────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenuGrid(btn.dataset.cat);
  });
});

/* ─── 8. PÁGINA DE DETALLE ───────────────────────────────────── */

/**
 * Abre la página de detalle para una burger.
 * @param {number} id
 */
function openDetail(id) {
  const b = burgers.find(x => x.id === id);
  if (!b) return;

  const activeTab = document.querySelector('.nav-tab.active');
  previousPage = activeTab ? activeTab.dataset.page : 'menu';

  document.getElementById('detail-content').innerHTML = `
    <div class="detail-img"
         style="background:linear-gradient(135deg,${b.tagColor}33 0%,${b.tagColor}99 100%)">
      ${b.emoji}
    </div>
    <div class="detail-info">
      <h2>${b.name}</h2>
      <span class="detail-tag">${b.tag}</span>
      <p class="desc">${b.desc}</p>

      <p class="ingredients-title">Ingredientes</p>
      <div class="ingredients-list">
        ${b.ingredients.map(i => `<span class="ingredient-chip">${i}</span>`).join('')}
      </div>

      <div class="detail-price-row">
        <span class="detail-price">${b.price}</span>
        <button class="order-btn" data-id="${b.id}">🛒 Añadir al pedido</button>
      </div>

      <div class="nutrition-box">
        <h4>Información Nutricional (aprox.)</h4>
        <div class="nutrition-grid">
          <div class="nutrition-item"><span>${b.cal}</span><span>Calorías</span></div>
          <div class="nutrition-item"><span>${b.prot}</span><span>Proteína</span></div>
          <div class="nutrition-item"><span>${b.carb}</span><span>Carbohidratos</span></div>
          <div class="nutrition-item"><span>${b.fat}</span><span>Grasa</span></div>
        </div>
      </div>
    </div>`;

  // Botón "Añadir al pedido" en el detalle
  document.querySelector('.order-btn').addEventListener('click', function () {
    addToCart(Number(this.dataset.id));
  });

  goToPage('detail');
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
}

// Botón volver
document.getElementById('btn-back').addEventListener('click', () => {
  renderMenuGrid('all');
  goToPage(previousPage);
});

/* ─── 9. CARRITO ─────────────────────────────────────────────── */

/**
 * Añade una burger al carrito y muestra toast.
 * @param {number} id
 */
function addToCart(id) {
  const b = burgers.find(x => x.id === id);
  if (!b) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: b.id, name: b.name, price: b.price, qty: 1 });
  }

  showToast(`✅ ${b.name} añadida al pedido`);
}

/* ─── 10. TOAST ──────────────────────────────────────────────── */

/**
 * Muestra un mensaje toast durante 2.5 segundos.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  if (toastTimer) clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ─── 11. BOTONES DE PROMOCIONES ─────────────────────────────── */
document.querySelectorAll('.promo-order-btn').forEach(btn => {
  btn.addEventListener('click', () => showToast('🔥 ¡Promoción añadida al pedido!'));
});

/* ─── 12. INIT ───────────────────────────────────────────────── */
(function init() {
  renderFeaturedGrid();
  renderMenuGrid('all');
})();
