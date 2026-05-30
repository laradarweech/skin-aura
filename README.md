# SkinAura

## Project Description

This project is a React single-page application built with Vite. It includes a responsive navigation layout and pages for Home, Tips, Products, About, and Contact. The application is designed to showcase beauty and skincare products, display informative tips, and provide a polished user interface with a header and footer.

Key features:
- React + Vite setup for fast development and production builds
- Client-side routing with `react-router-dom`
- Modular page structure including Home, Tips, Products, About, and Contact
- Custom styling using CSS files for each page
- Reusable `Navbar` and `Footer` components

## Setup Instructions

1. Clone the repository or copy the project folder to your local machine.
2. Open a terminal in the project root directory (`phase2`).
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local development URL shown in the terminal (usually `http://localhost:5173`).

6. To build the production bundle:

```bash
npm run build
```

7. To preview the production build:

```bash
npm run preview
```

## Screenshots of the UI

Add the following screenshot files to `public/images` and update the paths if needed.

![Home Page](public/images/home.png)

![Tips Page](public/images/tips.png)

![Products Page](public/images/products.png)

![About Page](public/images/about.png)

![Contact Page](public/images/contact.png)

> Note: Store screenshot image files in `public/images/` or adjust the paths if you place them elsewhere.

## Project Structure

- `src/App.jsx` — Main application component with routing
- `src/main.jsx` — React entry point
- `src/assets/Components` — Shared components: `Navbar`, `Footer`
- `src/assets/Pages` — Page components and CSS for each route
- `public/images` — Static image assets

## Dependencies

- `react`
- `react-dom`
- `react-router-dom`
- `vite`
- `eslint`

## Notes

This project is currently configured as a React + Vite starter app with custom page components and routing. You can extend it by adding product details, interactive features, form validation, or additional styling.
