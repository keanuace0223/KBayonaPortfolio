# Keanu Ace D. Bayona — Portfolio Website

A fully responsive, single-page portfolio website built with pure HTML, CSS, and vanilla JavaScript. Designed with a dark esports/tech aesthetic featuring glassmorphism, neon glow effects, and animated particles.

![Portfolio Preview](Assets/Keanu.png)

---

## 🚀 Features

- **Dark Esports Theme** — Electric violet (#6c63ff) and cyan (#00d4ff) accents on a near-black background
- **Glassmorphism Cards** — Frosted glass effect with `backdrop-filter: blur()`
- **Animated Particles** — Canvas-based floating particle background in the hero section
- **Typing Effect** — Auto-cycling role titles in the hero section
- **Scroll Reveal** — Elements animate into view as you scroll (IntersectionObserver)
- **Responsive Design** — Mobile-first with breakpoints at 480px, 768px, and 1024px
- **Sticky Navbar** — Active section highlighting and mobile hamburger menu
- **No Build Tools** — Pure HTML/CSS/JS, works out of the box

---

## 📁 Project Structure

```
/
├── index.html        ← Main HTML page
├── style.css         ← All styles (responsive + animations)
├── script.js         ← Vanilla JS (typing, particles, scroll)
├── README.md         ← This file
└── Assets/
    ├── Keanu.png     ← Portrait photo
    ├── BND.png       ← BND Pro League logo
    ├── JBL.png       ← JBL Philippines logo
    ├── SM.png        ← SM Camanava logo
    └── Teencare.png  ← Mindset and Life Skills Tutor Teen Care logo
```

---

## 🖼️ Asset Handling Notes

- **Keanu.png** — Displayed as the hero portrait and about section image.
- **BND.png**, **JBL.png**, **SM.png** — Displayed inside dark rounded glassmorphism cards with a subtle violet glow on hover.
- **Teencare.png** — Display inside a dark rounded glassmorphism card with a subtle violet glow on hover, consistent with the other timeline logo cards.

---

## 🌐 Deploy to GitHub Pages (Step-by-Step)

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** icon in the top right → **New repository**.
3. Name it something like `portfolio` (or `keanu-portfolio`).
4. Set it to **Public**.
5. **Do NOT** initialize with a README (you already have one).
6. Click **Create repository**.

### Step 2: Push Your Code to GitHub

Open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username and `portfolio` with your repo name.

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub.
2. Click **Settings** (gear icon tab).
3. In the left sidebar, click **Pages**.
4. Under **Source**, select **Deploy from a branch**.
5. Under **Branch**, select `main` and set the folder to `/ (root)`.
6. Click **Save**.

### Step 4: Access Your Live Site

After 1–2 minutes, your site will be live at:

```
https://YOUR_USERNAME.github.io/portfolio/
```

> GitHub will also show the live URL at the top of the **Pages** settings page.

---

## 🔄 Updating Your Site

After making changes, push updates to GitHub:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages will automatically redeploy within minutes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure & semantic markup |
| CSS3 | Styling, animations, glassmorphism |
| Vanilla JavaScript | Typing effect, particles, scroll reveals |
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Typography (Google Fonts) |
| [Font Awesome 6](https://fontawesome.com/) | Icons |

---

## 📝 License

© 2025 Keanu Ace D. Bayona. All rights reserved.
