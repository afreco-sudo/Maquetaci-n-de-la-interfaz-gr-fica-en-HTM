// js/pago.js
// Pantalla de pago del plan (maqueta, NO procesa pagos reales):
// - Lee el plan de la URL: pago.html?plan=semanal
// - Pestañas de método de pago: tarjeta, PSE o Nequi.
// - Tarjeta animada que muestra lo que se escribe y gira con el CVV.
// - Cupón de ejemplo "SENA10" (10% de descuento).
// - Valida el formulario y muestra la ventana de confirmación.
// Necesita js/datos.js cargado antes.

const CUPONES = { SENA10: 0.1 };

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const claveplan = PLANES[params.get("plan")] ? params.get("plan") : "semanal";
  const plan = PLANES[claveplan];
  let descuento = 0;

  // ---------- Resumen ----------
  document.querySelector("[data-plan-nombre]").textContent = `Plan ${plan.nombre}`;
  document.querySelector("[data-plan-detalle]").textContent = plan.detalle;

  const filaDescuento = document.querySelector(".descuento");
  const botonPagar = document.querySelector("[data-pagar]");

  function actualizarTotales() {
    const valorDescuento = plan.precio * descuento;
    const total = plan.precio - valorDescuento;
    document.querySelector("[data-subtotal]").textContent = formatoCOP(plan.precio);
    document.querySelector("[data-descuento]").textContent = "−" + formatoCOP(valorDescuento);
    document.querySelector("[data-total]").textContent = formatoCOP(total);
    filaDescuento.hidden = descuento === 0;
    botonPagar.textContent = `Pagar ${formatoCOP(total)}`;
  }
  actualizarTotales();

  // ---------- Cupón ----------
  const inputCupon = document.querySelector("#cupon");
  const msgCupon = document.querySelector(".cupon-msg");
  document.querySelector("[data-aplicar]").addEventListener("click", () => {
    const codigo = inputCupon.value.trim().toUpperCase();
    if (CUPONES[codigo]) {
      descuento = CUPONES[codigo];
      msgCupon.textContent = `Cupón ${codigo} aplicado: ${descuento * 100}% de descuento.`;
      msgCupon.className = "cupon-msg ok";
    } else {
      descuento = 0;
      msgCupon.textContent = codigo ? "Ese cupón no existe o ya venció." : "Escribe un cupón.";
      msgCupon.className = "cupon-msg mal";
    }
    actualizarTotales();
  });

  // ---------- Pestañas de método ----------
  const tabsMetodo = document.querySelectorAll(".metodo");
  const paneles = document.querySelectorAll(".metodo-panel");
  let metodoActual = "tarjeta";

  tabsMetodo.forEach((tab) => {
    tab.addEventListener("click", () => {
      metodoActual = tab.dataset.metodo;
      tabsMetodo.forEach((t) => t.setAttribute("aria-selected", t === tab));
      paneles.forEach((p) => {
        const activo = p.dataset.panel === metodoActual;
        p.hidden = !activo;
        // Solo se exigen los campos del método visible
        p.querySelectorAll("input, select").forEach((campo) => (campo.disabled = !activo));
      });
    });
  });
  // Al cargar, deshabilita los campos de los paneles ocultos
  paneles.forEach((p) => p.hidden && p.querySelectorAll("input, select").forEach((c) => (c.disabled = true)));

  // ---------- Tarjeta animada ----------
  const tarjeta = document.querySelector(".tarjeta");
  const numero = document.querySelector("#tc-numero");
  const nombre = document.querySelector("#tc-nombre");
  const vence = document.querySelector("#tc-vence");
  const cvv = document.querySelector("#tc-cvv");

  numero.addEventListener("input", () => {
    // Solo números, en grupos de 4
    const limpio = numero.value.replace(/\D/g, "").slice(0, 16);
    numero.value = limpio.replace(/(.{4})/g, "$1 ").trim();
    const visible = (limpio + "#".repeat(16 - limpio.length)).replace(/(.{4})/g, "$1 ").trim();
    document.querySelector(".tarjeta-numero").textContent = visible;
    const marca = limpio.startsWith("4") ? "VISA" : /^5[1-5]/.test(limpio) ? "Mastercard" : "";
    document.querySelector(".tarjeta-marca").textContent = marca;
  });

  nombre.addEventListener("input", () => {
    document.querySelector("[data-tc-nombre]").textContent = nombre.value || "TU NOMBRE";
  });

  vence.addEventListener("input", () => {
    const limpio = vence.value.replace(/\D/g, "").slice(0, 4);
    vence.value = limpio.length > 2 ? limpio.slice(0, 2) + "/" + limpio.slice(2) : limpio;
    document.querySelector("[data-tc-vence]").textContent = vence.value || "MM/AA";
  });

  cvv.addEventListener("input", () => {
    cvv.value = cvv.value.replace(/\D/g, "").slice(0, 4);
    document.querySelector(".tarjeta-cvv").textContent = cvv.value || "•••";
  });

  // La tarjeta gira para mostrar el reverso mientras se escribe el CVV
  cvv.addEventListener("focus", () => tarjeta.classList.add("girada"));
  cvv.addEventListener("blur", () => tarjeta.classList.remove("girada"));

  // Nequi: solo números
  const celular = document.querySelector("#nequi-celular");
  celular.addEventListener("input", () => (celular.value = celular.value.replace(/\D/g, "").slice(0, 10)));

  // ---------- Enviar ----------
  const form = document.querySelector("#form-pago");
  const modal = document.querySelector(".modal");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validaciones propias además de las de HTML (required, pattern)
    if (metodoActual === "tarjeta") {
      numero.setCustomValidity(numero.value.replace(/\s/g, "").length === 16 ? "" : "La tarjeta debe tener 16 dígitos.");
      vence.setCustomValidity(/^(0[1-9]|1[0-2])\/\d{2}$/.test(vence.value) ? "" : "Usa el formato MM/AA.");
    }

    if (!form.checkValidity()) {
      form.reportValidity(); // muestra el mensaje del primer campo con error
      return;
    }

    botonPagar.classList.add("cargando");
    setTimeout(() => {
      botonPagar.classList.remove("cargando");
      guardar("ae-perfil", { ...leerGuardado("ae-perfil", {}), plan: claveplan });
      lanzarConfeti();
      modal.showModal();
    }, 1200);
  });

  // Quita el mensaje de error personalizado apenas se corrige
  [numero, vence].forEach((c) => c.addEventListener("input", () => c.setCustomValidity("")));

  function lanzarConfeti() {
    const cont = modal.querySelector(".confeti");
    const colores = ["#E0533D", "#F2B544", "#5B9A3B", "#1F3D2E"];
    cont.innerHTML = Array.from({ length: 28 }, (_, i) => {
      const izquierda = Math.random() * 100;
      const retraso = Math.random() * 0.6;
      return `<i style="left:${izquierda}%;background:${colores[i % 4]};animation-delay:${retraso}s"></i>`;
    }).join("");
  }
});
