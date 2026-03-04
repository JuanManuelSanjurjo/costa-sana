# 🌿 Costa Sana — Artisanal Ginger Beverages

<div align="center">

**Official Costa Sana Landing Page** — 100% Natural Artisanal Sodas

[![Astro](https://img.shields.io/badge/Astro-5.17.1-blueviolet?style=for-the-badge&logo=astro)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19.2.4-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.34.4-ff00cc?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

</div>

---

## [Live page](https://costasana.netlify.app/)

## 📖 About the Project

**Costa Sana** is an artisanal soda brand that rescues the authentic flavor of ginger to create natural, fresh, and full-of-personality beverages. This website was designed and developed to showcase the client's line of artisanal drinks, combining **modern glassmorphism design** with **narrative animations** that tell the story behind each production.

### 🎯 Purpose

The landing page serves as a meeting point between Costa Sana and its customers, offering:

- ✨ Impactful visual presentation of the brand and its values
- 🍃 Storytelling that connects with the natural essence of the product
- 🥤 Interactive showcase of ginger beer flavors
- 📲 WhatsApp integration for placing orders

---

## 🎨 Visual Design

### Glassmorphism & Motion Narrative

The design uses **glassmorphism** effects, creating a modern and ethereal aesthetic that reflects the purity and naturalness of the beverages.

![Hero Section](src/assets/images/csfeed1.webp)

### Color Palette

| Color            | Code                       | Usage                     |
| ---------------- | -------------------------- | ------------------------- |
| 🟡 Golden Ginger | `#f59e0b`                  | Primary - CTAs, accents   |
| 🟠 Dark Ginger   | `#d97706`                  | Secondary - Hover states  |
| 🟢 Natural Green | `#10b981`                  | Accent - Organic elements |
| ⚪ Glass BG      | `rgba(255, 255, 255, 0.1)` | Cards, overlays           |

### Typography

- **Headings:** Montserrat (600, 700, 800) — Modernity and strength
- **Body:** Poppins (300, 400, 500, 600) — Readability and elegance

---

## Main Features

### 1. Responsive Navigation

- Fixed navbar with scroll-aware transparency
- Active section indicator with spring animation
- Mobile hamburger menu with slide-in animation
- Smooth scroll to all sections

![Navbar](src/assets/images/cs-logo-font.webp)

### 2. Hero Section with Parallax

- Parallax effect with `useScroll` and `useTransform`
- Floating product image with bobbing animation
- Gradient text and glassmorphism badges
- Dual CTA buttons with micro-interactions

### 3. 📖 About Us / Story

- Immersive storytelling about the brand's origin
- Feature cards with staggered animations
- Photo collage with entrance effects
- Stats display in glass card

![About Us](src/assets/images/csfeed3.webp)

### 4. 🥤 Flavors / Products

Showcase of four artisanal soda varieties:

| Flavor                 | Description               | Intensity |
| ---------------------- | ------------------------- | --------- |
| 🟡 **Original Ginger** | Pure and authentic flavor | ★★★★☆     |
| 🔴 **Ginger Cola**     | Ginger + cola fusion      | ★★★☆☆     |
| 🟣 **Ginger Roots**    | Special recipe with roots | ★★★★★     |
| 🟠 **Ginger Classic**  | Perfect balance           | ★★☆☆☆     |

![Flavors](src/assets/images/jengibre-original.webp)

Each product card includes:

- Expandable card with complete details
- Intensity rating and flavor notes
- Direct WhatsApp button for ordering
- Glow effect with customized color

### 5. 📱 WhatsApp Integration

- Floating action button with pulse animation
- Expandable text on hover
- Pre-defined messages per product
- Direct link to orders

### 6. 🦶 Footer

- Brand information and navigation
- Social media links (WhatsApp, Email, Instagram)
- Responsive grid layout

---

## 🛠 Technology Stack

| Technology        | Version | Purpose                |
| ----------------- | ------- | ---------------------- |
| **Astro**         | 5.17.1  | Base framework         |
| **React**         | 19.2.4  | Interactive components |
| **TypeScript**    | Strict  | Type safety            |
| **Framer Motion** | 12.34.4 | Animations             |
| **CSS Modules**   | —       | Scoped styles          |

---

## 📁 Project Structure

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

## ⚡ Commands

All commands are run from the root of the project:

| Command           | Action                                     |
| ----------------- | ------------------------------------------ |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Start local dev server at `localhost:4321` |
| `npm run build`   | Build production site to `./dist/`         |
| `npm run preview` | Preview build locally                      |
| `npm run astro`   | Run Astro CLI commands                     |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/costa-sana.git

# Navigate to the project
cd costa-sana

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Production Build

```bash
# Generate static build
npm run build

# Preview the build
npm run preview
```

---

## 📱 Responsive Design

The landing page is designed with a **mobile-first** approach and breakpoints at:

```css
@media (max-width: 480px) {
  /* Small mobile */
}
@media (max-width: 768px) {
  /* Large mobile / Tablet */
}
@media (max-width: 968px) {
  /* Small desktop */
}
```

---

## 🔧 Configuration

### WhatsApp Integration

To configure the WhatsApp number, edit `src/data/data.ts`:

```typescript
const phoneNumber = "5491100000000"; // Replace with actual number
export default phoneNumber;
```

This number is used in:

- `WhatsAppButton.tsx` — Floating button
- `Sabores.tsx` — Product order links
- `Footer.tsx` — Contact link

---

## 🎨 Animation Patterns

### Scroll-triggered with useInView

```tsx
const ref = useRef<HTMLDivElement>(null);
const isInView = useInView(ref, { once: true });

<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6 }}
/>;
```

### Parallax with useScroll/useTransform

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

## 📄 License

This project is property of **Costa Sana**. All rights reserved.

---

## 👨‍💻 Developed with ❤️

**Technologies:** Astro + React + TypeScript + Framer Motion

**Design:** Glassmorphism + Motion Narrative

**Integration:** WhatsApp Business API

---

<div align="center">

### 🌿 Costa Sana — Artisanal Ginger Beverages

_From the earth to your table_

</div>
