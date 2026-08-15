# TECHFEST // THE NEXT DIMENSION
### *Asia's Largest Science & Technology Festival — IIT Bombay*

[![React](https://img.shields.io/badge/React-19.2-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.185-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![React Three Fiber](https://img.shields.io/badge/R3F-9.7-black?style=for-the-badge&logo=react)](https://docs.pmnd.rs/react-three-fiber)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

An award-winning, production-grade 3D interactive web universe built for **Techfest, IIT Bombay**. Designed with procedural WebGL geometries, continuous spline camera choreography, spatial procedural audio synthesis, and real-time raycasted interactivity.

---

## 🌟 The 9-Stage 3D Universe Journey

1. **Scene 01 — Entry Monolith**:
   - Crystalline particle cosmos with framing halo rings and a magnetic `[ ENTER THE FUTURE ]` launch sequence triggering a hyperspace camera warp.
2. **Scene 02 — The Techfest Core**:
   - Central energy reactor with 3 independent counter-rotating gimbal rings in IIT Bombay Gold & Electric Blue, inner plasma core, and 6 orbiting domain nodes (**AI, ROBOWARS, SPACE, CYBER, BIO, TECHCONNECT**).
3. **Scene 03 — Cyber Warp Corridor**:
   - 18 rotating hexagonal energy gates and high-speed streak particle physics transitioning the user through hyperspace.
4. **Scene 04 — Five Technology Worlds**:
   - **AI**: 3D synaptic neural network constellation reacting dynamically to cursor force fields.
   - **ROBOTICS**: Biomechanical robotic arm with kinetic servo joints and laser targeting reticle.
   - **SPACE**: Kepler planetary orbital system with star corona and ringed celestial bodies.
   - **CYBERSECURITY**: Rotating cryptographic cipher locks, hex firewall shield, and streaming matrix rain.
   - **INNOVATION**: Refracting quantum crystal spire with 14 orbiting levitating shards.
   - Includes an interactive **World Inspector Drawer** with live telemetry specs and compute simulation trigger.
5. **Scene 05 — 3D Event Explorer**:
   - Interactive 3D podiums for **HackAI**, **International Robowars (60kg class)**, **IIT Bombay Masterclasses**, **TechConnect Expo**, and **World Leadership Summit** with a built-in team registration simulator.
6. **Scene 06 — 3D Timeline Tunnel**:
   - Spanning from **1998** (Foundation at Powai) to **2015** (UNESCO & UNICEF Patronage) to **2026** (**THE NEXT DIMENSION**, INR 60L+ Prize Pool).
7. **Scene 07 — Interactive Quantum Particle Field**:
   - GPU-friendly particle field featuring cursor proximity repulsion physics and harmonic wave vortices.
8. **Scene 08 — Future Abstract Metropolis**:
   - 70 procedural skyscraper towers with glowing wireframe edges, rooftop laser beacons, skyway traffic beams, and floating monolithic typography (**CREATE**, **EXPLORE**, **COMPETE**, **DISCOVER**, **BUILD**).
9. **Scene 09 — Cosmic Climax & Pass Minting**:
   - Grand pullout revealing the monolithic dual-ring Techfest 2026 emblem, live event countdown, and a **Holographic VIP Delegate Pass Generator** with QR code and confetti celebration.

---

## 🚀 Key Features

- **Procedural 3D WebGL**: Built with procedural geometries, custom materials, and zero heavy external model downloads for instant loading.
- **Continuous Camera Spline**: Smooth interpolation across 9 dimensions driven by scroll wheel, touch swipe, or instant navigation.
- **Spatial Audio Synthesizer**: Web Audio API procedural sound engine generating futuristic interface blips, warp sweeps, and sector hums (Default OFF with toggle in HUD).
- **Command Palette (`Ctrl + K` / `Cmd + K`)**: Quick search and instant teleportation to any sector or world.
- **IIT Bombay Brand Identity**: Authentic IIT Bombay Royal Navy (`#003366`), Academic Gold (`#f59e0b`), and Electric Cyan (`#00f3ff`) color theme.
- **ACES Filmic Tone Mapping**: Crystal clear visual contrast and razor-sharp legibility.
- **Mobile Responsive**: Adaptive pixel ratio, touch navigation, and performance mode toggles (`HIGH` / `MEDIUM` / `LOW`).

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| **`Ctrl + K` / `Cmd + K`** | Open Futuristic Command Console |
| **`M`** | Toggle Spatial Audio On/Off |
| **`↓` / `Page Down`** | Move Forward Through Dimensions |
| **`↑` / `Page Up`** | Move Backward Through Dimensions |
| **`Esc`** | Close Modals / Return to Experience |

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: React 19 + TypeScript + Vite 8
- **3D Engine**: Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`
- **Styling**: Tailwind CSS v4 + Custom Glassmorphism Tokens
- **Icons**: Lucide React
- **Audio**: Native Web Audio API Synthesizer
- **Effects**: Canvas Confetti

---

## 💻 Local Setup & Development

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd techfest-next-dimension
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📂 Project Architecture

```
techfest-next-dimension/
├── src/
│   ├── audio/
│   │   └── soundFx.ts              # Procedural Web Audio API sound synthesizer
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── TechfestCanvas.tsx   # Master 3D Canvas with ACES tone mapping
│   │   │   ├── CameraController.tsx # Continuous 9-stage spline camera & parallax
│   │   │   ├── LightingEnvironment.tsx # Dynamic volumetric lighting (IITB Gold & Blue)
│   │   │   ├── BackgroundCosmos.tsx # 4,500+ procedural starfield & floor cyber grid
│   │   │   └── scenes/
│   │   │       ├── Scene01Entry.tsx     # Framing particle halo & crystalline core
│   │   │       ├── Scene02Core.tsx      # The Core: 3-layer gyroscopes & 6 domain nodes
│   │   │       ├── Scene03Corridor.tsx  # Hyperspace tunnel with 18 hexagonal gates
│   │   │       ├── Scene04Worlds.tsx    # 5 Tech Worlds (AI, Robowars, Space, Cyber, Innovation)
│   │   │       ├── Scene05Events.tsx    # 3D Event Explorer podiums
│   │   │       ├── Scene06Timeline.tsx  # 3D Time Tunnel (1998 -> 2026 -> Beyond)
│   │   │       ├── Scene07ParticleField.tsx # GPU cursor-reactive repulsion particles
│   │   │       ├── Scene08FutureCity.tsx    # 70 procedural skyline towers & floating words
│   │   │       └── Scene09Reveal.tsx        # Cosmic pullout with golden Techfest emblem
│   │   └── ui/
│   │       ├── FuturisticHUD.tsx       # Minimalist sci-fi HUD
│   │       ├── TechfestLogo.tsx        # Official Techfest IIT Bombay brand logo
│   │       ├── TopNav.tsx              # Glassmorphic top navigation with instant warps
│   │       ├── ScrollProgressTrack.tsx # Vertical sector progress rail
│   │       ├── EntryOverlay.tsx        # Clean, high-contrast entry landing screen
│   │       ├── WorldInspectorPanel.tsx # Interactive domain drawer & quantum simulator
│   │       ├── EventDetailsModal.tsx   # Event details, prize pools & team registration
│   │       ├── CommandPalette.tsx      # Ctrl+K search & teleport interface
│   │       ├── PassClaimModal.tsx      # Holographic VIP Pass generator & confetti
│   │       ├── RevealOverlay.tsx       # Climax countdown, statistics & CTAs
│   │       └── CustomCursor.tsx        # Custom interactive reticle cursor
│   ├── context/
│   │   └── ExperienceContext.tsx   # Central state orchestrator (Camera, Audio, Perf)
│   ├── data/
│   │   └── techfestData.ts         # Rich dataset for Worlds, Events, and Timeline
│   ├── types/
│   │   └── index.ts                # Strict TypeScript definitions
│   ├── App.tsx                     # Master layout & cyber scanlines
│   └── index.css                   # Custom typography, glassmorphism & glow tokens
```

---

## 🏛️ About Techfest, IIT Bombay

**Techfest** is the annual science and technology festival of the **Indian Institute of Technology Bombay**. Established in 1998, it has grown to become **Asia's Largest Science & Technology Festival**, with an annual footfall exceeding 175,000 participants from across 35+ countries, under the patronage of **UNESCO**, **UNICEF**, and **Make in India**.

---

## 📄 License

MIT License. Designed and engineered for the Techfest 2026 Web Development Challenge.
