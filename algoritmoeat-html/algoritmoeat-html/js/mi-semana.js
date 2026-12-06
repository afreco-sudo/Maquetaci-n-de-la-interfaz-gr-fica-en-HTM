// js/mi-semana.js
// Panel "Mi semana":
// 1. Pestañas de los 7 días: pinta las 3 comidas del día elegido.
// 2. Lista de compras: suma los ingredientes de toda la semana,
//    los agrupa por categoría y multiplica por el número de personas.
// 3. Marca de ingredientes comprados con barra de progreso (se guarda).
// 4. Muestra las restricciones guardadas en el perfil.
// Necesita js/datos.js cargado antes.

// La semana arranca el lunes 7 de diciembre (fecha de ejemplo)
const FECHA_INICIO = new Date(2026, 11, 7);

document.addEventListener("DOMContentLoaded", () => {
  const contDias = document.querySelector(".dias");
  const contComidas = document.querySelector(".comidas");
  const tituloDia = document.querySelector(".dia-titulo h2");
  const kcalDia = document.querySelector(".dia-titulo span");

  const cambios = leerGuardado("ae-sustituciones", {});

  // ---------- 1. Pestañas de días ----------
  contDias.innerHTML = SEMANA.map((d, i) => {
    const fecha = new Date(FECHA_INICIO);
    fecha.setDate(FECHA_INICIO.getDate() + i);
    return `
      <button class="dia-tab" role="tab" aria-selected="false" data-dia="${i}" aria-label="${d.dia} ${fecha.getDate()}">
        <small>${d.corto}</small><strong>${fecha.getDate()}</strong>
      </button>`;
  }).join("");

  function fotoPlato(plato) {
    if (!plato.img) return `<span aria-hidden="true">${plato.emoji}</span>`;
    const transparente = plato.img.endsWith(".webp") ? "transparente" : "";
    return `<img src="${plato.img}" alt="" class="${transparente}" loading="lazy">`;
  }

  function mostrarDia(i) {
    contDias.querySelectorAll(".dia-tab").forEach((t, j) => t.setAttribute("aria-selected", i === j));

    let total = 0;
    contComidas.innerHTML = MOMENTOS.map((momento, m) => {
      const id = platoDe(i, m);
      const plato = PLATOS[id];
      total += plato.kcal;
      const fueCambiado = cambios[`${i}-${m}`] ? `<span class="cambiado">Cambiado por ti</span>` : "";
      return `
        <a class="comida" href="plato.html?id=${id}&dia=${i}&m=${m}">
          <div class="comida-foto">${fotoPlato(plato)}</div>
          <div>
            <div class="comida-momento">${momento} ${fueCambiado}</div>
            <h3>${plato.nombre}</h3>
            <div class="comida-meta">
              <span>🔥 ${plato.kcal} kcal</span>
              <span>⏱ ${plato.tiempo} min</span>
              <span>${plato.etiquetas[0]}</span>
            </div>
          </div>
          <span class="comida-ir" aria-hidden="true">→</span>
        </a>`;
    }).join("");

    tituloDia.textContent = SEMANA[i].dia;
    kcalDia.textContent = `≈ ${total.toLocaleString("es-CO")} kcal en el día`;
    guardar("ae-dia", i);
  }

  contDias.addEventListener("click", (e) => {
    const tab = e.target.closest(".dia-tab");
    if (tab) mostrarDia(Number(tab.dataset.dia));
  });

  mostrarDia(leerGuardado("ae-dia", 0));

  // Promedio de calorías de la semana para el resumen
  let kcalSemana = 0;
  SEMANA.forEach((_, i) => MOMENTOS.forEach((_, m) => (kcalSemana += PLATOS[platoDe(i, m)].kcal)));
  document.querySelector("[data-kcal-promedio]").textContent =
    Math.round(kcalSemana / 7).toLocaleString("es-CO");

  // ---------- 2 y 3. Lista de compras ----------
  const contLista = document.querySelector(".compras-lista");
  const salidaPersonas = document.querySelector(".personas output");
  const barra = document.querySelector(".barra div");
  const barraTexto = document.querySelector(".barra-texto");

  let personas = leerGuardado("ae-personas", 1);
  let comprados = leerGuardado("ae-comprados", []);

  function armarLista() {
    // Suma por nombre + unidad
    const suma = {};
    SEMANA.forEach((_, i) => {
      MOMENTOS.forEach((_, m) => {
        PLATOS[platoDe(i, m)].ingredientes.forEach((ing) => {
          const clave = ing.nombre + "|" + ing.unidad;
          if (!suma[clave]) suma[clave] = { ...ing, cantidad: 0 };
          suma[clave].cantidad += ing.cantidad;
        });
      });
    });

    // Agrupa por categoría
    const orden = ["Proteínas", "Frutas y verduras", "Granos y panes", "Lácteos y huevos", "Despensa"];
    const grupos = {};
    Object.values(suma).forEach((ing) => {
      (grupos[ing.categoria] = grupos[ing.categoria] || []).push(ing);
    });

    contLista.innerHTML = orden
      .filter((cat) => grupos[cat])
      .map((cat) => `
        <div class="compras-cat">${cat}</div>
        ${grupos[cat]
          .sort((a, b) => a.nombre.localeCompare(b.nombre))
          .map((ing) => {
            const clave = ing.nombre + "|" + ing.unidad;
            const marcado = comprados.includes(clave) ? "checked" : "";
            return `
              <label class="item">
                <input type="checkbox" value="${clave}" ${marcado}>
                <span class="item-nombre">${ing.nombre}</span>
                <span class="item-cantidad">${formatearCantidad(ing.cantidad * personas, ing.unidad)}</span>
              </label>`;
          })
          .join("")}`)
      .join("");

    actualizarProgreso();
  }

  // 1500 g -> "1,5 kg"; 2.5 und -> "3 und" (se redondea hacia arriba lo que se compra por unidad)
  function formatearCantidad(cantidad, unidad) {
    if (unidad === "g" && cantidad >= 1000) return (cantidad / 1000).toLocaleString("es-CO", { maximumFractionDigits: 1 }) + " kg";
    if (unidad === "ml" && cantidad >= 1000) return (cantidad / 1000).toLocaleString("es-CO", { maximumFractionDigits: 1 }) + " L";
    if (unidad === "und" || unidad === "tajadas") return Math.ceil(cantidad) + " " + unidad;
    return Math.round(cantidad) + " " + unidad;
  }

  function actualizarProgreso() {
    const total = contLista.querySelectorAll("input").length;
    const hechos = contLista.querySelectorAll("input:checked").length;
    barra.style.width = total ? (hechos / total) * 100 + "%" : "0";
    barraTexto.textContent = `${hechos} de ${total} ingredientes comprados`;
    return total > 0 && hechos === total;
  }

  contLista.addEventListener("change", (e) => {
    if (e.target.type !== "checkbox") return;
    const clave = e.target.value;
    comprados = e.target.checked ? [...comprados, clave] : comprados.filter((c) => c !== clave);
    guardar("ae-comprados", comprados);
    const completa = actualizarProgreso();
    if (completa) mostrarToast("¡Lista completa! Ya tienes todo para tu semana 🎉");
  });

  document.querySelectorAll(".personas button").forEach((boton) => {
    boton.addEventListener("click", () => {
      personas = Math.min(6, Math.max(1, personas + Number(boton.dataset.cambio)));
      salidaPersonas.textContent = personas;
      guardar("ae-personas", personas);
      armarLista();
    });
  });

  document.querySelector("[data-reiniciar]").addEventListener("click", () => {
    comprados = [];
    guardar("ae-comprados", comprados);
    armarLista();
    mostrarToast("Lista reiniciada");
  });

  document.querySelector("[data-imprimir]").addEventListener("click", () => window.print());

  salidaPersonas.textContent = personas;
  armarLista();

  // ---------- 4. Restricciones del perfil ----------
  const perfil = leerGuardado("ae-perfil", null);
  const contRestr = document.querySelector(".restricciones");
  const alergias = perfil && perfil.alergias && perfil.alergias.length ? perfil.alergias : ["Maní", "Mariscos"];
  contRestr.innerHTML =
    alergias.map((a) => `<span class="restriccion">🚫 Sin ${a.toLowerCase()}</span>`).join("") +
    `<a href="perfil.html">Editar perfil</a>`;

  if (perfil && perfil.plan && PLANES[perfil.plan]) {
    document.querySelector("[data-plan]").textContent = PLANES[perfil.plan].nombre;
  }
});
