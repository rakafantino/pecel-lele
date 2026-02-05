# Pecel Lele Landing Page & Menu App

A modern, high-energy React web application for a local "Pecel Lele" business. This project reimaginines Indonesian street food with a "Street Food Brutalist" aesthetic—bold colors, hard shadows, and high-contrast typography—built for speed and usability.

## 🚀 Features

- **Distinct "Brutalist" Design**: Custom "Street Food Brutalist" aesthetic using `Plus Jakarta Sans`, bold strokes, and a vibrant Red/Yellow/Green palette inspired by authentic banner art.
- **Interactive Menu**: A responsive menu grid (`/menu`) featuring:
  - **Lauk Goreng**: Main courses with authentic imagery (Pecel Lele, Ayam Penyet, etc.).
  - **Sambal & Extra**: Side dishes presented in clean card layouts.
  - **Minuman Segar**: Refreshing drinks with descriptions and consistent card styling.
- **Landing Page**: A conversion-focused home page (`/`) with:
  - Animated Hero section.
  - "Why Us" value propositions.
  - Infinite marquee testimonials ("Kata Tetangga").
- **Location Finder**: A dedicated page (`/lokasi`) with stylized map integration and operational hours.
- **Responsive Navigation**: Mobile-friendly sticky headers and verified accessible routing.

## 🛠 Tech Stack

- **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS Variables
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/) + Material Symbols (Google Fonts)
- **Assets**: Curated photography via Unsplash/LoremFlickr + Stitch-generated assets.

## 📦 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or pnpm

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/rakafantino/pecel-lele.git
    cd pecel-lele
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

    Open `http://localhost:5173` in your browser.

4.  **Build for Production**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx       # Main page wrapper with Navigation
│   ├── MenuCard.tsx     # Standardized card for all menu items
│   ├── MenuSection.tsx  # Grid layout for menu categories
│   └── ...
├── data/
│   └── mockData.ts      # Centralized data source for Menu & Contact info
├── pages/
│   ├── HomePage.tsx     # Landing Page (Marketing focus)
│   ├── MenuPage.tsx     # Full Menu Grid
│   └── LokasiPage.tsx   # Maps & Location details
├── App.tsx              # Route definitions
└── index.css            # Tailwind directives & Custom "Brutalist" styles
```

## 🎨 Design System

The design logic is documented in [DESIGN.md](./DESIGN.md). It focuses on:

- **Primary Color**: `#f20d0d` (Spicy Sambal Red)
- **Secondary Colors**: `#Facc15` (Banner Yellow), `#16a34a` (Fresh Green)
- **Typography**: `Plus Jakarta Sans` for a modern, geometric feel.
- **UI Patterns**: Round-Eight corners, Hard Shadows (`shadow-hard`), and Stroke Text.

## 🤝 Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

_Created by Raka Fantino_
