# 🏛️ VIT Nexus — Student Clubs & Communities Portal (VIT Pune)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> A modern, responsive, full-featured **Student Clubs & Extracurricular Management Portal** built for **Vishwakarma Institute of Technology (VIT Pune)** using **100% pure Vanilla HTML5, CSS3, and JavaScript** with zero heavy external framework dependencies.

---

## 🌟 Overview & Highlights

**VIT Nexus** acts as the central digital ecosystem uniting **30+ student organizations, societies, and clubs** across Technical, Cultural, Sports, and Social domains at VIT Pune. It streamlines club discovery, simplifies membership recruitment with student verification, manages event registrations with live countdowns, and provides club leads with a real-time applicant management dashboard.

---

## 🚀 Key Features

### 1. 📢 Campus Pulse & Live Announcement Ticker
- Marquee ticker broadcasting real-time updates for flagship events (*Vishwa Conclave*, *RoboVITics Robocon Trials*, *GDSC AI Hackathon*, *Team Veloce Masterclass*).
- Dark & Light mode toggle with smooth CSS variable transitions.
- **5 Custom Neon Theme Accents**: *Cyan Electric*, *Emerald Tech*, *Cyber Violet*, *Gold Campus*, and *Crimson Conclave* (persisted in `localStorage`).

### 2. 🏛️ Interactive Clubs Directory & Deep-Dive Dossiers
- Categorized navigation across:
  - **💻 Technical & AI**: GDSC, MLSC, RoboVITics / TRF, Team Veloce Racing (Formula Student EV), CodeChef / GedIT, ACM Chapter, CyberSec Club.
  - **🎭 Cultural & Arts**: Vishwa Conclave, VIT Dance Society (Nirmiti), VIT Music Society (Raag), Theatre & Drama (Natya), Photography (Drishti), Debate Society.
  - **⚽ Sports & Adventure**: VIT Spartans Athletics, Sahyadri Explorers Trekking Club, Speed Cubing & Mind Sports, VIT E-Sports Guild.
  - **🤝 Social Outreach & Leadership**: Rotaract Club of VIT Pune, Entrepreneurship Development Cell (EDC), Youth Red Cross.
- **Instant Search Engine**: Real-time filtering by club name, domain keywords (AI, EV, Robotics, Dance, Music), or recruitment status (*"🟢 Recruiting Now"*, *"🟡 Events Active"*, *"🔒 Closed"*).
- **Club Detail Modal**: Complete dossier displaying Faculty Mentors, Student Presidents, Key Accolades, Open Roles, and a direct 1-click **"Join Club"** button.

### 3. 📝 Multi-Step Recruitment Application Wizard
- **Step 1: Academic Verification**: Full Name, PRN / Roll No, Official Email (`@vit.edu`), 10-digit Phone, Academic Year (FE/SE/TE/BE), and Department (CSAI, CSE, IT, E&TC, Mech, Chem).
- **Step 2: Club & Domain Preferences**: Optgroup selection for clubs, functional domains (Technical, UI/UX Design, Event Management, PR, Content Writing), and prior experience level.
- **Step 3: Motivation & Skills**: Statement of purpose with live character counter and portfolio / GitHub links.
- Client-side validation engine.
- Generates a downloadable/printable **Official Application Slip** with a unique tracking ID (`VIT-2026-XXXX`).
- Saves all applications in browser `localStorage`.

### 4. 📅 Live Events, Fests & Hackathon Hub
- Filterable upcoming events with live countdown timers (`⏰ In 19 Days`), venue details, and prize pool highlights.
- **1-Click Event Pass Generator**: Generates instant digital access passes for student attendees.

### 5. 🏆 Annual Campus Club Leaderboard & Podium
- Interactive 3D podium for **Rank #1 (RoboVITics — Gold)**, **Rank #2 (Vishwa Conclave — Silver)**, and **Rank #3 (Team Veloce — Bronze)**.
- Campus standings points table based on national hackathons, annual fest footfall, and community ratings.

### 6. ⭐ Event Feedback & Star Rating System
- Interactive 5-star rating selector, PRN verification, and instant dynamic update to the live community reviews feed.

### 7. 🛠️ Club Lead & Admin Management Drawer
- Slide-over Admin Management Portal accessible from the navigation bar.
- Live applicant counters (Total, Shortlisted, Pending Review).
- Search and filter applicants by name, PRN, or target club.
- **1-Click "Approve" / "Reject" Actions** with instant status badge updates.
- **Export to CSV**: 1-click download of all submitted student applications for offline records.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|---|---|---|
| **Structure** | **HTML5** | Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dialog>`, `<footer>`) |
| **Styling** | **CSS3 (Vanilla)** | Glassmorphism, CSS Custom Properties, Flexbox, CSS Grid, Keyframe Animations, `@media print` |
| **Interactivity** | **JavaScript (ES6+)** | DOM manipulation, Canvas Particle Engine, Debounced Search, Multi-Step Wizard, LocalStorage |
| **Typography** | **Google Fonts** | *Plus Jakarta Sans* (Body & Headings) & *Fira Code* (Data & Badges) |

---

## 📁 Directory Structure

```
WebDev---VIT-Pune-College-Club-Website/
├── index.html              # Main single-page web application
├── style.css               # Complete design system & responsive styling
├── script.js               # Interactive logic, search, wizard & admin portal
├── README.md               # Project documentation
└── Kedar.jpg               # Media asset
```

---

## ⚡ Quick Start / Local Setup

No build step or Node.js runtime required!

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ks1628050-eng/WebDev---VIT-Pune-College-Club-Website.git
   ```
2. **Navigate into the project directory:**
   ```bash
   cd WebDev---VIT-Pune-College-Club-Website
   ```
3. **Open the website:**
   - Double-click `index.html` to open in any web browser.
   - Or serve locally via Python:
     ```bash
     python -m http.server 3000
     ```
     Navigate to `http://localhost:3000`.

---

## 👥 Author & Institutional Affiliation

- **Institution:** Vishwakarma Institute of Technology (VIT Pune)
- **Department:** Computer Science & Artificial Intelligence (CSAI)
- **Developer:** Kedar Swami (Roll No. 27)
- **Official Contact:** `kedar.1251090306@vit.edu`

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
