# QWEN.md — Project Context for Costa Sana

## Project Overview

**Costa Sana** is a landing page for an artisanal ginger beverage company. The website showcases four varieties of natural ginger sodas with a modern glassmorphism design, motion narrative animations, and seamless WhatsApp integration for orders.

### Key Technologies

- **Framework:** Astro 5.17.1 with React integration
- **Language:** TypeScript (strict mode)
- **Animations:** Framer Motion
- **Styling:** Scoped CSS with glassmorphism effects
- **Module System:** ES Modules

### Architecture

```
/
├── public/                    # Static assets
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/                # Images and media
│   │   ├── cs-*.png          # Brand assets
│   │   ├── jengibre-*.png    # Product images
│   │   └── csfeed*.png       # Lifestyle/product photos
│   ├── components/            # React components with framer-motion + CSS Modules
│   │   ├── Navbar.tsx        # Responsive navigation
│   │   ├── Navbar.module.css # Navbar styles
│   │   ├── Hero.tsx          # Hero section with parallax
│   │   ├── Hero.module.css   # Hero styles
│   │   ├── Nosotros.tsx      # About/storytelling section
│   │   ├── Nosotros.module.css # Nosotros styles
│   │   ├── Sabores.tsx       # Product flavors showcase
│   │   ├── Sabores.module.css # Sabores styles
│   │   ├── WhatsAppButton.tsx # Floating CTA button
│   │   ├── WhatsAppButton.module.css # WhatsApp button styles
│   │   ├── Footer.tsx        # Site footer
│   │   └── Footer.module.css # Footer styles
│   ├── layouts/
│   │   └── MainLayout.astro  # Main layout with parallax bg
│   └── pages/
│       └── index.astro       # Landing page (single page app)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Building and Running

| Command             | Action                                              |
|---------------------|-----------------------------------------------------|
| `npm install`       | Install dependencies                                |
| `npm run dev`       | Start local dev server at `http://localhost:4321`   |
| `npm run build`     | Build production site to `./dist/`                  |
| `npm run preview`   | Preview production build locally                    |
| `npm run astro`     | Run Astro CLI commands                              |

## Design System

### Visual Style

- **Glassmorphism:** Frosted glass effect with backdrop blur
- **Motion Narrative:** Scroll-triggered animations using Framer Motion
- **Parallax Background:** Fixed background with floating shapes for depth
- **Responsive:** Mobile-first design with breakpoints at 480px, 768px, 968px

### Color Palette

```css
--primary-ginger: #f59e0b;     /* Golden ginger */
--primary-dark: #d97706;       /* Darker ginger */
--secondary-green: #10b981;    /* Natural green */
--glass-bg: rgba(255, 255, 255, 0.1);
--glass-border: rgba(255, 255, 255, 0.2);
```

### Typography

- **Headings:** Montserrat (weights: 600, 700, 800)
- **Body:** Poppins (weights: 300, 400, 500, 600)

### Styling Approach

- **CSS Modules:** All component styles use CSS Modules (`.module.css` files)
- **Import Pattern:** `import styles from "./Component.module.css"`
- **Usage:** Apply classes via `className={styles.className}`
- **Global Styles:** MainLayout.astro contains global CSS variables and parallax background styles

## Sections

### 1. Navigation (Navbar.tsx)
- Fixed position with scroll-aware transparency
- Active section indicator with spring animation
- Mobile hamburger menu with slide-in animation
- Smooth scroll to sections

### 2. Hero (Hero.tsx)
- Parallax scroll effect
- Floating product image with bobbing animation
- Gradient text and glassmorphism badges
- Dual CTA buttons

### 3. Nosotros/About (Nosotros.tsx)
- Brand storytelling
- Feature cards grid
- Photo collage with staggered animations
- Stats display in glass card

### 4. Sabores/Flavors (Sabores.tsx)
- Four product cards (Original, Cola, Roots, Clásica)
- Expandable cards with product details
- Intensity ratings and flavor notes
- Direct WhatsApp order links per product
- Pack degustación CTA

### 5. WhatsApp Button (WhatsAppButton.tsx)
- Floating action button
- Pulse animation ring
- Expandable text on hover
- Pre-filled message template

### 6. Footer (Footer.tsx)
- Brand info and navigation links
- Social media links (WhatsApp, Email, Instagram)
- Responsive grid layout

## Product Flavors

| Flavor | Description | Intensity |
|--------|-------------|-----------|
| Jengibre Original | Pure ginger flavor | ★★★★☆ |
| Jengibre Cola | Ginger + cola fusion | ★★★☆☆ |
| Jengibre Roots | Special roots recipe | ★★★★★ |
| Jengibre Clásica | Balanced classic | ★★☆☆☆ |

## Configuration Notes

### WhatsApp Integration
Replace the placeholder phone number in components:
- `WhatsAppButton.tsx`: Line with `phoneNumber = '5491100000000'`
- `Sabores.tsx`: WhatsApp order links
- `Footer.tsx`: Contact link

### Astro + React
React components use `client:load` directive for hydration:
```astro
<Navbar client:load />
```

### Framer Motion Patterns
Common animation patterns used:
```tsx
// Scroll-triggered with useInView
const isInView = useInView(ref, { once: true });

// Parallax with useScroll/useTransform
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

// Layout animations
<motion.div layoutId="activeNav" />
```

## Development Conventions

### Component Structure
1. Import statements (including CSS Module: `import styles from "./Component.module.css"`)
2. TypeScript interfaces/types
3. Component logic
4. JSX return with motion components

### CSS Modules Pattern
Each component has a corresponding `.module.css` file:
```tsx
import styles from "./Component.module.css";

// Usage in JSX
<div className={styles.container}>
  <button className={styles.button}>Click me</button>
</div>
```

### Naming Conventions
- Components: PascalCase (e.g., `WhatsAppButton.tsx`)
- CSS Modules: PascalCase (e.g., `WhatsAppButton.module.css`)
- Assets: kebab-case (e.g., `jengibre-sin-fondo.png`)
- CSS classes in modules: camelCase (e.g., `.heroSection`, `.cardGlow`)

### Responsive Breakpoints
```css
@media (max-width: 480px)  { /* Mobile small */ }
@media (max-width: 768px)  { /* Mobile large / Tablet */ }
@media (max-width: 968px)  { /* Desktop small */ }
```

## Current State

The landing page is complete with:
- ✅ Full glassmorphism design system
- ✅ Motion narrative with framer-motion
- ✅ Parallax background effects
- ✅ Responsive navigation
- ✅ 4 product showcase cards
- ✅ WhatsApp order integration
- ✅ Complete storytelling section
- ✅ Production-ready build

## Future Enhancements

Potential additions:
- Contact form with email integration
- Product nutrition facts modal
- Image optimization with Astro Image
- Multi-language support (ES/EN)
- Blog section for recipes/content
- E-commerce integration
