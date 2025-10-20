# CodeZap Landing Page

A sleek, developer-centric landing page built with React, Tailwind CSS, and Framer Motion.

## Features

- **Hero Section**: Eye-catching gradient background with circuit patterns, animated dashboard mockup, and CTAs
- **Features Section**: 4 feature cards with placeholder areas for animated GIFs
- **How It Works**: Clean 3-step timeline with animated progression
- **Pricing**: Free vs Premium comparison with Stripe integration mention
- **Testimonials**: Developer quotes with social proof metrics
- **Footer**: Navigation links, social media icons, and branding

## Tech Stack

- **React** (via Vite)
- **Tailwind CSS** - Custom configuration with dark blue and neon green theme
- **Framer Motion** - Smooth animations and transitions
- **Typography**: Inter (sans-serif) and Fira Code (monospace)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

### Colors
The theme uses custom colors defined in [tailwind.config.js](tailwind.config.js):
- `dark-blue`: #0a1628
- `neon-green`: #00ff88
- `dark-bg`: #000814

### Adding GIF Animations
Replace the placeholder areas in the Features section ([src/components/Features.jsx](src/components/Features.jsx)) with your actual animated GIFs demonstrating:
1. AI tagging in action
2. Smart search functionality
3. Code optimization suggestions
4. Sharing workflow

### Images
Add a real dashboard screenshot to replace the mockup in the Hero section ([src/components/Hero.jsx](src/components/Hero.jsx#L74-L141)).

## Deployment

This project can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Project Structure

```
CodeZap/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Pricing.jsx
│   │   ├── Testimonials.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   └── index.css
├── tailwind.config.js
└── package.json
```

## Performance

- All animations are optimized with Framer Motion
- Fully responsive design for mobile, tablet, and desktop
- Lazy loading with intersection observers for scroll animations

## License

Built for portfolio purposes.
