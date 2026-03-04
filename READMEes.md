# 🌿 Costa Sana — Bebidas Artesanales de Jengibre

<div align="center">

**Landing page oficial de Costa Sana** — Gaseosas artesanales 100% naturales

[![Astro](https://img.shields.io/badge/Astro-5.17.1-blueviolet?style=for-the-badge&logo=astro)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19.2.4-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.34.4-ff00cc?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

</div>

---

## [Live page](https://costasana.netlify.app/)

## 📖 Sobre el Proyecto

**Costa Sana** es una marca de gaseosas artesanales que rescata el sabor auténtico del jengibre para crear bebidas naturales, frescas y llenas de personalidad. Este sitio web fue diseñado y desarrollado para presentar línea de bebidas artesanales del cliente, combinando **diseño glassmorphism moderno** con **animaciones narrativas** que cuentan la historia detrás de cada producción.

### 🎯 Propósito

La landing page sirve como punto de encuentro entre Costa Sana y sus clientes, ofreciendo:

- ✨ Presentación visual impactante de la marca y sus valores
- 🍃 Storytelling que conecta con la esencia natural del producto
- 🥤 Showcase interactivo de los sabores de ginger beer
- 📲 Integración con WhatsApp para realizar pedidos

---

## 🎨 Diseño Visual

### Glassmorphism & Motion Narrative

El diseño utiliza efectos de **glassmorphism**, creando una estética moderna y etérea que refleja la pureza y naturalidad de las bebidas.

![Hero Section](src/assets/images/csfeed1.webp)

### Paleta de Colores

| Color            | Código                     | Uso                          |
| ---------------- | -------------------------- | ---------------------------- |
| 🟡 Ginger Dorado | `#f59e0b`                  | Primario - CTAs, acentos     |
| 🟠 Ginger Oscuro | `#d97706`                  | Secundario - Hover states    |
| 🟢 Verde Natural | `#10b981`                  | Acento - Elementos orgánicos |
| ⚪ Glass BG      | `rgba(255, 255, 255, 0.1)` | Tarjetas, overlays           |

### Tipografía

- **Títulos:** Montserrat (600, 700, 800) — Modernidad y fuerza

---

## Características Principales

### 1. Navegación Responsiva

- Fixed navbar con transparencia scroll-aware
- Indicador de sección activa con animación spring
- Menú hamburguesa para móvil con slide-in animation
- Smooth scroll a todas las secciones

![Navbar](src/assets/images/cs-logo-font.webp)

### 2. Hero Section con Parallax

- Efecto parallax con `useScroll` y `useTransform`
- Imagen de producto flotante con animación bobbing
- Texto con gradiente y badges glassmorphism
- Dual CTA buttons con micro-interacciones

### 3. 📖 Nosotros / Historia

- Storytelling inmersivo sobre el origen de la marca
- Feature cards con animaciones staggered
- Photo collage con efectos de entrada
- Stats display en glass card

![Nosotros](src/assets/images/csfeed3.webp)

### 4. 🥤 Sabores / Productos

Showcase de las cuatro variedades de gaseosas artesanales:

| Sabor                    | Descripción                | Intensidad |
| ------------------------ | -------------------------- | ---------- |
| 🟡 **Jengibre Original** | Sabor puro y auténtico     | ★★★★☆      |
| 🔴 **Jengibre Cola**     | Fusión ginger + cola       | ★★★☆☆      |
| 🟣 **Jengibre Roots**    | Receta especial con raíces | ★★★★★      |
| 🟠 **Jengibre Clásica**  | Equilibrio perfecto        | ★★☆☆☆      |

![Sabores](src/assets/images/jengibre-original.webp)

Cada tarjeta de producto incluye:

- Expandable card con detalles completos
- Rating de intensidad y notas de sabor
- Botón directo a WhatsApp para pedir
- Glow effect con color personalizado

### 5. 📱 WhatsApp Integration

- Floating action button con pulse animation
- Expandable text on hover
- Mensajes predefinidos por producto
- Enlace directo a pedidos

### 6. 🦶 Footer

- Información de marca y navegación
- Links a redes sociales (WhatsApp, Email, Instagram)
- Layout responsive en grid

---

## 🛠 Stack Tecnológico

| Tecnología        | Versión | Propósito                |
| ----------------- | ------- | ------------------------ |
| **Astro**         | 5.17.1  | Framework base           |
| **React**         | 19.2.4  | Componentes interactivos |
| **TypeScript**    | Strict  | Type safety              |
| **Framer Motion** | 12.34.4 | Animaciones              |
| **CSS Modules**   | —       | Estilos scoped           |

---

## 📁 Estructura del Proyecto

```
costa-sana/
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── cs-isologo.png
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── cs-*.webp          # Brand assets
│   │       ├── jengibre-*.webp    # Product images
│   │       └── csfeed*.webp       # Lifestyle photos
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.tsx
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.tsx
│   │   │   └── Hero.module.css
│   │   ├── Nosotros/
│   │   │   ├── Nosotros.tsx
│   │   │   └── Nosotros.module.css
│   │   ├── Sabores/
│   │   │   ├── Sabores.tsx
│   │   │   └── Sabores.module.css
│   │   ├── WhatsappButton/
│   │   │   ├── WhatsAppButton.tsx
│   │   │   └── WhatsAppButton.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.tsx
│   │   │   └── Footer.module.css
│   ├── layouts/
│   │   └── MainLayout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📱 Responsive Design

La landing page está diseñada con enfoque **mobile-first** y breakpoints en:

```css
@media (max-width: 480px) {
  /* Móvil pequeño */
}
@media (max-width: 768px) {
  /* Móvil grande / Tablet */
}
@media (max-width: 968px) {
  /* Desktop pequeño */
}
```

---

## 🔧 Configuración

## 🎨 Patrones de Animación

### Scroll-triggered con useInView

```tsx
const ref = useRef<HTMLDivElement>(null);
const isInView = useInView(ref, { once: true });

<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6 }}
/>;
```

### Parallax con useScroll/useTransform

```tsx
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
```

### Layout Animations

```tsx
<motion.div layoutId="activeNav" />
```

---

## 📄 Licencia

Este proyecto es propiedad de **Costa Sana**. Todos los derechos reservados.

<div align="center">

### Costa Sana — Bebidas Artesanales de Jengibre

</div>
