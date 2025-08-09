# Alex - Portfolio Website

A stunning, modern portfolio website built with React, Vite, and Tailwind CSS. Features advanced animations, glassmorphism effects, and interactive elements.

## 🚀 Features

### ✨ Visual Effects
- **Particle Background System** - Interactive floating particles with mouse interaction
- **Custom Cursor** - Smooth, animated cursor with hover effects
- **Glassmorphism UI** - Modern glass-like components with backdrop blur
- **Scroll Progress Indicator** - Animated progress bar showing page scroll
- **Smooth Animations** - Page transitions and micro-interactions using Framer Motion

### 🎯 Sections
- **Hero Section** - Dynamic typing animation, floating elements, and call-to-actions
- **About Section** - Skills showcase, stats counter, and feature highlights
- **Portfolio Section** - Filterable project gallery with 3D hover effects
- **Contact Section** - Interactive contact form with validation and particle effects
- **Responsive Footer** - Social links and company information

### 🛠️ Technologies
- **React 19** - Latest React with concurrent features
- **Vite** - Lightning fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Advanced animations and transitions
- **React Type Animation** - Typing animation effects
- **Heroicons** - Beautiful SVG icons

## 🎨 Design Features

### Modern UI/UX
- **Dark Theme** - Sophisticated dark color scheme
- **Gradient Accents** - Beautiful blue gradient highlights
- **Glass Effects** - Transparent elements with backdrop blur
- **Hover Animations** - Interactive hover states on all clickable elements
- **Responsive Design** - Mobile-first approach, works on all devices

### Performance Optimized
- **Lazy Loading** - Components load as needed
- **Optimized Animations** - Reduced motion for accessibility
- **Fast Loading** - Minimal bundle size with code splitting
- **SEO Ready** - Meta tags and semantic HTML

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation
```bash
# Navigate to project directory
cd Portfolio-Website

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📱 Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎭 Components Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Main navigation with mobile menu
│   ├── Hero.jsx           # Hero section with animations
│   ├── About.jsx          # About section with skills
│   ├── Portfolio.jsx      # Project showcase
│   ├── Contact.jsx        # Contact form and info
│   ├── Footer.jsx         # Site footer
│   ├── ParticleBackground.jsx  # Interactive particles
│   ├── ScrollProgress.jsx      # Scroll indicator
│   └── CustomCursor.jsx        # Custom cursor
├── App.jsx                # Main app component
├── main.jsx              # App entry point
└── index.css             # Global styles and utilities
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```js
colors: {
  primary: {
    500: '#0ea5e9',  // Main blue
    600: '#0284c7',  // Darker blue
    // ... more shades
  }
}
```

### Animations
Animation timings and effects are in `src/index.css` and individual components.

## 📞 Contact Information
- **Email**: DigitalAlexG@gmail.com
- **Location**: Kelowna, BC Canada

## 🔧 Built With Love
This portfolio showcases modern web development practices and cutting-edge technologies to create an exceptional user experience.

---

**Tech Stack**: React + Vite + Tailwind CSS + Framer Motion  
**Status**: ✅ Production Ready  
**Server**: Running at http://localhost:5174/