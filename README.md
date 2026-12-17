# 🌌 OrbitFolio

An interactive 3D developer portfolio built with **React**, **Three.js**, and **React Three Fiber**, where a solar system serves as the navigation experience. Instead of a traditional portfolio layout, visitors can explore different sections through animated planets in an immersive space environment.

## 🚀 Live Demo

🔗 **Live Website:** https://abhirup-space.vercel.app

## 📂 GitHub Repository

🔗 https://github.com/abhirup1707/OrbitFolio

---

## ✨ Features

- 🌞 Interactive solar system inspired portfolio
- 🪐 Animated planets with smooth orbital motion
- 🎯 Clickable planets for navigation
- 🌌 Immersive 3D space environment
- ⚡ Smooth animations and transitions
- 📱 Responsive design
- 🎨 Modern UI/UX
- 💡 Optimized performance using Vite

---

## 🛠️ Built With

- React
- Vite
- Three.js
- React Three Fiber
- @react-three/drei
- GSAP
- Framer Motion
- JavaScript
- HTML5
- CSS3

---

# 📸 Screenshots

## Home Page

![Home](images/home.png)

---


## Skills Planet

![Skills](images/skills.png)

---

## Projects Section

![Projects](images/projects.png)

---



# 📁 Folder Structure

```text
OrbitFolio/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── styles/
│
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/abhirup1707/OrbitFolio.git
```

Navigate into the project

```bash
cd OrbitFolio
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open your browser and visit

```
http://localhost:5173
```

---

# 💡 Project Idea

OrbitFolio transforms a traditional developer portfolio into an interactive 3D experience. Each planet represents a different section of the portfolio, allowing visitors to navigate through projects, skills, and personal information in a unique and engaging way.

The goal of this project was to combine creativity with modern web technologies while learning 3D rendering, animations, and interactive user experiences.

---

# 🔮 Future Improvements

- More interactive planet animations
- Background space music
- Dark/Light mode
- Mobile gesture controls
- Project preview popups
- Contact form integration

---

# 👨‍💻 Author

**Abhirup Chakrabarti**

GitHub: https://github.com/abhirup1707

LinkedIn: https://www.linkedin.com/in/abhirupchakrabarti/

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub. It helps others discover the project and supports my work.

Thank you for checking it out! 🚀

## Chat setup

Set GEMINI_API_KEY in your ignored .env file for local development and in Vercel environment variables for deployment. Use npm run dev or npm run preview locally. Deploy the repository including api/chat.js, since a static dist upload alone cannot serve chat. Remove the former VITE_GEMINI_API_KEY variable and rotate any previously published key. Apply request limits on /api/chat at the host to control public usage.
