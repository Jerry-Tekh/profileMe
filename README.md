# Kufree Ebebe — Premium Portfolio

A world-class software developer portfolio built with React, Framer Motion, and Vite.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Framer Motion | Animations |
| React Router DOM | Routing |
| React Icons | Icon library |
| Lenis | Smooth scrolling |
| React Intersection Observer | Scroll-triggered reveals |
| CSS Modules | Scoped styles |

## 📁 Project Structure

```
src/
├── animations/       # Framer Motion variants
├── assets/           # Static assets
├── components/
│   ├── layout/       # Navbar, Footer, Layout
│   ├── sections/     # Page sections (Hero, Skills, etc.)
│   └── ui/           # Reusable UI components
├── context/          # ThemeContext (dark/light mode)
├── data/             # All portfolio content (edit here!)
├── hooks/            # Custom React hooks
├── pages/            # Route-level pages
└── styles/           # Global CSS variables & base styles
```

## ✏️ Customisation

1. **Update your info** — edit `src/data/index.js` with your name, projects, experience, etc.
2. **Change colours** — edit CSS variables in `src/styles/globals.css`
3. **Add pages** — create a new page in `src/pages/` and add a route in `src/App.jsx`

## 🎨 Features

- ✅ Light / Dark mode with localStorage persistence
- ✅ Smooth scroll (Lenis)
- ✅ Page transitions (Framer Motion)
- ✅ Scroll-triggered reveal animations
- ✅ 3D card tilt effects
- ✅ Infinite skills marquee
- ✅ Project category filtering
- ✅ Expandable project cards
- ✅ Testimonials carousel
- ✅ Contact form with validation
- ✅ Fully responsive (mobile → ultrawide)
- ✅ SEO meta tags & structured data
- ✅ WCAG accessibility (keyboard nav, ARIA labels)
- ✅ Scroll progress indicator

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🔧 Environment

No `.env` required — this is a fully static site. To enable real form submissions, integrate with Formspree, EmailJS, or your own API in `src/pages/Contact.jsx`.
