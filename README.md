# 3D Product Viewer Demo

A production-quality e-commerce product detail page featuring a fully interactive 3D shirt model.

## Features

- **Interactive 3D Viewer:** Built with React Three Fiber and Three.js.
- **Dynamic Customization:** Real-time color updates on the 3D model using Zustand state.
- **Responsive Design:** Split-pane layout optimized for both desktop and mobile.
- **Premium UI:** Modern aesthetics inspired by top-tier brands, utilizing Tailwind CSS and Framer Motion.
- **Performance Optimized:** Dynamic imports, lazy loading, and model preloading.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **3D Engine:** [Three.js](https://threejs.org/)
- **React 3D:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Helpers:** [@react-three/drei](https://github.com/pmndrs/drei)
- **State:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Project Architecture

```
src/
├── app/              # Next.js App Router pages and global styles
├── components/
│   ├── 3d/           # Three.js / R3F components (Canvas, Model, Controls)
│   └── product/      # E-commerce UI components (Selectors, Header, Actions)
├── hooks/            # Custom React hooks
├── lib/              # Shared utilities and configuration
├── store/            # Zustand global state management
└── types/            # TypeScript definitions
scripts/              # Build and setup scripts (model downloader)
public/
└── models/           # 3D assets (shirt.glb)
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Download the 3D model:
   ```bash
   node scripts/download-model.js
   ```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Performance Optimizations

1. **Dynamic Imports:** The 3D Canvas is dynamically imported with `ssr: false` to prevent hydration mismatches and reduce initial bundle size.
2. **Model Preloading:** Used `useGLTF.preload` to fetch the model asset early in the lifecycle.
3. **Memoization:** Components are structured to minimize re-renders during state updates.
4. **Compressed Assets:** The GLB model is loaded directly for efficient 3D rendering.

## Deployment

This project is ready to be deployed on [Vercel](https://vercel.com/new).

```bash
npm run build
```

## License

This project is for educational and demo purposes. The 3D model used is sourced from public repositories and is intended for non-commercial use.
- Model Source: [Adrian Hajdin (GitHub)](https://github.com/adrianhajdin/project_threejs_ai)
