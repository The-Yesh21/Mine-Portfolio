# Yeshwanth V — Portfolio 2026

A high-performance, cinematic personal portfolio built at the intersection of software intelligence and modern web engineering. This project showcases the work of Yeshwanth V, a Full-Stack Developer and AI/ML Engineer.

## 🚀 Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/guide/start/overview) (Full-stack React with SSR)
- **UI Library**: React 19
- **Routing**: TanStack Router (File-based routing)
- **State & Data**: TanStack Query
- **Styling**: Tailwind CSS v4 + Framer Motion (for premium animations)
- **Components**: Radix UI + lucide-react
- **Deployment**: Configured for Cloudflare Workers (via Wrangler)
- **Runtime**: Bun (Optimized for development speed)

## ✨ Key Features

- **Cinematic Experience**: High-end animations and transitions using Framer Motion.
- **SSR (Server-Side Rendering)**: Fast initial load times and SEO optimization.
- **Mobile First**: Completely redesigned mobile navigation and responsive layouts.
- **Project Showcases**: Multi-modal project grid with live links and tech-stack highlights.
- **Modern Aesthetics**: Glassmorphism, grid backgrounds, and ambient glows for a "tech-forward" feel.
- **Interactive Cursor**: Custom cursor interaction for enhanced desktop browsing.

## 🛠️ Project Structure

```text
├── src/
│   ├── components/       # Reusable UI and section components
│   │   ├── sections/     # Main page sections (Hero, About, Projects, etc.)
│   │   └── ui/           # Radix-based primitive components
│   ├── data/             # Centralized portfolio data (projects, timeline, stack)
│   ├── routes/           # File-based routing (TanStack Router)
│   ├── styles.css        # Global styles and Tailwind v4 configuration
│   ├── server.ts         # SSR entry point
│   └── start.ts          # Client entry point
```

## 🏃 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (Recommended) or [Node.js](https://nodejs.org/)
- [NPM](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:8080`.

### Building for Production

Build the application for deployment:
```bash
npm run build
```

## 📝 License

This project is private and intended for personal portfolio use.
