// js/main.js
// Comportamiento compartido por TODAS las páginas:
// 1. Abrir / cerrar el menú hamburguesa en celular y tablet.
// 2. Sombra en la barra de navegación al bajar en la página.
// 3. Animación de aparición de los elementos con clase "reveal" al hacer scroll.
// 4. Año actual en el pie de página.

document.addEventListener("DOMContentLoaded", () => {
  // ---------- 1. Menú hamburguesa ----------
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");

  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto);
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    // Cierra el menú al tocar un enlace o al presionar Escape
    nav.querySelectorAll(".nav-menu a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("abierto"));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        nav.classList.remove("abierto");
        toggle.setAttribute("aria-expanded", false);
      }
    });
  }

  // ---------- 2. Sombra al hacer scroll ----------
  if (nav) {
    const actualizarSombra = () => nav.classList.toggle("con-sombra", window.scrollY > 10);
    actualizarSombra();
    window.addEventListener("scroll", actualizarSombra, { passive: true });
  }

  // ---------- 3. Aparición al hacer scroll ----------
  const elementos = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target); // solo se anima una vez
          }
        });
      },
      { threshold: 0.15 }
    );
    elementos.forEach((el) => observador.observe(el));
  } else {
    // Navegadores muy viejos: se muestran sin animación
    elementos.forEach((el) => el.classList.add("visible"));
  }

  // ---------- 4. Año del pie de página ----------
  document.querySelectorAll("[data-anio]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});

// Formatea un número como pesos colombianos: 175000 -> "$175.000"
// Se usa en planes, pago y en la lista de compras.
function formatoCOP(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}
