// js/inicio.js
// Pestañas del menú semanal de la página de inicio.
// Equivale al useState de MenuSemanaPreview.jsx: guarda qué día está
// activo y vuelve a pintar las 3 comidas de ese día.

const diasPreview = [
  {
    nombre: "Lunes",
    comidas: [
      { momento: "Desayuno", plato: "Tostadas con aguacate", kcal: 380 },
      { momento: "Almuerzo", plato: "Salmón + arroz + espárragos", kcal: 620 },
      { momento: "Cena", plato: "Pasta cremosa con vegetales", kcal: 540 },
    ],
  },
  {
    nombre: "Martes",
    comidas: [
      { momento: "Desayuno", plato: "Yogur + fruta + granola", kcal: 320 },
      { momento: "Almuerzo", plato: "Pollo + puré de batata", kcal: 580 },
      { momento: "Cena", plato: "Tacos frescos", kcal: 490 },
    ],
  },
  {
    nombre: "Miércoles",
    comidas: [
      { momento: "Desayuno", plato: "Huevos + tostadas", kcal: 350 },
      { momento: "Almuerzo", plato: "Bowl mediterráneo", kcal: 560 },
      { momento: "Cena", plato: "Pasta con pollo", kcal: 610 },
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".menu-tab");
  const contenedor = document.querySelector(".menu-comidas");
  if (!tabs.length || !contenedor) return;

  function mostrarDia(indice) {
    // Marca la pestaña activa
    tabs.forEach((tab, i) => tab.setAttribute("aria-selected", i === indice));

    // Pinta las comidas del día elegido
    contenedor.innerHTML = diasPreview[indice].comidas
      .map(
        (c) => `
        <article class="menu-comida">
          <div class="menu-momento">${c.momento}</div>
          <div class="menu-plato">${c.plato}</div>
          <div class="menu-kcal">≈ ${c.kcal} kcal</div>
        </article>`
      )
      .join("");

    // Reinicia la animación de entrada
    contenedor.classList.remove("cambiando");
    void contenedor.offsetWidth; // fuerza al navegador a "olvidar" la animación anterior
    contenedor.classList.add("cambiando");
  }

  tabs.forEach((tab, i) => tab.addEventListener("click", () => mostrarDia(i)));
  mostrarDia(0);
});
