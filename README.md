# Infotech Agency Frontend

A modern, high-performance IT and Tech Agency website frontend built with React and Vite. This project showcases a premium web presence with smooth animations, responsive design, and dynamic components.

## 🚀 Technologies Used

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Scroll Effects**: `react-intersection-observer`
- **Linting**: Oxlint

## 🌟 Key Features

- **Dynamic Animations**: Smooth scroll progress bar, custom cursor glow, and scroll-triggered section reveal animations.
- **Premium UI Components**: Includes Hero, Services, Portfolio, Testimonials, and Interactive CTA sections.
- **Responsive Design**: fully responsive and optimized for mobile, tablet, and desktop viewing.
- **Modern Styling**: Vanilla CSS with modern design aesthetics, glassmorphism effects, and CSS variables.

## 📁 Project Structure

```text
src/
├── components/          # Reusable UI components (Hero, Navbar, Footer, etc.)
│   ├── Hero.jsx & .css
│   ├── Services.jsx & .css
│   ├── Portfolio.jsx & .css
│   └── ...
├── App.jsx              # Main application layout and component composition
├── App.css              # Global application styles
├── index.css            # CSS variables and resets
└── main.jsx             # React entry point
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository and navigate to the frontend directory.
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build:
   ```bash
   npm run preview
   ```

## 📜 Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Bundles the app for production.
- `npm run lint`: Runs Oxlint to check for code issues.
- `npm run preview`: Previews the production build locally.
