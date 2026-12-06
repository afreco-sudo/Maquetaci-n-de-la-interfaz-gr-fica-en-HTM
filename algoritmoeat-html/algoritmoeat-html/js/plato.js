// js/plato.js
// Detalle de un plato. Lee de la URL qué plato mostrar:
//   plato.html?id=p1&dia=0&m=1
//   id  = código del plato (ver js/datos.js)
//   dia = índice del día (0 = lunes)   -> opcional
//   m   = 0 desayuno, 1 almuerzo, 2 cena -> opcional
// Si viene dia y m, se puede sustituir el plato en "Mi semana".
// Necesita js/datos.js cargado antes.

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = PLATOS[params.get("id")] ? params.get("id") : "p1";
  const plato = PLATOS[id];
  const dia = params.has("dia") ? Number(params.get("dia")) : null;
  const momento = params.has("m") ? Number(params.get("m")) : null;
  const tieneContexto = dia !== null && momento !== null && SEMANA[dia];

  // ---------- Información principal ----------
  document.title = `${plato.nombre} | AlgoritmoEat`;
  document.querySelector("[data-momento]").textContent = tieneContexto
    ? `${MOMENTOS[momento]} · ${SEMANA[dia].dia}`
    : plato.momento;
  document.querySelector("h1").textContent = plato.nombre;
  document.querySelector(".plato-desc").textContent = plato.descripcion;
  document.querySelector("[data-miga-plato]").textContent = plato.nombre;
  if (tieneContexto) document.querySelector("[data-miga-dia]").textContent = SEMANA[dia].dia;

  const foto = document.querySelector(".plato-foto");
  foto.insertAdjacentHTML(
    "afterbegin",
    plato.img
      ? `<img src="${plato.img}" alt="${plato.nombre}" class="${plato.img.endsWith(".webp") ? "transparente" : ""}">`
      : `<span role="img" aria-label="${plato.nombre}">${plato.emoji}</span>`
  );
  document.querySelector(".plato-insignias").innerHTML =
    `<span>🔥 ${plato.kcal} kcal</span><span>⏱ ${plato.tiempo} min</span>`;

  document.querySelector(".plato-etiquetas").innerHTML = plato.etiquetas
    .map((e) => `<span class="chip">${e}</span>`)
    .join("");

  // Alergias del perfil (o valores de ejemplo)
  const perfil = leerGuardado("ae-perfil", null);
  const alergias = perfil && perfil.alergias && perfil.alergias.length ? perfil.alergias : ["Maní", "Mariscos"];
  document.querySelector("[data-alergias]").textContent = alergias.map((a) => a.toLowerCase()).join(", ");

  // ---------- Favorito ----------
  const favoritos = leerGuardado("ae-favoritos", []);
  const botonFav = document.querySelector(".favorito");
  const pintarFav = () => {
    const es = favoritos.includes(id);
    botonFav.setAttribute("aria-pressed", es);
    botonFav.querySelector(".corazon").textContent = es ? "♥" : "♡";
    botonFav.querySelector(".favorito-texto").textContent = es ? "En favoritos" : "Guardar";
  };
  botonFav.addEventListener("click", () => {
    const i = favoritos.indexOf(id);
    if (i >= 0) favoritos.splice(i, 1);
    else favoritos.push(id);
    guardar("ae-favoritos", favoritos);
    pintarFav();
    mostrarToast(i >= 0 ? "Quitado de favoritos" : "Guardado en favoritos ♥");
  });
  pintarFav();

  // ---------- Calificación ----------
  const calificaciones = leerGuardado("ae-calificaciones", {});
  const estrellas = document.querySelectorAll(".estrella");
  const textoEstrellas = document.querySelector(".estrellas-texto");
  const frases = ["Sin calificar", "No me gustó", "Regular", "Bien", "Muy rico", "¡Me encantó!"];

  function pintarEstrellas(valor) {
    estrellas.forEach((e, i) => {
      e.classList.toggle("activa", i < valor);
      e.setAttribute("aria-pressed", i < valor);
    });
    textoEstrellas.textContent = frases[valor];
  }

  estrellas.forEach((estrella, i) => {
    estrella.addEventListener("mouseenter", () => pintarEstrellas(i + 1));
    estrella.addEventListener("mouseleave", () => pintarEstrellas(calificaciones[id] || 0));
    estrella.addEventListener("click", () => {
      calificaciones[id] = i + 1;
      guardar("ae-calificaciones", calificaciones);
      pintarEstrellas(i + 1);
      mostrarToast("¡Gracias! Usaremos tu calificación para tu próxima semana.");
    });
  });
  pintarEstrellas(calificaciones[id] || 0);

  // ---------- Ingredientes con porciones ----------
  const listaIng = document.querySelector(".ingredientes");
  const salidaPorciones = document.querySelector(".porciones output");
  let porciones = 1;

  function cantidadTexto(valor, unidad) {
    if (unidad === "und" || unidad === "tajadas") {
      const redondeado = Math.round(valor * 2) / 2; // de a media unidad
      return `${redondeado.toLocaleString("es-CO")} ${unidad}`;
    }
    return `${Math.round(valor)} ${unidad}`;
  }

  function pintarIngredientes(animar) {
    salidaPorciones.textContent = porciones;
    listaIng.innerHTML = plato.ingredientes
      .map((ing) => `
        <li class="${animar ? "actualizado" : ""}">
          <span>${ing.nombre}</span>
          <span>${cantidadTexto(ing.cantidad * porciones, ing.unidad)}</span>
        </li>`)
      .join("");
  }

  document.querySelectorAll(".porciones button").forEach((b) => {
    b.addEventListener("click", () => {
      porciones = Math.min(8, Math.max(1, porciones + Number(b.dataset.cambio)));
      pintarIngredientes(true);
    });
  });
  pintarIngredientes(false);

  // ---------- Preparación: tocar un paso lo marca como hecho ----------
  const listaPasos = document.querySelector(".pasos-lista");
  listaPasos.innerHTML = plato.pasos.map((p) => `<li tabindex="0">${p}</li>`).join("");
  listaPasos.querySelectorAll("li").forEach((li) => {
    const marcar = () => li.classList.toggle("hecho");
    li.addEventListener("click", marcar);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        marcar();
      }
    });
  });

  // ---------- Sustituciones ----------
  const contAlt = document.querySelector(".alternativas");
  contAlt.innerHTML = plato.alternativas
    .map((altId) => {
      const alt = PLATOS[altId];
      const img = alt.img
        ? `<img src="${alt.img}" alt="" class="${alt.img.endsWith(".webp") ? "transparente" : ""}" loading="lazy">`
        : `<span aria-hidden="true">${alt.emoji}</span>`;
      const boton = tieneContexto
        ? `<button type="button" class="boton boton-solido boton-chico" data-elegir="${altId}">Cambiar por este</button>`
        : `<a class="boton boton-borde boton-chico" href="plato.html?id=${altId}">Ver plato</a>`;
      return `
        <article class="alternativa">
          <div class="alternativa-foto">${img}</div>
          <div class="alternativa-cuerpo">
            <h3>${alt.nombre}</h3>
            <small>🔥 ${alt.kcal} kcal · ⏱ ${alt.tiempo} min</small>
            ${boton}
          </div>
        </article>`;
    })
    .join("");

  contAlt.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-elegir]");
    if (!boton) return;
    const nuevo = boton.dataset.elegir;
    const cambios = leerGuardado("ae-sustituciones", {});
    cambios[`${dia}-${momento}`] = nuevo;
    guardar("ae-sustituciones", cambios);
    mostrarToast(`Listo: cambiamos tu ${MOMENTOS[momento].toLowerCase()} por ${PLATOS[nuevo].nombre}.`);
    setTimeout(() => {
      window.location.href = `plato.html?id=${nuevo}&dia=${dia}&m=${momento}`;
    }, 1400);
  });
});
