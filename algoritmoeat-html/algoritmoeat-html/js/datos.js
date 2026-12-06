// js/datos.js
// Datos de ejemplo que usan las pantallas de la app (mi-semana, plato,
// perfil y pago). En la versión final vendrán de la base de datos;
// por ahora están aquí para poder maquetar con contenido real.
//
// Los ingredientes de cada plato están calculados para 1 porción.
// La lista de compras de "Mi semana" se arma sumando estos ingredientes.

const PLATOS = {
  // ---------- Desayunos ----------
  d1: {
    nombre: "Tostadas con aguacate y huevo",
    momento: "Desayuno", img: null, emoji: "🥑", kcal: 380, tiempo: 10,
    etiquetas: ["Vegetariano", "Alto en fibra"],
    descripcion: "Pan integral tostado con aguacate machacado, limón y un huevo a la plancha.",
    ingredientes: [
      { nombre: "Pan integral", cantidad: 2, unidad: "tajadas", categoria: "Granos y panes" },
      { nombre: "Aguacate", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Huevos", cantidad: 1, unidad: "und", categoria: "Lácteos y huevos" },
      { nombre: "Limón", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: ["Tuesta el pan.", "Machaca el aguacate con limón y sal.", "Cocina el huevo a la plancha.", "Arma las tostadas y sirve."],
    alternativas: ["d3", "d4"],
  },
  d2: {
    nombre: "Yogur con fruta y granola",
    momento: "Desayuno", img: null, emoji: "🥣", kcal: 320, tiempo: 5,
    etiquetas: ["Vegetariano", "Rápido"],
    descripcion: "Yogur natural con fresas, banano y granola crocante.",
    ingredientes: [
      { nombre: "Yogur natural", cantidad: 200, unidad: "g", categoria: "Lácteos y huevos" },
      { nombre: "Fresas", cantidad: 80, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Banano", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Granola", cantidad: 40, unidad: "g", categoria: "Granos y panes" },
    ],
    pasos: ["Sirve el yogur en un bowl.", "Corta la fruta.", "Agrega la fruta y la granola encima."],
    alternativas: ["d6", "d1"],
  },
  d3: {
    nombre: "Huevos revueltos con tostadas",
    momento: "Desayuno", img: null, emoji: "🍳", kcal: 350, tiempo: 10,
    etiquetas: ["Alto en proteína"],
    descripcion: "Huevos revueltos cremosos con tomate y pan integral.",
    ingredientes: [
      { nombre: "Huevos", cantidad: 2, unidad: "und", categoria: "Lácteos y huevos" },
      { nombre: "Tomate", cantidad: 1, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Pan integral", cantidad: 2, unidad: "tajadas", categoria: "Granos y panes" },
    ],
    pasos: ["Pica el tomate.", "Revuelve los huevos a fuego bajo con el tomate.", "Sirve con las tostadas."],
    alternativas: ["d1", "d5"],
  },
  d4: {
    nombre: "Pancakes de avena con frutos rojos",
    momento: "Desayuno", img: null, emoji: "🥞", kcal: 410, tiempo: 15,
    etiquetas: ["Vegetariano"],
    descripcion: "Pancakes esponjosos de avena y banano con frutos rojos.",
    ingredientes: [
      { nombre: "Avena en hojuelas", cantidad: 60, unidad: "g", categoria: "Granos y panes" },
      { nombre: "Banano", cantidad: 1, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Huevos", cantidad: 1, unidad: "und", categoria: "Lácteos y huevos" },
      { nombre: "Fresas", cantidad: 60, unidad: "g", categoria: "Frutas y verduras" },
    ],
    pasos: ["Licúa la avena, el banano y el huevo.", "Cocina pequeñas porciones en sartén.", "Sirve con las fresas."],
    alternativas: ["d2", "d6"],
  },
  d5: {
    nombre: "Arepa con queso y huevo",
    momento: "Desayuno", img: null, emoji: "🌽", kcal: 430, tiempo: 12,
    etiquetas: ["Tradicional"],
    descripcion: "Arepa de maíz asada con queso campesino y huevo pericos.",
    ingredientes: [
      { nombre: "Arepas de maíz", cantidad: 1, unidad: "und", categoria: "Granos y panes" },
      { nombre: "Queso campesino", cantidad: 50, unidad: "g", categoria: "Lácteos y huevos" },
      { nombre: "Huevos", cantidad: 1, unidad: "und", categoria: "Lácteos y huevos" },
      { nombre: "Tomate", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: ["Asa la arepa.", "Prepara el huevo con tomate.", "Sirve con el queso."],
    alternativas: ["d3", "d1"],
  },
  d6: {
    nombre: "Bowl de frutas con avena",
    momento: "Desayuno", img: null, emoji: "🍓", kcal: 300, tiempo: 5,
    etiquetas: ["Vegano", "Rápido"],
    descripcion: "Frutas frescas de temporada con avena y un toque de miel.",
    ingredientes: [
      { nombre: "Fresas", cantidad: 80, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Banano", cantidad: 1, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Avena en hojuelas", cantidad: 30, unidad: "g", categoria: "Granos y panes" },
    ],
    pasos: ["Corta la fruta.", "Sirve en un bowl con la avena."],
    alternativas: ["d2", "d4"],
  },

  // ---------- Almuerzos y cenas ----------
  p1: {
    nombre: "Salmón con arroz y espárragos",
    momento: "Almuerzo", img: "img/img3.webp", kcal: 620, tiempo: 25,
    etiquetas: ["Alto en proteína", "Omega 3", "Sin gluten"],
    descripcion: "Filete de salmón a la plancha con arroz blanco, espárragos salteados, tomates cherry y limón.",
    ingredientes: [
      { nombre: "Salmón", cantidad: 180, unidad: "g", categoria: "Proteínas" },
      { nombre: "Arroz", cantidad: 80, unidad: "g", categoria: "Granos y panes" },
      { nombre: "Espárragos", cantidad: 100, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Tomate cherry", cantidad: 6, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Limón", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Cocina el arroz con agua y sal durante 18 minutos.",
      "Sazona el salmón con sal, pimienta y limón.",
      "Ásalo 4 minutos por cada lado en sartén caliente.",
      "Saltea los espárragos y los tomates cherry 3 minutos.",
      "Sirve todo junto con una rodaja de limón.",
    ],
    alternativas: ["p7", "p2", "p3"],
  },
  p2: {
    nombre: "Pollo a la parrilla con puré de batata",
    momento: "Almuerzo", img: "img/img4.webp", kcal: 580, tiempo: 30,
    etiquetas: ["Alto en proteína", "Sin gluten"],
    descripcion: "Pechuga a la parrilla con puré de batata y ensalada fresca de hojas verdes.",
    ingredientes: [
      { nombre: "Pechuga de pollo", cantidad: 180, unidad: "g", categoria: "Proteínas" },
      { nombre: "Batata", cantidad: 200, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Lechuga mixta", cantidad: 60, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Tomate cherry", cantidad: 4, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Cocina la batata en agua hasta que esté blanda y hazla puré.",
      "Asa la pechuga sazonada 6 minutos por lado.",
      "Mezcla la lechuga con los tomates.",
      "Sirve el pollo con el puré y la ensalada.",
    ],
    alternativas: ["p5", "p1", "p6"],
  },
  p3: {
    nombre: "Bowl mediterráneo de quinoa",
    momento: "Almuerzo", img: "img/img5.jpg", kcal: 560, tiempo: 30,
    etiquetas: ["Vegetariano", "Alto en fibra"],
    descripcion: "Quinoa con vegetales asados, batata dorada y hierbas frescas.",
    ingredientes: [
      { nombre: "Quinoa", cantidad: 80, unidad: "g", categoria: "Granos y panes" },
      { nombre: "Batata", cantidad: 150, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Calabacín", cantidad: 100, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Pimentón", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Cocina la quinoa 15 minutos.",
      "Corta la batata, el calabacín y el pimentón.",
      "Hornea los vegetales a 200 °C por 20 minutos.",
      "Mezcla con la quinoa y termina con hierbas.",
    ],
    alternativas: ["p1", "p6"],
  },
  p4: {
    nombre: "Pasta cremosa con carne a la plancha",
    momento: "Cena", img: "img/img6.jpg", kcal: 690, tiempo: 25,
    etiquetas: ["Alto en proteína"],
    descripcion: "Fettuccine en salsa cremosa de champiñones con lomo a la plancha y ensalada.",
    ingredientes: [
      { nombre: "Pasta fettuccine", cantidad: 90, unidad: "g", categoria: "Granos y panes" },
      { nombre: "Lomo de res", cantidad: 150, unidad: "g", categoria: "Proteínas" },
      { nombre: "Crema de leche", cantidad: 80, unidad: "ml", categoria: "Lácteos y huevos" },
      { nombre: "Lechuga mixta", cantidad: 40, unidad: "g", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Cocina la pasta al dente.",
      "Asa el lomo al punto que prefieras y déjalo reposar.",
      "Calienta la crema y mézclala con la pasta.",
      "Sirve con la carne en tajadas y la ensalada.",
    ],
    alternativas: ["p6", "p2"],
  },
  p5: {
    nombre: "Pollo con puré de papa y vegetales asados",
    momento: "Almuerzo", img: "img/img7.jpg", kcal: 600, tiempo: 35,
    etiquetas: ["Alto en proteína", "Sin gluten"],
    descripcion: "Pechuga asada con chimichurri, puré de papa y vegetales de colores al horno.",
    ingredientes: [
      { nombre: "Pechuga de pollo", cantidad: 180, unidad: "g", categoria: "Proteínas" },
      { nombre: "Papa", cantidad: 200, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Pimentón", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Calabacín", cantidad: 80, unidad: "g", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Cocina las papas y haz el puré.",
      "Hornea los vegetales cortados 20 minutos.",
      "Asa la pechuga y báñala con chimichurri.",
      "Sirve todo junto.",
    ],
    alternativas: ["p2", "p7"],
  },
  p6: {
    nombre: "Pasta con pollo y tomates secos",
    momento: "Cena", img: "img/img8.jpg", kcal: 610, tiempo: 20,
    etiquetas: ["Favorito de la casa"],
    descripcion: "Fettuccine con pollo salteado, tomates secos, albahaca y queso parmesano.",
    ingredientes: [
      { nombre: "Pasta fettuccine", cantidad: 90, unidad: "g", categoria: "Granos y panes" },
      { nombre: "Pechuga de pollo", cantidad: 140, unidad: "g", categoria: "Proteínas" },
      { nombre: "Tomates secos", cantidad: 30, unidad: "g", categoria: "Despensa" },
      { nombre: "Queso parmesano", cantidad: 20, unidad: "g", categoria: "Lácteos y huevos" },
    ],
    pasos: [
      "Cocina la pasta al dente.",
      "Saltea el pollo en tiras hasta dorar.",
      "Agrega los tomates secos y la pasta.",
      "Termina con parmesano y albahaca.",
    ],
    alternativas: ["p4", "p3"],
  },
  p7: {
    nombre: "Salmón con papas criollas y espárragos",
    momento: "Cena", img: "img/img9.jpg", kcal: 640, tiempo: 30,
    etiquetas: ["Omega 3", "Sin gluten"],
    descripcion: "Salmón al horno con hierbas, papas criollas doradas y espárragos.",
    ingredientes: [
      { nombre: "Salmón", cantidad: 170, unidad: "g", categoria: "Proteínas" },
      { nombre: "Papa criolla", cantidad: 180, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Espárragos", cantidad: 100, unidad: "g", categoria: "Frutas y verduras" },
      { nombre: "Limón", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: [
      "Hornea las papas criollas 25 minutos a 200 °C.",
      "Agrega el salmón sazonado los últimos 12 minutos.",
      "Saltea los espárragos.",
      "Sirve con limón.",
    ],
    alternativas: ["p1", "p5"],
  },
  c1: {
    nombre: "Tacos frescos de pollo",
    momento: "Cena", img: null, emoji: "🌮", kcal: 490, tiempo: 20,
    etiquetas: ["Rápido"],
    descripcion: "Tortillas de maíz con pollo desmechado, pico de gallo y aguacate.",
    ingredientes: [
      { nombre: "Tortillas de maíz", cantidad: 3, unidad: "und", categoria: "Granos y panes" },
      { nombre: "Pechuga de pollo", cantidad: 120, unidad: "g", categoria: "Proteínas" },
      { nombre: "Tomate", cantidad: 1, unidad: "und", categoria: "Frutas y verduras" },
      { nombre: "Aguacate", cantidad: 0.5, unidad: "und", categoria: "Frutas y verduras" },
    ],
    pasos: ["Cocina y desmecha el pollo.", "Prepara el pico de gallo.", "Calienta las tortillas y arma los tacos."],
    alternativas: ["p6", "p2"],
  },
};

// Menú de la semana: [desayuno, almuerzo, cena] de cada día
const SEMANA = [
  { dia: "Lunes", corto: "Lun", comidas: ["d1", "p1", "p4"] },
  { dia: "Martes", corto: "Mar", comidas: ["d2", "p2", "c1"] },
  { dia: "Miércoles", corto: "Mié", comidas: ["d3", "p3", "p6"] },
  { dia: "Jueves", corto: "Jue", comidas: ["d4", "p5", "p7"] },
  { dia: "Viernes", corto: "Vie", comidas: ["d5", "p7", "p3"] },
  { dia: "Sábado", corto: "Sáb", comidas: ["d6", "p4", "p2"] },
  { dia: "Domingo", corto: "Dom", comidas: ["d1", "p5", "p1"] },
];

const MOMENTOS = ["Desayuno", "Almuerzo", "Cena"];

// Planes de suscripción (los mismos de planes.html)
const PLANES = {
  diario: { nombre: "Diario", detalle: "1 día · 3 comidas", precio: 28000, periodo: "día" },
  semanal: { nombre: "Semanal", detalle: "7 días · 21 comidas", precio: 175000, periodo: "semana" },
  quincenal: { nombre: "Quincenal", detalle: "14 días · 42 comidas", precio: 336000, periodo: "quincena" },
  mensual: { nombre: "Mensual", detalle: "30 días · 90 comidas", precio: 630000, periodo: "mes" },
};

// ---------- Ayudas para leer y guardar en el navegador ----------
// Se usa localStorage para que la maqueta "recuerde" lo que la persona
// eligió entre una página y otra. Si el navegador no lo permite, la
// página sigue funcionando sin recordar.
function leerGuardado(clave, valorPorDefecto) {
  try {
    const texto = localStorage.getItem(clave);
    return texto ? JSON.parse(texto) : valorPorDefecto;
  } catch (e) {
    return valorPorDefecto;
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (e) {
    /* sin almacenamiento: no pasa nada */
  }
}

// Devuelve el id del plato de un día y momento, teniendo en cuenta
// las sustituciones que la persona haya hecho desde plato.html
function platoDe(indiceDia, indiceMomento) {
  const cambios = leerGuardado("ae-sustituciones", {});
  return cambios[`${indiceDia}-${indiceMomento}`] || SEMANA[indiceDia].comidas[indiceMomento];
}

// Nombre de la persona (lo guarda registro.html)
function nombreUsuario() {
  try {
    return localStorage.getItem("ae-nombre") || "Andrés";
  } catch (e) {
    return "Andrés";
  }
}

// Muestra un aviso corto en la parte de abajo de la pantalla
function mostrarToast(mensaje) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.classList.remove("visible");
  void toast.offsetWidth;
  toast.classList.add("visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

// Pinta el saludo y la inicial en la barra de la app
document.addEventListener("DOMContentLoaded", () => {
  const nombre = nombreUsuario();
  document.querySelectorAll("[data-nombre]").forEach((el) => (el.textContent = nombre));
  document.querySelectorAll("[data-inicial]").forEach((el) => (el.textContent = nombre.charAt(0).toUpperCase()));
});
