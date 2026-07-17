# Dhivya Nishanthini S — Professional Portfolio Website

A premium, fully responsive personal portfolio for **Dhivya Nishanthini S**, showcasing expertise as a **UI/UX Designer** and **Full Stack Engineer**. Built with a modern, Figma-inspired glassmorphic visual system, custom animations, interactive backgrounds, a star-shaped glitter pointer trail, and dynamic Dark/Light theme modes.

---

## 📸 Portfolio Preview
![Portfolio Screenshot Placeholder](public/profile.jpg)
*Live preview of the main interface hero landing panel.*

---

## ✨ Features

- **Dark Mode & Light Mode Theme**: Complete manual switcher with automatic fallback to system preferences.
- **Glitter Trail Pointer**: Multi-colored, physics-based trailing star sparkles that follow cursor coordinates.
- **Interactive Starfield Canvas**: Dynamic HTML5 canvas particle field backdrop tracking mouse movements.
- **3D Card Tilting**: Smooth perspective rotations using card offsets (`TiltCard`).
- **Glow Tracking Cards**: Glassmorphic project cards tracking hover coordinates (`GlowCard`).
- **Infinite Marquee**: Looping competencies marquee bar.
- **Scroll Reveals**: Smooth element triggers (`ScrollReveal`) utilizing Framer Motion.
- **Magnetic Buttons**: CTAs that attract slightly towards the cursor.
- **Fully Responsive**: Optimized for desktop monitors, laptops, tablets, and mobile displays.

---

## 🚀 Tech Stack

- **Core**: [React](https://react.dev/) + [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion Frameworks**: [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/)
- **Scroll Physics**: [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
- **Icons**: [React Icons (Feather / Fi)](https://react-icons.github.io/react-icons/)

---

## 📁 Folder Structure

```text
dhivya-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions pages deploy config
├── public/
│   ├── favicon.svg          # Custom favicon file
│   ├── icons.svg            # Custom layout icons sheet
│   └── profile.jpg          # Profile picture asset
├── src/
│   ├── assets/              # Logo & static layouts
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, About, Skills, Case Studies, Projects, Contact, etc.
│   │   └── ui/              # AnimatedCursor, GlowCard, TiltCard, ScrollReveal, MagneticButton
│   ├── data/                # Internships, Projects, Certifications datasets
│   ├── hooks/               # useMouseGlow, useLenis custom hooks
│   ├── App.tsx              # Application layout root
│   ├── index.css            # Stylesheets and custom-variant overrides
│   └── main.tsx             # DOM bootstrap entry point
├── index.html               # Index template with SEO headers
├── netlify.toml             # Redirection schema configuration
├── package.json             # Build commands & dependencies
├── render.yaml              # Render blueprint setup
└── README.md                # Documentation guide
```

---

## 🛠️ Installation & Setup

Follow these steps to run the portfolio workspace locally:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### 2. Clone the Repository
```bash
git clone https://github.com/Dhivya-Nishanthini/potfolio.git
cd potfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Development Command
Run the hot-reloading development preview server:
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 📦 Production & Deployment

### 1. Production Build Command
Compile typescript and bundle optimized production assets into `dist/`:
```bash
npm run build
```

### 2. Deployment Steps

#### GitHub Pages (Actions Deploy)
- Push code to the `main` branch.
- The workflow configured in `.github/workflows/deploy.yml` will automatically build and publish to GitHub Pages.
- Ensure Pages source is configured to **GitHub Actions** under repository **Settings > Pages**.

#### Netlify
- Create a site from Git on **Netlify**.
- Set Build Command: `npm run build`
- Set Publish Directory: `dist`
- Redirection matches are handled by the [netlify.toml](netlify.toml) file.

#### Render
- Deploy as a **Static Site** on **Render**.
- Set Build Command: `npm run build`
- Set Publish Directory: `dist`
- Configured using [render.yaml](render.yaml).

---

## 📝 Publications & Research

Dhivya Nishanthini S is the lead author of the following IEEE publication:

- **IEEE Research Paper**: ["Real-Time Intrusion Detection in IoT Networks Using GNN and Transformer Models"](https://ieeexplore.ieee.org/document/11308629/)

---

## 📬 Contact Info

- **Name**: Dhivya Nishanthini S
- **Role**: UI/UX Designer & Full Stack Engineer
- **Email**: [dhivya90430@gmail.com](mailto:dhivya90430@gmail.com)
- **LinkedIn**: [Dhivya Nishanthini S](https://www.linkedin.com/in/dhivya-nishanthini-s-175a39375/)
- **GitHub**: [@Dhivya-Nishanthini](https://github.com/Dhivya-Nishanthini)
- **Resume**: [Google Drive Resume Document Link](https://drive.google.com/file/d/12iZV6HtHlt_W6uBz66NM9KWyZMVimJHt/view?usp=sharing)

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` or contact the author for permissions.
