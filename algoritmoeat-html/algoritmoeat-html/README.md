# AlgoritmoEat — Maquetación en HTML

Evidencia GA5-220501095-AA1-EV04 · Maquetación de la interfaz gráfica en HTML.

Versión en HTML5 + CSS3 + JavaScript puro (sin frameworks) de la app web
de comidas por suscripción ALGORITMO EAT. Usa el mismo diseño del proyecto
en React y CSS propio (sin Bootstrap ni Tailwind).

## Cómo abrirlo

Abre `index.html` en el navegador (doble clic). Para que el video y las
rutas funcionen igual que en un servidor, también puedes usar la extensión
gratuita **Live Server** de Visual Studio Code.

## Pantallas (9)

| Archivo | Pantalla |
|---|---|
| `index.html` | Inicio: hero, cómo funciona, menú semanal, video, beneficios, antes/después |
| `planes.html` | 4 planes, tabla comparativa y preguntas frecuentes |
| `nosotros.html` | Marca, valores y proceso |
| `login.html` | Iniciar sesión |
| `registro.html` | Crear cuenta (con medidor de contraseña) |
| `perfil.html` | Perfil alimenticio en 4 pasos |
| `mi-semana.html` | Menú de 7 días + lista de compras |
| `plato.html?id=p1` | Detalle del plato: porciones, preparación, calificación, sustituciones |
| `pago.html?plan=semanal` | Pago del plan (maqueta, no cobra) |

## Estructura

```
algoritmoeat-html/
├── *.html            páginas
├── css/              un archivo por página o sección + base.css (colores, animaciones)
├── js/               main.js (todas las páginas) + un archivo por pantalla
├── img/              imágenes optimizadas (.webp con transparencia y .jpg)
└── video/            video promocional .mp4
```

## Elementos de la maquetación

- **Colores**: verde bosque `#1F3D2E`, verde hoja `#5B9A3B`, tomate `#E0533D`,
  ámbar `#F2B544`, crema `#F7F5EF` (variables en `css/base.css`).
- **Tipografía** (Google Fonts, gratis): Space Grotesk (títulos), DM Sans (texto),
  JetBrains Mono (etiquetas).
- **Dispositivos**: escritorio (> 900px), tablet (601–900px) y celular (≤ 600px).
  En celular aparece el menú hamburguesa.
- **Animaciones**: entrada del hero, plato flotante, formas girando, aparición al
  hacer scroll, tarjeta de pago que gira, check y confeti al pagar, transición
  entre pasos del perfil.
- **Video**: `video/algoritmoeat-promo.mp4` en la página de inicio.
- **Accesibilidad**: textos alternativos, etiquetas en formularios, navegación
  con teclado y respeto a "reducir movimiento" del sistema.

Cupón de prueba en el pago: `SENA10`.
