/* =========================================================
   JAVASCRIPT DE BONS
   Tres efectos suaves. Cada bloque es independiente:
   si alguno no te gusta, borrá solo ese bloque.
   ========================================================= */

/* Si la persona tiene activado "reducir movimiento", no animamos */
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ===== 1. MENÚ FIJO: toma un fondo suave cuando bajás ===== */
const menu = document.querySelector('.menu');

function revisarScroll() {
  // Si bajaste más de 20px, le agregamos la clase "con-fondo" (se define en el CSS)
  menu.classList.toggle('con-fondo', window.scrollY > 20);
}

window.addEventListener('scroll', revisarScroll, { passive: true });
revisarScroll();


/* ===== 2. LOS ELEMENTOS APARECEN SUAVEMENTE AL BAJAR ===== */
// Esta clase le avisa al CSS que JavaScript está funcionando
document.documentElement.classList.add('js');

const elementos = document.querySelectorAll('.hero-texto > *:not(.escribir), .hero-imagen, .sobre-texto > *, .sobre-foto, .grilla-proyectos');

elementos.forEach(function (el, i) {
  el.classList.add('aparece');
  el.style.transitionDelay = (i % 4) * 120 + 'ms';   // aparecen uno después del otro
});

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);          // una sola vez
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach(function (el) { observador.observe(el); });
} else {
  // Navegadores muy viejos: se muestran todos directamente
  elementos.forEach(function (el) { el.classList.add('visible'); });
}


/* ===== 3. LOGO =====
   Que se escriba cada 3 segundos lo hace el CSS.
   Acá solo hacemos que, al hacer clic en el inicio, subas suavemente. */
const logo = document.querySelector('.logo');

logo.addEventListener('click', function (evento) {
  // Solo en la página de inicio (href="#"); en las otras, el logo te lleva al inicio
  if (logo.getAttribute('href') !== '#') return;
  evento.preventDefault();
  window.scrollTo({ top: 0, behavior: sinMovimiento ? 'auto' : 'smooth' });
});


/* ===== 4. LA FRASE DEL INICIO SE ESCRIBE LETRA POR LETRA =====
   Solo en la página principal (el título con la clase "escribir").
   Cada letra se envuelve en un <span>; el CSS las va mostrando de a una. */
const titulo = document.querySelector('.escribir');

if (titulo) {
  if (!sinMovimiento) {
    titulo.setAttribute('aria-label', titulo.textContent);   // para lectores de pantalla

    const contador = { n: 0 };
    function dividirEnLetras(nodo) {
      Array.from(nodo.childNodes).forEach(function (hijo) {
        if (hijo.nodeType === 3) {                          // es texto
          const trozo = document.createDocumentFragment();
          Array.from(hijo.textContent).forEach(function (letra) {
            if (letra.trim() === '') {                      // los espacios quedan como están
              trozo.appendChild(document.createTextNode(letra));
              return;
            }
            const span = document.createElement('span');
            span.className = 'letra';
            span.textContent = letra;
            span.setAttribute('aria-hidden', 'true');
            span.style.setProperty('--i', contador.n++);
            trozo.appendChild(span);
          });
          hijo.replaceWith(trozo);
        } else if (hijo.nodeType === 1) {                   // es una etiqueta (como <em>)
          dividirEnLetras(hijo);
        }
      });
    }
    dividirEnLetras(titulo);
  }
  titulo.classList.add('listo');                            // ahora sí se muestra
}