/* =========================================================
   ZALAMERO · Lógica de la web
   1. Configuración de Shopify
   2. Datos (pasos, familia, productos): edita aquí los textos
   3. Pintar contenido
   4. Carrito de demostración
   5. Shopify Buy Button (pago real)
   6. Menú móvil, formulario y año
   ========================================================= */
{

/* ---------- 1. CONFIGURACIÓN DE SHOPIFY ----------
   Cuando tengas la tienda:
   - domain: la dirección de tu tienda, p. ej. 'zalamero.myshopify.com'
   - token:  el "Storefront access token" del canal Buy Button / Headless
   - y en cada producto de abajo, su shopifyId (número del producto en Shopify)
   Mientras estén vacíos, la web funciona en modo demostración. */
const SHOPIFY = {
  domain: '',
  token: ''
};

/* ---------- 2. DATOS ---------- */
const PASOS = [
  { cuando: 'Todo el año', titulo: 'El olivar', texto: 'Olivos cuidados a mano, con poda manual y respeto por el ritmo del árbol.' },
  { cuando: 'Octubre', titulo: 'Cosecha temprana', texto: 'Recogemos la aceituna en verde, cuando concentra más aroma y sabor.' },
  { cuando: 'Mismo día', titulo: 'Extracción en frío', texto: 'La aceituna llega al molino en pocas horas y se extrae en frío.' },
  { cuando: 'Bajo pedido', titulo: 'Envasado', texto: 'Reposa en depósitos de acero y se embotella poco a poco.' }
];

/* foto: nombre del archivo dentro de la carpeta img (déjalo vacío si aún no la tienes) */
const FAMILIA = [
  { nombre: 'Nombre y apellido', rol: 'Fundadora', texto: 'Escribe aquí su historia: cómo empezó, qué la une al olivar y qué hace en Zalamero.', foto: 'familia-1.jpg' },
  { nombre: 'Nombre y apellido', rol: 'Campo y molino', texto: 'Escribe aquí su historia y su papel en la cosecha y la elaboración.', foto: 'familia-2.jpg' }
];

/* imagen: archivo en la carpeta img. Si lo dejas vacío, se dibuja una botella. */
const PRODUCTOS = [
  { id: 'temprano-500', shopifyId: '', nombre: 'Zalamero Cosecha Temprana', formato: 'Botella 500 ml', precio: 16.90, texto: 'Verde, intenso y con un final picante. Para tomar en crudo.', imagen: '' },
  { id: 'temprano-250', shopifyId: '', nombre: 'Zalamero Cosecha Temprana', formato: 'Botella 250 ml', precio: 9.90, texto: 'El mismo aceite en formato pequeño, ideal para regalar.', imagen: '' },
  { id: 'estuche', shopifyId: '', nombre: 'Estuche Zalamero', formato: '2 botellas de 500 ml', precio: 36.00, texto: 'Presentado en estuche, listo para regalar.', imagen: '' }
];

/* ---------- Utilidades ---------- */
const $ = selector => document.querySelector(selector);
const euros = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
const limpiar = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const botella = () => `
  <svg viewBox="0 0 120 200" aria-hidden="true">
    <rect x="50" y="6" width="20" height="20" fill="#3f3a16"/>
    <path d="M52 26h16v24c0 10 22 18 22 40v96a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8V90c0-22 22-30 22-40Z" fill="#2c2810"/>
    <rect x="36" y="110" width="48" height="58" fill="#e6e4d8"/>
    <text x="60" y="140" text-anchor="middle" font-family="Italiana, serif" font-size="11" fill="#4a4219">ZALAMERO</text>
    <text x="60" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="5" fill="#4a4219">AOVE PREMIUM</text>
    <rect x="34" y="60" width="5" height="100" fill="#fff" opacity=".15"/>
  </svg>`;

/* ---------- 3. PINTAR CONTENIDO ---------- */
$('#pasos').innerHTML = PASOS.map(p => `
  <li>
    <span class="cuando">${limpiar(p.cuando)}</span>
    <div><h3>${limpiar(p.titulo)}</h3><p>${limpiar(p.texto)}</p></div>
  </li>`).join('');

$('#personas').innerHTML = FAMILIA.map(p => `
  <article class="persona">
    <div class="foto" role="img" aria-label="${limpiar(p.nombre)}"
         style="${p.foto ? `background-image:url('img/${encodeURI(p.foto)}')` : ''}"></div>
    <h3>${limpiar(p.nombre)}</h3>
    <p class="rol">${limpiar(p.rol)}</p>
    <p>${limpiar(p.texto)}</p>
  </article>`).join('');

$('#productos').innerHTML = PRODUCTOS.map(p => `
  <article class="producto">
    <div class="producto-imagen">
      ${p.imagen ? `<img src="img/${encodeURI(p.imagen)}" alt="${limpiar(p.nombre)}">` : botella()}
    </div>
    <div class="producto-cuerpo">
      <h3>${limpiar(p.nombre)}</h3>
      <span class="producto-formato">${limpiar(p.formato)}</span>
      <p>${limpiar(p.texto)}</p>
      <div class="producto-pie">
        <span class="precio">${euros(p.precio)}</span>
        <span id="comprar-${p.id}"><button class="boton" data-anadir="${p.id}">Añadir</button></span>
      </div>
    </div>
  </article>`).join('');

/* ---------- 4. CARRITO DE DEMOSTRACIÓN ---------- */
let carrito = {};
try { carrito = JSON.parse(localStorage.getItem('zalamero-carrito')) || {}; } catch (e) {}
const guardar = () => { try { localStorage.setItem('zalamero-carrito', JSON.stringify(carrito)); } catch (e) {} };

const panel = $('#carrito');
const abrirCarrito = () => { panel.classList.add('abierto'); panel.setAttribute('aria-hidden', 'false'); $('#mensajeCarrito').textContent = ''; panel.querySelector('.carrito-cerrar').focus(); };
const cerrarCarrito = () => { panel.classList.remove('abierto'); panel.setAttribute('aria-hidden', 'true'); $('#abrirCarrito').focus(); };

function pintarCarrito() {
  const ids = Object.keys(carrito).filter(id => carrito[id] > 0 && PRODUCTOS.some(p => p.id === id));
  const unidades = ids.reduce((suma, id) => suma + carrito[id], 0);
  const total = ids.reduce((suma, id) => suma + carrito[id] * PRODUCTOS.find(p => p.id === id).precio, 0);

  $('#contador').textContent = unidades;
  $('#total').textContent = euros(total);
  $('#pagar').disabled = ids.length === 0;
  $('#lineas').innerHTML = ids.length ? ids.map(id => {
    const p = PRODUCTOS.find(x => x.id === id);
    return `
      <div class="linea">
        <div><strong>${limpiar(p.nombre)}</strong><br><small>${limpiar(p.formato)} · ${euros(p.precio)}</small></div>
        <strong>${euros(p.precio * carrito[id])}</strong>
        <div class="cantidad">
          <button data-menos="${id}" aria-label="Quitar uno">−</button>
          <span>${carrito[id]}</span>
          <button data-mas="${id}" aria-label="Añadir uno">+</button>
        </div>
      </div>`;
  }).join('') : '<p class="carrito-vacio">Tu carrito está vacío</p>';
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-anadir],[data-mas],[data-menos],[data-cerrar]');
  if (!b) return;
  if (b.dataset.anadir) { carrito[b.dataset.anadir] = (carrito[b.dataset.anadir] || 0) + 1; guardar(); pintarCarrito(); abrirCarrito(); }
  if (b.dataset.mas) { carrito[b.dataset.mas]++; guardar(); pintarCarrito(); }
  if (b.dataset.menos) { carrito[b.dataset.menos]--; if (carrito[b.dataset.menos] <= 0) delete carrito[b.dataset.menos]; guardar(); pintarCarrito(); }
  if (b.hasAttribute('data-cerrar')) cerrarCarrito();
});
$('#abrirCarrito').addEventListener('click', abrirCarrito);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('abierto')) cerrarCarrito(); });
$('#pagar').addEventListener('click', () => {
  $('#mensajeCarrito').textContent = 'Demostración: aquí se abrirá el pago seguro de Shopify cuando conectes la tienda.';
});
pintarCarrito();

