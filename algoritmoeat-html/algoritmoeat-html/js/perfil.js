// js/perfil.js
// Formulario del perfil alimenticio en 4 pasos (perfil.html).
// - Muestra un paso a la vez con animación (adelante / atrás).
// - Cambia la imagen y la frase de la columna izquierda en cada paso.
// - Permite agregar alergias que no estén en la lista.
// - Arma el resumen al final y guarda el perfil en el navegador.
// - Al terminar lleva a pago.html con el plan elegido.
// Necesita js/datos.js cargado antes.

const FRASES_PASO = [
  "Primero lo más importante: lo que tu cuerpo no tolera.",
  "Ahora cuéntanos cómo te gusta comer.",
  "La mejor parte: lo que te hace feliz.",
  "Último paso: elige tu ritmo.",
];

const NIVELES_AVENTURA = ["Lo de siempre", "Poco aventurero", "Equilibrado", "Me gusta probar", "¡Sorpréndeme!"];

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#form-perfil");
  const pasos = form.querySelectorAll(".paso-perfil");
  const indicadores = document.querySelectorAll(".stepper li");
  const imagenes = document.querySelectorAll(".perfil-visual img");
  const frase = document.querySelector(".perfil-visual-texto p");
  const numeroPaso = document.querySelector(".perfil-visual-texto small");
  const btnAtras = form.querySelector("[data-atras]");
  const btnSiguiente = form.querySelector("[data-siguiente]");

  let actual = 0;
  let primeraVez = true;

  function irAPaso(nuevo) {
    const haciaAdelante = nuevo > actual;
    actual = nuevo;

    pasos.forEach((p, i) => {
      p.hidden = i !== actual;
      p.classList.remove("entra-adelante", "entra-atras");
    });
    pasos[actual].classList.add(haciaAdelante ? "entra-adelante" : "entra-atras");

    indicadores.forEach((li, i) => {
      li.classList.toggle("hecho", i < actual);
      li.classList.toggle("actual", i === actual);
      if (i === actual) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });

    imagenes.forEach((img, i) => img.classList.toggle("activa", i === actual));
    frase.textContent = FRASES_PASO[actual];
    numeroPaso.textContent = `PASO ${actual + 1} DE 4`;

    btnAtras.hidden = actual === 0;
    btnSiguiente.textContent = actual === pasos.length - 1 ? "Ir a pagar →" : "Siguiente →";

    if (actual === pasos.length - 1) armarResumen();

    // En celular sube al inicio del formulario (no al cargar la página)
    if (!primeraVez && window.innerWidth < 900) form.scrollIntoView({ behavior: "smooth", block: "start" });
    primeraVez = false;
  }

  // ---------- Agregar una alergia escrita a mano ----------
  const inputOtra = document.querySelector("#otra-alergia");
  const contAlergias = document.querySelector("#chips-alergias");

  function agregarAlergia() {
    const texto = inputOtra.value.trim();
    if (!texto) return;
    const etiqueta = document.createElement("label");
    etiqueta.className = "chip-opcion";
    etiqueta.innerHTML = `<input type="checkbox" name="alergias" value="${texto.replace(/"/g, "")}" checked><span>⚠️ ${texto}</span>`;
    contAlergias.appendChild(etiqueta);
    inputOtra.value = "";
    inputOtra.focus();
  }

  document.querySelector("[data-agregar]").addEventListener("click", agregarAlergia);
  inputOtra.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // que Enter no envíe todo el formulario
      agregarAlergia();
    }
  });

  // ---------- Control deslizante ----------
  const rango = document.querySelector("#aventura");
  const rangoValor = document.querySelector(".rango-valor");
  const pintarRango = () => (rangoValor.textContent = NIVELES_AVENTURA[rango.value - 1]);
  rango.addEventListener("input", pintarRango);
  pintarRango();

  // ---------- Leer lo que se ha elegido ----------
  function valores(nombre) {
    return [...form.querySelectorAll(`input[name="${nombre}"]:checked`)].map((i) => i.value);
  }

  function leerPerfil() {
    return {
      alergias: valores("alergias"),
      forma: valores("forma")[0] || "Como de todo",
      noQuiero: valores("noquiero"),
      quieroMas: valores("quieromas"),
      aventura: Number(rango.value),
      plan: valores("plan")[0] || "semanal",
    };
  }

  function lista(arr) {
    return arr.length ? arr.join(", ") : "Ninguno";
  }

  function armarResumen() {
    const p = leerPerfil();
    document.querySelector(".resumen-perfil").innerHTML = `
      <div class="resumen-fila"><span>No puedo comer</span><strong>${lista(p.alergias)}</strong></div>
      <div class="resumen-fila"><span>Forma de comer</span><strong>${p.forma}</strong></div>
      <div class="resumen-fila"><span>No quiero comer</span><strong>${lista(p.noQuiero)}</strong></div>
      <div class="resumen-fila"><span>Quiero comer más</span><strong>${lista(p.quieroMas)}</strong></div>
      <div class="resumen-fila"><span>Aventura</span><strong>${NIVELES_AVENTURA[p.aventura - 1]}</strong></div>`;
  }

  // ---------- Botones ----------
  btnAtras.addEventListener("click", () => irAPaso(actual - 1));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Paso 3: pedir al menos un favorito
    if (actual === 2 && valores("quieromas").length === 0) {
      mostrarToast("Elige al menos un ingrediente o plato que te guste 🙂");
      return;
    }

    if (actual < pasos.length - 1) {
      irAPaso(actual + 1);
      return;
    }

    const perfil = leerPerfil();
    guardar("ae-perfil", perfil);
    btnSiguiente.classList.add("cargando");
    setTimeout(() => (window.location.href = `pago.html?plan=${perfil.plan}`), 700);
  });

  // ---------- Si ya había un perfil guardado, se vuelve a marcar ----------
  const guardado = leerGuardado("ae-perfil", null);
  if (guardado) {
    const marcar = (nombre, lista) =>
      form.querySelectorAll(`input[name="${nombre}"]`).forEach((i) => (i.checked = lista.includes(i.value)));
    marcar("alergias", guardado.alergias || []);
    marcar("forma", [guardado.forma]);
    marcar("noquiero", guardado.noQuiero || []);
    marcar("quieromas", guardado.quieroMas || []);
    marcar("plan", [guardado.plan]);
    rango.value = guardado.aventura || 3;
    pintarRango();
  }

  irAPaso(0);
});
