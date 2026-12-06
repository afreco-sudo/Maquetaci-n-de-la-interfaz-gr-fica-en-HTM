// js/auth.js
// Comportamiento de login.html y registro.html (sin backend todavía):
// - Mostrar / ocultar contraseña.
// - Validar los campos y mostrar mensajes de error debajo de cada uno.
// - Medidor de fuerza de la contraseña (solo registro).
// - Simular el envío (botón "cargando") y pasar a la siguiente pantalla:
//     login    -> mi-semana.html
//     registro -> perfil.html
// Cuando se conecte Supabase, aquí es donde irá la llamada real.

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Mostrar / ocultar contraseña ----------
  document.querySelectorAll(".auth-ver").forEach((boton) => {
    boton.addEventListener("click", () => {
      const input = boton.parentElement.querySelector("input");
      const oculto = input.type === "password";
      input.type = oculto ? "text" : "password";
      boton.textContent = oculto ? "Ocultar" : "Ver";
      boton.setAttribute("aria-label", oculto ? "Ocultar contraseña" : "Mostrar contraseña");
    });
  });

  // ---------- Medidor de fuerza ----------
  const passRegistro = document.querySelector("#reg-password");
  const medidor = document.querySelector(".auth-fuerza");
  const medidorTexto = document.querySelector(".auth-fuerza-texto");
  const nombresNivel = ["Escribe una contraseña", "Débil", "Regular", "Buena", "Fuerte"];

  if (passRegistro && medidor) {
    passRegistro.addEventListener("input", () => {
      const v = passRegistro.value;
      let nivel = 0;
      if (v.length >= 8) nivel++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) nivel++;
      if (/\d/.test(v)) nivel++;
      if (/[^A-Za-z0-9]/.test(v)) nivel++;
      if (v.length > 0 && nivel === 0) nivel = 1;
      medidor.dataset.nivel = nivel;
      medidorTexto.textContent = nombresNivel[nivel];
    });
  }

  // ---------- Validación ----------
  function marcarError(input, mensaje) {
    const campo = input.closest(".auth-field");
    campo.classList.add("error");
    campo.querySelector(".auth-error").textContent = mensaje;
    input.setAttribute("aria-invalid", "true");
  }

  function limpiarError(input) {
    const campo = input.closest(".auth-field");
    if (!campo) return;
    campo.classList.remove("error");
    input.removeAttribute("aria-invalid");
  }

  function validarCampo(input) {
    limpiarError(input);
    const valor = input.value.trim();

    if (input.required && !valor) {
      marcarError(input, "Este campo es obligatorio.");
      return false;
    }
    if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
      marcarError(input, "Escribe un correo válido, por ejemplo tucorreo@ejemplo.com.");
      return false;
    }
    if (input.dataset.minimo && valor.length < Number(input.dataset.minimo)) {
      marcarError(input, `Debe tener al menos ${input.dataset.minimo} caracteres.`);
      return false;
    }
    return true;
  }

  document.querySelectorAll("form[data-auth]").forEach((form) => {
    const inputs = form.querySelectorAll(".auth-field input");

    // Quita el error apenas la persona corrige el campo
    inputs.forEach((input) => input.addEventListener("input", () => limpiarError(input)));

    form.addEventListener("submit", (e) => {
      e.preventDefault(); // evita que la página se recargue

      let todoBien = true;
      inputs.forEach((input) => {
        if (!validarCampo(input)) todoBien = false;
      });

      // Términos y condiciones (solo registro)
      const terminos = form.querySelector("#reg-terminos");
      const avisoTerminos = form.querySelector(".aviso-terminos");
      if (terminos && !terminos.checked) {
        todoBien = false;
        avisoTerminos.hidden = false;
      } else if (avisoTerminos) {
        avisoTerminos.hidden = true;
      }

      if (!todoBien) {
        form.querySelector("[aria-invalid='true']")?.focus();
        return;
      }

      // Guarda el nombre para saludar en las pantallas de la app
      const nombre = form.querySelector("#reg-nombre");
      try {
        if (nombre) localStorage.setItem("ae-nombre", nombre.value.trim().split(" ")[0]);
      } catch (err) {
        /* si el navegador no deja guardar, seguimos igual */
      }

      // Simula la espera del servidor y pasa a la siguiente pantalla
      const boton = form.querySelector("button[type='submit']");
      boton.classList.add("cargando");
      setTimeout(() => {
        window.location.href = form.dataset.siguiente;
      }, 900);
    });
  });
});
