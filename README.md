# NovaSaaS Landing Page

A highly professional, modern SaaS landing page built with React, Tailwind CSS v4, and Framer Motion. Featuring deep scroll animations, a responsive mobile-first grid, dark/light mode context, and sleek glassmorphism design.

## Features

- **Built with Vite & React 19**
- **Modern Styling**: Tailwind CSS v4.
- **Scroll Animations**: Framer Motion for revealing content, staggering lists, and advanced parallax.
- **Dark Mode**: Fully implemented Next.js-style `ThemeProvider` with localStorage support.
- **Accessible & Responsive**: Desktop, Tablet, and Mobile views.
- **Components**:
  - `Hero`: Parallax gradients, staggered entry
  - `Features`: Feature cards with hover states
  - `About`: Split layout with scroll-linked floating elements
  - `Services`: Pricing tier cards with highlighting
  - `Testimonials`: Grid with lucide-react icons
  - `Contact`: Floating visual + functional UI layout
  - `Navbar`: Sticky nav with backdrop-blur and mobile menu 

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

## Project Structure

- `src/components/layout` - Navbar and Footer
- `src/components/sections` - All main landing page sections
- `src/components/ui` - Reusable primitives (Buttons, Loading screen)
- `src/lib/utils.ts` - Tailwind class merger utility
- `src/index.css` - Global theme variables and CSS reset