/* ---------- 5. SHOPIFY BUY BUTTON (pago real) ---------- */
if (SHOPIFY.domain && SHOPIFY.token) {
  const sdk = document.createElement('script');
  sdk.src = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
  sdk.onload = () => {
    const cliente = ShopifyBuy.buildClient({ domain: SHOPIFY.domain, storefrontAccessToken: SHOPIFY.token });
    ShopifyBuy.UI.onReady(cliente).then(ui => {
      $('#abrirCarrito').style.display = 'none';          // ahora el carrito es el de Shopify
      $('#avisoTienda').textContent = 'Pago seguro gestionado por Shopify.';
      PRODUCTOS.filter(p => p.shopifyId).forEach(p => {
        const sitio = document.getElementById('comprar-' + p.id);
        sitio.innerHTML = '';
        ui.createComponent('product', {
          id: p.shopifyId,
          node: sitio,
          moneyFormat: '{{amount_with_comma_separator}} €',
          options: {
            product: {
              contents: { img: false, title: false, price: false },
              text: { button: 'Añadir' },
              styles: { button: { 'background-color': '#575021', ':hover': { 'background-color': '#3f3a16' }, 'border-radius': '0', 'font-family': 'IBM Plex Mono, monospace', 'text-transform': 'uppercase', 'letter-spacing': '.14em', 'font-size': '13px' } }
            },
            cart: { text: { title: 'Tu carrito', total: 'Total', button: 'Finalizar compra' },
                    styles: { button: { 'background-color': '#575021', 'border-radius': '0' } } },
            toggle: { styles: { toggle: { 'background-color': '#575021' } } }
          }
        });
      });
    });
  };
  document.body.appendChild(sdk);
}

/* ---------- 6. MENÚ MÓVIL, FORMULARIO Y AÑO ---------- */
$('#menuAbrir').addEventListener('click', () => {
  const abierto = $('#menuEnlaces').classList.toggle('abierto');
  $('#menuAbrir').setAttribute('aria-expanded', abierto);
});
document.querySelectorAll('#menuEnlaces a').forEach(a => a.addEventListener('click', () => $('#menuEnlaces').classList.remove('abierto')));

/* El formulario funciona si publicas la web en Netlify (recibes los mensajes en su panel). */
$('#formulario').addEventListener('submit', e => {
  e.preventDefault();
  const datos = new URLSearchParams(new FormData(e.target)).toString();
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: datos })
    .then(r => { if (!r.ok) throw new Error(); e.target.reset(); $('#estadoFormulario').textContent = 'Gracias, te responderemos pronto.'; })
    .catch(() => { $('#estadoFormulario').textContent = 'No se pudo enviar. Escríbenos a hola@origenzalamero.com.'; });
});

$('#anio').textContent = new Date().getFullYear();
}