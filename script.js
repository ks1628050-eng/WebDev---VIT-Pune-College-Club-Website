/**
 * ============================================================================
 * VIT NEXUS — STUDENT CLUBS & COMMUNITIES WEB PORTAL (VIT PUNE)
 * Vanilla JavaScript ES6+: Club Directory, Search Engine, Multi-Step Wizard,
 * Event Tickets, Admin Applicant Hub, Feedback Ratings & LocalStorage Persistence.
 * ============================================================================
 */

/* --------------------------------------------------------------------------
   1. Data Stores: Clubs & Events
   -------------------------------------------------------------------------- */
const clubsData = [
    // Technical & Innovation
    {
        id: "gdsc-vit",
        name: "Google Developer Student Club (GDSC)",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "🌐",
        bannerClass: "banner-tech",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Google-backed developer community building real-world solutions for UN Sustainable Development Goals.",
        members: 420,
        eventsCount: 14,
        facultyMentor: "Dr. S. R. Shinde (Dept. of Computer Engineering)",
        lead: "Aarav Sharma (President, BE CSE)",
        tags: ["AI/ML", "Web Dev", "Cloud", "Android", "Hackathons"],
        mission: "To bridge the gap between theory and industry practice by empowering students with developer tools and peer-to-peer workshops.",
        achievements: ["Top 100 Global in Google Solution Challenge", "Organized 36-hr HackVIT with 600+ participants"],
        recruitmentRoles: ["Core Technical Team", "AI/ML Track Lead", "UI/UX Designer", "Event Coordinator"]
    },
    {
        id: "mlsc-vit",
        name: "Microsoft Learn Student Club (MLSC)",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "⚡",
        bannerClass: "banner-tech",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Dedicated to Azure cloud computing, generative AI models, DevOps pipelines, and Microsoft Imagine Cup mentorship.",
        members: 380,
        eventsCount: 12,
        facultyMentor: "Prof. P. V. Kulkarni (Dept. of IT)",
        lead: "Rhea Deshmukh (Lead, TE CSAI)",
        tags: ["Azure", "Generative AI", "DevOps", "Python", "Workshops"],
        mission: "Fostering technological excellence and cloud architecture mastery among passionate engineers.",
        achievements: ["National Imagine Cup Semifinalists", "Over 1,200 students certified in Azure Fundamentals"],
        recruitmentRoles: ["Cloud Lead", "Web Developer", "Content & PR", "Outreach Lead"]
    },
    {
        id: "robovitics",
        name: "RoboVITics / The Robotics Forum (TRF)",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "🤖",
        bannerClass: "banner-tech",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "VIT Pune's flagship robotics team competing in ABU Robocon, Autonomous Rover Challenges, and Drone leagues.",
        members: 510,
        eventsCount: 18,
        facultyMentor: "Dr. G. N. Kotwal (Dept. of Mechanical & Robotics)",
        lead: "Varun Patil (Captain, BE Mech)",
        tags: ["ABU Robocon", "Autonomous Rovers", "ROS2", "CAD", "Embedded"],
        mission: "Engineering world-class autonomous robotics systems through cross-disciplinary hardware, firmware, and AI synergy.",
        achievements: ["National Finalist at ABU Robocon India", "Best Mechanical Design Award at IIT Bombay Techfest"],
        recruitmentRoles: ["Embedded Firmware (C++)", "Computer Vision (ROS)", "Mechanical CAD / SolidWorks", "Sponsorship Lead"]
    },
    {
        id: "veloce-racing",
        name: "Team Veloce Racing (Formula Student)",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "🏎️",
        bannerClass: "banner-tech",
        status: "events",
        statusText: "🟡 Events Active",
        shortDesc: "Design, fabricate, and race high-performance Formula Student Electric Vehicles (FSEV) on national racetracks.",
        members: 350,
        eventsCount: 8,
        facultyMentor: "Prof. M. B. Chaudhari (Mechanical Dept.)",
        lead: "Aditya Nair (Team Principal, BE Mech)",
        tags: ["Formula Student", "EV Powertrain", "Telemetry", "Aerodynamics"],
        mission: "Pushing the boundaries of automotive engineering and clean electric mobility at Buddh International Circuit.",
        achievements: ["Overall 3rd Place at Formula Bharat Electric", "1st in Engineering Design Evaluation"],
        recruitmentRoles: ["Battery Management Systems", "Chassis Design", "Telemetry & DAQ", "Finance & PR"]
    },
    {
        id: "codechef-gedit",
        name: "CodeChef / GedIT Coding Society",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "💻",
        bannerClass: "banner-tech",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Nurturing top-tier competitive programmers, algorithm specialists, and ICPC regional contenders.",
        members: 490,
        eventsCount: 22,
        facultyMentor: "Prof. K. A. Joshi (Computer Dept.)",
        lead: "Kedar Swami (Core Lead, CSAI)",
        tags: ["Competitive Coding", "DSA", "ICPC", "Codeforces", "LeetCode"],
        mission: "Elevating problem-solving skills, algorithmic efficiency, and coding interview preparation across all branches.",
        achievements: ["5 Teams qualified for ICPC Regional Amritapuri", "Organized Bi-weekly AlgoWars with 400+ participants"],
        recruitmentRoles: ["Problem Setter", "DSA Mentor", "Contest Moderator", "Webmaster"]
    },
    {
        id: "acm-vit",
        name: "ACM Student Chapter",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "📜",
        bannerClass: "banner-tech",
        status: "events",
        statusText: "🟡 Events Active",
        shortDesc: "Premier scientific and educational computing society fostering research, systems engineering, and tech symposiums.",
        members: 310,
        eventsCount: 9,
        facultyMentor: "Dr. V. M. Mane (Computer Dept.)",
        lead: "Pooja Hegde (Chair, BE IT)",
        tags: ["Research Papers", "Systems", "Open Source", "Symposiums"],
        mission: "Advancing computing as a science and a profession through research publications and technical conclaves.",
        achievements: ["Best ACM Student Chapter in Pune Region", "10+ Research Papers published in IEEE/ACM"],
        recruitmentRoles: ["Research Track Member", "Editorial Team", "Event Manager"]
    },
    {
        id: "cybersec-club",
        name: "CyberSec & Infosec Club",
        category: "technical",
        categoryLabel: "Technical & AI",
        icon: "🛡️",
        bannerClass: "banner-tech",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Hands-on cybersecurity warfare, Capture The Flag (CTF) challenges, ethical hacking, and digital forensics.",
        members: 280,
        eventsCount: 11,
        facultyMentor: "Prof. D. B. Jadhav (IT Dept.)",
        lead: "Nikhil Kulkarni (Lead, TE CSE)",
        tags: ["CTF", "Ethical Hacking", "Cryptography", "Network Defense"],
        mission: "Educating students on defensive and offensive security architectures to safeguard the digital frontier.",
        achievements: ["Top 10 in National InCTF", "Conducted Campus Bug Bounty Program"],
        recruitmentRoles: ["Web Exploitation Lead", "Reverse Engineering", "Digital Forensics"]
    },

    // Cultural & Arts Clubs
    {
        id: "vishwa-conclave",
        name: "Vishwa Conclave",
        category: "cultural",
        categoryLabel: "Cultural & Arts",
        icon: "🎭",
        bannerClass: "banner-cultural",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "VIT Pune's flagship annual cultural extravaganza, youth summit, and multi-disciplinary artistic conclave.",
        members: 650,
        eventsCount: 25,
        facultyMentor: "Dr. C. M. Mahajan (Dean Student Affairs)",
        lead: "Shruti Kulkarni (Cultural Secretary, BE)",
        tags: ["Cultural Fest", "Youth Summit", "Artistic Showcase", "Celebrity Nights"],
        mission: "Uniting diverse talents, celebrating Indian cultural heritage, and hosting Maharashtra's most vibrant college fest.",
        achievements: ["Footfall of 15,000+ students across 40 colleges", "Hosted national celebrities & renowned artists"],
        recruitmentRoles: ["Stage & Production Team", "Hospitality & VIP PR", "Creative Decor", "Marketing & Media"]
    },
    {
        id: "vit-dance",
        name: "VIT Dance Society (Nirmiti)",
        category: "cultural",
        categoryLabel: "Cultural & Arts",
        icon: "💃",
        bannerClass: "banner-cultural",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Classical, Contemporary, Hip-hop, and Bollywood dance fusion team representing VIT in Firodiya and Mood Indigo.",
        members: 240,
        eventsCount: 10,
        facultyMentor: "Prof. S. S. Bhalerao",
        lead: "Rohan Gaikwad (Choreographer, TE)",
        tags: ["Classical", "Hip-hop", "Firodiya Karandak", "Mood Indigo"],
        mission: "Expressing dynamic human emotion through rhythm, synchronized choreography, and thematic storytelling.",
        achievements: ["1st Prize at Firodiya Karandak Dance Section", "Podium finish at Sympulse"],
        recruitmentRoles: ["Dancers (All Styles)", "Choreography Team", "Costume & Props"]
    },
    {
        id: "vit-music",
        name: "VIT Music Society (Raag)",
        category: "cultural",
        categoryLabel: "Cultural & Arts",
        icon: "🎵",
        bannerClass: "banner-cultural",
        status: "events",
        statusText: "🟡 Events Active",
        shortDesc: "The campus band & classical choir. Live concerts, acoustic cafe jams, and inter-college battle of the bands.",
        members: 210,
        eventsCount: 12,
        facultyMentor: "Prof. R. T. Patil",
        lead: "Manav Mehta (Band Lead, TE)",
        tags: ["Band", "Vocals", "Instruments", "Acoustic Jams", "Battle of Bands"],
        mission: "Cultivating musical soul, instrumental mastery, and vibrant live stage experiences across genres.",
        achievements: ["Best Rock Band at COEP Zest", "Annual Melody Night with 2,000+ live spectators"],
        recruitmentRoles: ["Vocalists (Classical/Western)", "Guitarists/Drummers", "Sound Engineering"]
    },
    {
        id: "theatre-drama",
        name: "Theatre & Drama Club (Natya)",
        category: "cultural",
        categoryLabel: "Cultural & Arts",
        icon: "🎬",
        bannerClass: "banner-cultural",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Street plays (Nukkad Natak), one-act plays, Purushottam Karandak productions, and scriptwriting workshops.",
        members: 190,
        eventsCount: 8,
        facultyMentor: "Dr. K. G. Sane",
        lead: "Akash Shinde (Director, BE)",
        tags: ["Purushottam", "Nukkad Natak", "One-Act Plays", "Scriptwriting"],
        mission: "Delivering thought-provoking theatre productions that reflect contemporary social issues and classic drama.",
        achievements: ["Consolation Prize at Purushottam Karandak", "State-level Street Play Champions"],
        recruitmentRoles: ["Actors & Actresses", "Scriptwriters", "Backstage & Lighting"]
    },
    {
        id: "photography-film",
        name: "Photography & Film Club (Drishti)",
        category: "cultural",
        categoryLabel: "Cultural & Arts",
        icon: "📷",
        bannerClass: "banner-cultural",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Capturing the essence of campus life, cinematography workshops, photo exhibitions, and short film productions.",
        members: 260,
        eventsCount: 15,
        facultyMentor: "Prof. S. P. Deshpande",
        lead: "Yash Vardhan (Lead, TE)",
        tags: ["Photography", "Cinematography", "Photo Walks", "Video Editing"],
        mission: "Preserving memories through artistic lenses, cinematic storytelling, and visual media craft.",
        achievements: ["Official Media Partner for all VIT Pune Fests", "Short Film selected in Pune International Film Festival"],
        recruitmentRoles: ["Photographers", "Cinematographers", "Premiere Pro/DaVinci Editors"]
    },

    // Sports & Adventure Clubs
    {
        id: "vit-spartans",
        name: "VIT Spartans Sports & Athletics",
        category: "sports",
        categoryLabel: "Sports & Fitness",
        icon: "🏆",
        bannerClass: "banner-sports",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Cricket, Football, Basketball, Volleyball, Badminton, and Table Tennis university teams and annual leagues.",
        members: 580,
        eventsCount: 16,
        facultyMentor: "Dr. A. S. More (Physical Director)",
        lead: "Omkar Bhosale (Sports Secretary, BE)",
        tags: ["Cricket", "Football", "Basketball", "Athletics", "Tournaments"],
        mission: "Fostering athletic discipline, teamwork, stamina, and competitive sportsmanship on the field.",
        achievements: ["SPPU Inter-Collegiate Cricket Champions", "Zest Football Tournament Winners"],
        recruitmentRoles: ["Team Players (All Sports)", "Sports Management", "Referee / Scorer"]
    },
    {
        id: "trekking-club",
        name: "Sahyadri Explorers Trekking Club",
        category: "sports",
        categoryLabel: "Sports & Fitness",
        icon: "⛰️",
        bannerClass: "banner-sports",
        status: "events",
        statusText: "🟡 Events Active",
        shortDesc: "Weekend Sahyadri fort treks, outdoor survival camps, rappelling, night expeditions, and eco-conservation.",
        members: 340,
        eventsCount: 14,
        facultyMentor: "Prof. N. K. Joshi",
        lead: "Chinmay Kadam (Trek Leader, TE)",
        tags: ["Fort Treks", "Sahyadri", "Rappelling", "Eco-Drives", "Camping"],
        mission: "Exploring the historical peaks of Maharashtra while instilling resilience and environmental responsibility.",
        achievements: ["Organized 20+ safe high-altitude treks", "Cleaned 500kg waste from Rajgad and Harishchandragad"],
        recruitmentRoles: ["Trek Lead Coordinators", "First-Aid Specialists", "Logistics Team"]
    },
    {
        id: "speed-cubing",
        name: "Speed Cubing & Mind Sports Club",
        category: "sports",
        categoryLabel: "Sports & Fitness",
        icon: "🎲",
        bannerClass: "banner-sports",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "World Cube Association (WCA) recognized speed-cubing, Chess leagues, and algorithmic puzzle championships.",
        members: 170,
        eventsCount: 9,
        facultyMentor: "Prof. P. R. Vaidya",
        lead: "Sahil Agrawal (WCA Speedcuber, SE)",
        tags: ["Rubik's Cube", "Chess", "Speed Solving", "WCA Tournaments"],
        mission: "Enhancing spatial memory, pattern recognition, and rapid problem-solving through mind sports.",
        achievements: ["Hosted VIT Cube Open with 150+ competitors", "Multiple sub-8 second 3x3 solvers"],
        recruitmentRoles: ["Cubing Coaches", "Chess Coordinators", "Event Arbiters"]
    },
    {
        id: "esports-guild",
        name: "VIT E-Sports & Gaming Guild",
        category: "sports",
        categoryLabel: "Sports & Fitness",
        icon: "🎮",
        bannerClass: "banner-sports",
        status: "events",
        statusText: "🟡 Events Active",
        shortDesc: "Competitive gaming leagues: Valorant, BGMI, FIFA, Rocket League, and LAN tournaments with live casting.",
        members: 410,
        eventsCount: 10,
        facultyMentor: "Prof. A. V. Kulkarni",
        lead: "Devansh Roy (Lead Caster, TE)",
        tags: ["Valorant", "BGMI", "FIFA", "LAN Tournament", "Casting"],
        mission: "Building collegiate esports excellence, strategic communication, and tournament production.",
        achievements: ["Top 4 in Red Bull Campus Clutch India", "Organized 128-team Valorant Invitational"],
        recruitmentRoles: ["Roster Players", "Live Shoutcasters", "Stream Production Lead"]
    },

    // Social Outreach & Leadership
    {
        id: "rotaract-vit",
        name: "Rotaract Club of VIT Pune",
        category: "social",
        categoryLabel: "Social & Leadership",
        icon: "🤝",
        bannerClass: "banner-social",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Youth wing of Rotary International. Mega blood donation camps, education drives, and community empowerment.",
        members: 520,
        eventsCount: 20,
        facultyMentor: "Prof. M. S. Deshmukh",
        lead: "Sneha Gokhale (President, TE)",
        tags: ["Blood Donation", "NGO Visits", "Community Service", "Leadership"],
        mission: "Fellowship through community service, creating tangible social impact for underprivileged sectors.",
        achievements: ["Collected 1,200+ blood bags in annual campus drive", "Adopted Zilla Parishad school for STEM training"],
        recruitmentRoles: ["Community Service Lead", "Professional Development", "Club Editor"]
    },
    {
        id: "edc-ecell",
        name: "Entrepreneurship Development Cell (EDC)",
        category: "social",
        categoryLabel: "Social & Leadership",
        icon: "💡",
        bannerClass: "banner-social",
        status: "recruiting",
        statusText: "🟢 Recruiting Now",
        shortDesc: "Incubating student startups, Angel investor pitch summits (E-Summit), founder fireside chats, and seed grants.",
        members: 360,
        eventsCount: 12,
        facultyMentor: "Dr. P. J. Kulkarni (Dean Incubation)",
        lead: "Rohan Khurana (Head E-Cell, BE)",
        tags: ["Startups", "E-Summit", "Pitching", "Venture Capital", "Incubation"],
        mission: "Igniting the entrepreneurial spirit and assisting student founders in transitioning from idea to funded venture.",
        achievements: ["VIT Startups raised over ₹1.2 Cr in pre-seed funding", "Annual E-Summit hosted 50+ VCs and founders"],
        recruitmentRoles: ["Startup Analyst", "Corporate Relations", "Event Curator"]
    },
    {
        id: "youth-red-cross",
        name: "Youth Red Cross (YRC)",
        category: "social",
        categoryLabel: "Social & Leadership",
        icon: "🩺",
        bannerClass: "banner-social",
        status: "closed",
        statusText: "🔒 Membership Closed",
        shortDesc: "Disaster management training, First Aid certifications, health awareness workshops, and relief mobilization.",
        members: 220,
        eventsCount: 8,
        facultyMentor: "Prof. S. R. Joshi",
        lead: "Pratik Mane (Coordinator, TE)",
        tags: ["First Aid", "Disaster Relief", "Health Camps", "Emergency"],
        mission: "Equipping youth with life-saving emergency medical response skills and humanitarian compassion.",
        achievements: ["Trained 600+ students in CPR & First Aid", "Flood relief camp in Kolhapur"],
        recruitmentRoles: ["Health Volunteers", "Logistics Coordinator"]
    }
];

const eventsData = [
    {
        id: "ev-1",
        title: "Vishwa Conclave 2026 Opening Night & Cultural Fest",
        host: "Vishwa Conclave Cultural Board",
        category: "cultural",
        categoryLabel: "Cultural Fest",
        date: "October 14 - 16, 2026",
        time: "5:00 PM onwards",
        venue: "VIT Pune Main Campus Ground & Auditorium",
        prize: "₹3,50,000 Total Prizes",
        countdownDays: 45,
        desc: "Maharashtra's premier collegiate youth conclave featuring celebrity musical concerts, classical dance fusions, street plays, and art galleries."
    },
    {
        id: "ev-2",
        title: "RoboVITics Autonomous Rover & Drone Hackathon",
        host: "RoboVITics / The Robotics Forum (TRF)",
        category: "hackathons",
        categoryLabel: "Hackathon & Tech",
        date: "September 19 - 20, 2026",
        time: "9:00 AM (36 Hours Non-Stop)",
        venue: "Robotics & Automation Lab (Room 3201)",
        prize: "₹1,00,000 + Internship Offers",
        countdownDays: 19,
        desc: "Design and program autonomous ROS2 rovers to navigate terrain obstacles and test drone computer vision navigation pipelines."
    },
    {
        id: "ev-3",
        title: "GDSC Annual AI Solution Challenge Hackathon",
        host: "Google Developer Student Club",
        category: "hackathons",
        categoryLabel: "Hackathon & Tech",
        date: "September 27 - 28, 2026",
        time: "10:00 AM (24 Hours)",
        venue: "Virtual & Computer Dept Lab 1",
        prize: "₹1,50,000 + Google Cloud Credits",
        countdownDays: 27,
        desc: "Build innovative AI/ML applications addressing UN Sustainable Development Goals using Google Cloud, TensorFlow, and Gemini APIs."
    },
    {
        id: "ev-4",
        title: "Team Veloce Electric Powertrain & Telemetry Masterclass",
        host: "Team Veloce Racing (FSEV)",
        category: "workshops",
        categoryLabel: "Workshop",
        date: "September 12, 2026",
        time: "2:00 PM - 6:00 PM",
        venue: "Mechanical Dept Auditorium",
        prize: "Official Team Certificate",
        countdownDays: 12,
        desc: "In-depth engineering workshop on lithium battery management systems, inverter design, and vehicle dynamics telemetry."
    },
    {
        id: "ev-5",
        title: "VIT Spartans Inter-Branch Champions Trophy (Cricket & Football)",
        host: "VIT Spartans Sports Club",
        category: "sports",
        categoryLabel: "Sports League",
        date: "October 02 - 08, 2026",
        time: "8:00 AM Daily",
        venue: "VIT Sports Ground & Turf",
        prize: "Trophies + Medals",
        countdownDays: 32,
        desc: "Annual inter-department sports tournament pitting CSAI, CSE, IT, E&TC, Mechanical, and Chemical teams for the campus trophy."
    }
];

/* --------------------------------------------------------------------------
   2. DOM Initialization
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initAnnouncements();
    initTheme();
    initScrollAndNav();
    initHeroCarousel();
    renderClubs(clubsData);
    renderEvents(eventsData);
    initDirectoryFiltersAndSearch();
    initMultiStepWizard();
    initModals();
    initFeedbackForm();
    initAdminDrawer();
    updateApplicantCounts();
});

/* --------------------------------------------------------------------------
   3. Interactive Particle Canvas Background
   -------------------------------------------------------------------------- */
function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const count = Math.min(Math.floor(window.innerWidth / 22), 55);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < count; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < 110) {
                    ctx.strokeStyle = `rgba(6, 182, 212, ${0.2 * (1 - dist / 110)})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* --------------------------------------------------------------------------
   4. Announcements & Theme
   -------------------------------------------------------------------------- */
function initAnnouncements() {
    const closeBtn = document.getElementById('closeTicker');
    const ticker = document.getElementById('tickerBar');
    if (closeBtn && ticker) {
        closeBtn.addEventListener('click', () => {
            ticker.style.display = 'none';
        });
    }
}

function initTheme() {
    const root = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');
    const accentToggle = document.getElementById('accentToggle');
    const accentMenu = document.getElementById('accentMenu');
    const accentOpts = document.querySelectorAll('.accent-opt');

    const savedTheme = localStorage.getItem('vit_theme') || 'dark';
    const savedAccent = localStorage.getItem('vit_accent') || 'cyan';
    root.setAttribute('data-theme', savedTheme);
    root.setAttribute('data-accent', savedAccent);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const cur = root.getAttribute('data-theme');
            const next = cur === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('vit_theme', next);
            showToast(`Switched to ${next.toUpperCase()} mode`, 'info');
        });
    }

    if (accentToggle && accentMenu) {
        accentToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            accentMenu.classList.toggle('show');
        });
        document.addEventListener('click', () => accentMenu.classList.remove('show'));
    }

    accentOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            const acc = opt.getAttribute('data-accent-val');
            root.setAttribute('data-accent', acc);
            localStorage.setItem('vit_accent', acc);
            accentMenu.classList.remove('show');
            showToast(`Theme glow set to ${opt.textContent.trim()}`, 'success');
        });
    });
}

/* --------------------------------------------------------------------------
   5. Scroll & Navigation
   -------------------------------------------------------------------------- */
function initScrollAndNav() {
    const header = document.getElementById('header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('backToTop');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', () => {
            const open = mobileDrawer.classList.toggle('open');
            mobileBtn.classList.toggle('active', open);
        });
        mobileLinks.forEach(l => l.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
            mobileBtn.classList.remove('active');
        }));
    }

    window.addEventListener('scroll', () => {
        const top = window.scrollY || document.documentElement.scrollTop;
        const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (progressBar) progressBar.style.width = `${(top / total) * 100}%`;

        if (header) {
            if (top > 40) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }

        if (backToTop) {
            backToTop.style.opacity = top > 400 ? '1' : '0';
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Hero Quick category jumps
    document.querySelectorAll('.hero-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const cat = pill.getAttribute('data-hero-cat');
            const targetTab = document.querySelector(`.filter-tab[data-category="${cat}"]`);
            if (targetTab) targetTab.click();
            document.getElementById('clubs').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Footer category links
    document.querySelectorAll('.footer-links a[data-fcat]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-fcat');
            const targetTab = document.querySelector(`.filter-tab[data-category="${cat}"]`);
            if (targetTab) targetTab.click();
            document.getElementById('clubs').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

/* --------------------------------------------------------------------------
   6. Hero Featured Carousel
   -------------------------------------------------------------------------- */
function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const joinBtn = document.getElementById('heroFeaturedJoinBtn');
    let current = 0;
    if (!slides.length) return;

    function showSlide(index) {
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        current = index;
    }

    dots.forEach(d => {
        d.addEventListener('click', () => {
            const idx = parseInt(d.getAttribute('data-slide'), 10);
            showSlide(idx);
        });
    });

    setInterval(() => {
        showSlide((current + 1) % slides.length);
    }, 4500);

    if (joinBtn) {
        joinBtn.addEventListener('click', () => {
            const activeSlideTitle = slides[current].querySelector('.slide-title').textContent;
            openApplicationForClub(activeSlideTitle);
        });
    }
}

/* --------------------------------------------------------------------------
   7. Render Clubs Directory & Search/Filters
   -------------------------------------------------------------------------- */
function renderClubs(clubs) {
    const container = document.getElementById('clubsGrid');
    const emptyState = document.getElementById('emptySearchState');
    if (!container) return;

    container.innerHTML = '';

    if (clubs.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    if (emptyState) emptyState.style.display = 'none';

    clubs.forEach(club => {
        const card = document.createElement('article');
        card.className = 'club-card glassmorphism-card';
        card.setAttribute('data-cid', club.id);
        card.setAttribute('data-cat', club.category);

        let statusClass = 'status-recruiting';
        if (club.status === 'events') statusClass = 'status-events';
        if (club.status === 'closed') statusClass = 'status-closed';

        card.innerHTML = `
            <div class="club-card-banner ${club.bannerClass}">
                <span class="club-domain-pill">${club.categoryLabel}</span>
                <span class="club-status-pill ${statusClass}">${club.statusText}</span>
            </div>
            <div class="club-card-body">
                <div class="club-title-row">
                    <span class="club-icon">${club.icon}</span>
                    <h3 class="club-name">${club.name}</h3>
                </div>
                <p class="club-desc">${club.shortDesc}</p>
                <div class="club-metrics-row">
                    <div class="club-metric-item">
                        <span class="club-metric-val">${club.members}+</span>
                        <span class="club-metric-lbl">Members</span>
                    </div>
                    <div class="club-metric-item">
                        <span class="club-metric-val">${club.eventsCount}</span>
                        <span class="club-metric-lbl">Events / Yr</span>
                    </div>
                    <div class="club-metric-item">
                        <span class="club-metric-val">⭐ 4.9</span>
                        <span class="club-metric-lbl">Rating</span>
                    </div>
                </div>
                <div class="club-tags-row">
                    ${club.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
                <div class="club-actions">
                    <button class="btn btn-outline btn-sm club-details-btn" data-club-id="${club.id}">
                        <span>Deep Dive</span>
                    </button>
                    ${club.status !== 'closed' ? `
                        <button class="btn btn-primary btn-sm club-apply-btn" data-club-name="${club.name}">
                            <span>Join Club</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                        </button>
                    ` : `
                        <button class="btn btn-secondary btn-sm" disabled style="opacity: 0.6; cursor: not-allowed;">
                            <span>Closed</span>
                        </button>
                    `}
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    // Attach listeners
    container.querySelectorAll('.club-details-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const cid = btn.getAttribute('data-club-id');
            openClubDetailModal(cid);
        });
    });

    container.querySelectorAll('.club-apply-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const cname = btn.getAttribute('data-club-name');
            openApplicationForClub(cname);
        });
    });
}

function initDirectoryFiltersAndSearch() {
    const tabs = document.querySelectorAll('.filter-tab');
    const statusFilter = document.getElementById('statusFilter');
    const navSearch = document.getElementById('navSearchInput');
    const mobileSearch = document.getElementById('mobileSearchInput');
    const resetBtn = document.getElementById('resetSearchBtn');

    let activeCategory = 'all';
    let activeStatus = 'all';
    let searchQuery = '';

    function applyFilters() {
        let filtered = clubsData.filter(club => {
            const matchCategory = (activeCategory === 'all' || club.category === activeCategory);
            const matchStatus = (activeStatus === 'all' || club.status === activeStatus);
            const q = searchQuery.toLowerCase().trim();
            const matchSearch = (!q || 
                club.name.toLowerCase().includes(q) ||
                club.shortDesc.toLowerCase().includes(q) ||
                club.tags.some(t => t.toLowerCase().includes(q)) ||
                club.categoryLabel.toLowerCase().includes(q)
            );
            return matchCategory && matchStatus && matchSearch;
        });

        renderClubs(filtered);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.getAttribute('data-category');
            applyFilters();
        });
    });

    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            activeStatus = statusFilter.value;
            applyFilters();
        });
    }

    function handleSearchInput(e) {
        searchQuery = e.target.value;
        applyFilters();
        if (searchQuery && window.scrollY < 400) {
            document.getElementById('clubs').scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (navSearch) navSearch.addEventListener('input', handleSearchInput);
    if (mobileSearch) mobileSearch.addEventListener('input', handleSearchInput);

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            activeCategory = 'all';
            activeStatus = 'all';
            searchQuery = '';
            if (navSearch) navSearch.value = '';
            if (mobileSearch) mobileSearch.value = '';
            if (statusFilter) statusFilter.value = 'all';
            tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-category') === 'all'));
            applyFilters();
        });
    }
}

/* --------------------------------------------------------------------------
   8. Render Events & Hackathons
   -------------------------------------------------------------------------- */
function renderEvents(events) {
    const container = document.getElementById('eventsGrid');
    if (!container) return;

    container.innerHTML = '';
    events.forEach(ev => {
        const card = document.createElement('article');
        card.className = 'event-card glassmorphism-card';
        card.innerHTML = `
            <div class="event-header">
                <span class="event-badge">${ev.categoryLabel}</span>
                <span class="event-countdown">⏰ In ${ev.countdownDays} Days</span>
            </div>
            <h3 class="event-title">${ev.title}</h3>
            <div class="event-host">Organized by: ${ev.host}</div>
            <p class="event-desc">${ev.desc}</p>
            <div class="event-info-box">
                <div class="event-info-item">📅 ${ev.date}</div>
                <div class="event-info-item">⏰ ${ev.time}</div>
                <div class="event-info-item">📍 ${ev.venue}</div>
                <div class="event-info-item">🎟️ Free Entry</div>
            </div>
            <div class="event-prize-banner">
                <span class="prize-title">Accolade / Prize Pool:</span>
                <span class="prize-val">${ev.prize}</span>
            </div>
            <button class="btn btn-primary btn-sm register-event-btn" data-event-id="${ev.id}">
                <span>Get Event Pass</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </button>
        `;
        container.appendChild(card);
    });

    container.querySelectorAll('.register-event-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const eid = btn.getAttribute('data-event-id');
            openEventRegistrationModal(eid);
        });
    });

    // Event filter tabs
    document.querySelectorAll('.event-filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.event-filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const f = tab.getAttribute('data-efilter');
            if (f === 'all') renderEvents(eventsData);
            else renderEvents(eventsData.filter(e => e.category === f));
        });
    });
}

/* --------------------------------------------------------------------------
   9. Multi-Step Membership Application Wizard
   -------------------------------------------------------------------------- */
function initMultiStepWizard() {
    const stepperItems = document.querySelectorAll('.wizard-stepper .step-item');
    const panels = document.querySelectorAll('.form-step-panel');
    const form = document.getElementById('clubApplicationForm');
    const charCounter = document.getElementById('appCharCounter');
    const motivationInput = document.getElementById('appMotivation');

    let currentStep = 1;

    function goToStep(step) {
        panels.forEach(p => p.classList.remove('active'));
        stepperItems.forEach(s => {
            const sNum = parseInt(s.getAttribute('data-step'), 10);
            s.classList.toggle('active', sNum <= step);
        });
        document.getElementById(`stepPanel${step}`).classList.add('active');
        currentStep = step;
    }

    document.querySelectorAll('.next-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = parseInt(btn.getAttribute('data-next'), 10);
            if (validateStep(currentStep)) {
                goToStep(next);
            }
        });
    });

    document.querySelectorAll('.prev-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const prev = parseInt(btn.getAttribute('data-prev'), 10);
            goToStep(prev);
        });
    });

    if (motivationInput && charCounter) {
        motivationInput.addEventListener('input', () => {
            charCounter.textContent = `${motivationInput.value.length} / 400`;
        });
    }

    function validateStep(step) {
        let valid = true;

        if (step === 1) {
            const name = document.getElementById('appFullName');
            const prn = document.getElementById('appPRN');
            const email = document.getElementById('appEmail');
            const phone = document.getElementById('appPhone');
            const year = document.getElementById('appYear');
            const branch = document.getElementById('appBranch');

            if (name.value.trim().length < 2) {
                setErr('nameError', 'Enter full name (min 2 letters)');
                name.classList.add('input-error');
                valid = false;
            } else clearErr('nameError', name);

            if (prn.value.trim().length < 2) {
                setErr('prnError', 'Enter valid PRN or Roll No.');
                prn.classList.add('input-error');
                valid = false;
            } else clearErr('prnError', prn);

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                setErr('emailError', 'Enter valid email address (preferably @vit.edu)');
                email.classList.add('input-error');
                valid = false;
            } else clearErr('emailError', email);

            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone.value.trim())) {
                setErr('phoneError', 'Enter valid 10-digit mobile number');
                phone.classList.add('input-error');
                valid = false;
            } else clearErr('phoneError', phone);

            if (!year.value) {
                setErr('yearError', 'Select academic year');
                year.classList.add('input-error');
                valid = false;
            } else clearErr('yearError', year);

            if (!branch.value) {
                setErr('branchError', 'Select department');
                branch.classList.add('input-error');
                valid = false;
            } else clearErr('branchError', branch);
        }

        if (step === 2) {
            const club = document.getElementById('appClub');
            const domain = document.getElementById('appDomain');

            if (!club.value) {
                setErr('clubError', 'Please select a club to join');
                club.classList.add('input-error');
                valid = false;
            } else clearErr('clubError', club);

            if (!domain.value) {
                setErr('domainError', 'Please select preferred working domain');
                domain.classList.add('input-error');
                valid = false;
            } else clearErr('domainError', domain);
        }

        return valid;
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const skills = document.getElementById('appSkills');
            const motivation = document.getElementById('appMotivation');
            let valid = true;

            if (skills.value.trim().length < 2) {
                setErr('skillsError', 'Please list your skills / strengths');
                skills.classList.add('input-error');
                valid = false;
            } else clearErr('skillsError', skills);

            if (motivation.value.trim().length < 10) {
                setErr('motivationError', 'Please write at least 10 characters explaining your interest');
                motivation.classList.add('input-error');
                valid = false;
            } else clearErr('motivationError', motivation);

            if (!valid) return;

            const submitBtn = document.getElementById('appSubmitBtn');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Generate application data object
            const appId = `VIT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
            const appData = {
                id: appId,
                fullName: document.getElementById('appFullName').value.trim(),
                prn: document.getElementById('appPRN').value.trim(),
                email: document.getElementById('appEmail').value.trim(),
                phone: document.getElementById('appPhone').value.trim(),
                year: document.getElementById('appYear').value,
                branch: document.getElementById('appBranch').value,
                club: document.getElementById('appClub').value,
                domain: document.getElementById('appDomain').value,
                experience: document.getElementById('appExperience').value,
                skills: skills.value.trim(),
                motivation: motivation.value.trim(),
                timestamp: new Date().toLocaleString(),
                status: 'pending' // pending, approved, rejected
            };

            // Save to LocalStorage
            let existing = JSON.parse(localStorage.getItem('vit_applications') || '[]');
            existing.unshift(appData);
            localStorage.setItem('vit_applications', JSON.stringify(existing));

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                form.reset();
                goToStep(1);
                updateApplicantCounts();
                openApplicationPassModal(appData);
                showToast(`Application ${appId} submitted successfully to ${appData.club}!`, 'success');
            }, 1000);
        });
    }

    function setErr(id, msg) {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
    }
    function clearErr(id, input) {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
        if (input) input.classList.remove('input-error');
    }
}

function openApplicationForClub(clubName) {
    const clubSelect = document.getElementById('appClub');
    if (clubSelect) {
        // Try exact match or partial match
        for (let opt of clubSelect.options) {
            if (opt.value.toLowerCase().includes(clubName.toLowerCase()) || 
                clubName.toLowerCase().includes(opt.value.toLowerCase())) {
                clubSelect.value = opt.value;
                break;
            }
        }
    }
    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
}

/* --------------------------------------------------------------------------
   10. Modals: Club Detail, Event Pass & Application Slip
   -------------------------------------------------------------------------- */
function initModals() {
    const clubModal = document.getElementById('clubDetailModal');
    const clubCloseBtn = document.getElementById('clubModalCloseBtn');
    const eventModal = document.getElementById('eventRegModal');
    const eventCloseBtn = document.getElementById('eventModalCloseBtn');
    const passModal = document.getElementById('appPassModal');
    const passCloseBtn = document.getElementById('appPassCloseBtn');

    [clubModal, eventModal, passModal].forEach(m => {
        if (m) {
            m.addEventListener('click', (e) => {
                if (e.target === m) m.close();
            });
        }
    });

    if (clubCloseBtn && clubModal) clubCloseBtn.addEventListener('click', () => clubModal.close());
    if (eventCloseBtn && eventModal) eventCloseBtn.addEventListener('click', () => eventModal.close());
    if (passCloseBtn && passModal) passCloseBtn.addEventListener('click', () => passModal.close());
}

function openClubDetailModal(clubId) {
    const club = clubsData.find(c => c.id === clubId);
    const modal = document.getElementById('clubDetailModal');
    const body = document.getElementById('clubModalBody');
    const catBadge = document.getElementById('mClubCategory');
    const statusPill = document.getElementById('mClubStatus');
    if (!club || !modal || !body) return;

    catBadge.textContent = club.categoryLabel;
    statusPill.textContent = club.statusText;

    body.innerHTML = `
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
            <span style="font-size: 2.8rem;">${club.icon}</span>
            <div>
                <h2 style="font-size: 1.6rem; font-weight: 800; color: var(--text-primary);">${club.name}</h2>
                <div style="font-size: 0.85rem; color: var(--accent-text); font-weight: 600;">Faculty Advisor: ${club.facultyMentor}</div>
                <div style="font-size: 0.82rem; color: var(--text-secondary);">Student President: ${club.lead}</div>
            </div>
        </div>

        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 20px;">
            ${club.mission}
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
            <div><strong>Active Members:</strong> ${club.members}+</div>
            <div><strong>Annual Events:</strong> ${club.eventsCount}</div>
            <div><strong>Recruitment Status:</strong> ${club.statusText}</div>
            <div><strong>Campus Ranking:</strong> Top Tier Community</div>
        </div>

        <h4 style="font-size: 1rem; margin-bottom: 8px; color: var(--text-primary);">Key Accolades & Milestones:</h4>
        <ul style="padding-left: 20px; list-style: disc; margin-bottom: 20px;">
            ${club.achievements.map(a => `<li style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 4px;">${a}</li>`).join('')}
        </ul>

        <h4 style="font-size: 1rem; margin-bottom: 8px; color: var(--text-primary);">Open Recruitment Domains:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 24px;">
            ${club.recruitmentRoles.map(r => `<span class="tag" style="background: var(--accent-glow-subtle);">${r}</span>`).join('')}
        </div>

        <div style="display: flex; gap: 12px;">
            <button class="btn btn-primary" onclick="document.getElementById('clubDetailModal').close(); openApplicationForClub('${club.name}');">
                <span>Apply for Membership</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <button class="btn btn-secondary" onclick="document.getElementById('clubDetailModal').close();">Close</button>
        </div>
    `;

    modal.showModal();
}

function openEventRegistrationModal(eventId) {
    const ev = eventsData.find(e => e.id === eventId);
    const modal = document.getElementById('eventRegModal');
    const body = document.getElementById('eventModalBody');
    const badge = document.getElementById('mEventCategory');
    if (!ev || !modal || !body) return;

    badge.textContent = ev.categoryLabel;

    body.innerHTML = `
        <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 6px; color: var(--text-primary);">${ev.title}</h2>
        <div style="font-size: 0.85rem; color: var(--accent-text); margin-bottom: 16px;">Host: ${ev.host}</div>
        
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 20px;">
            ${ev.desc}
        </p>

        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px; font-size: 0.85rem; display: flex; flex-direction: column; gap: 8px;">
            <div>📅 <strong>Date:</strong> ${ev.date} (${ev.time})</div>
            <div>📍 <strong>Venue:</strong> ${ev.venue}</div>
            <div>🏆 <strong>Prize Pool:</strong> ${ev.prize}</div>
            <div>⏰ <strong>Countdown:</strong> Event kicks off in ${ev.countdownDays} days!</div>
        </div>

        <form id="quickEventPassForm" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;">
            <input type="text" id="evStudentName" class="form-input" placeholder="Your Name" required>
            <input type="email" id="evStudentEmail" class="form-input" placeholder="VIT Student Email (name@vit.edu)" required>
            <input type="text" id="evStudentPRN" class="form-input" placeholder="Roll No. / PRN (e.g. 27)" required>
            <button type="submit" class="btn btn-primary btn-block">
                <span>Generate Official Event Pass</span>
            </button>
        </form>
    `;

    modal.showModal();

    const form = document.getElementById('quickEventPassForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('evStudentName').value.trim();
            const email = document.getElementById('evStudentEmail').value.trim();
            const prn = document.getElementById('evStudentPRN').value.trim();

            if (!name || !email || !prn) {
                showToast('Please fill all details for the ticket pass', 'error');
                return;
            }

            modal.close();
            showToast(`🎉 Registration confirmed for ${name}! Event pass dispatched to ${email}`, 'success');
        });
    }
}

function openApplicationPassModal(app) {
    const modal = document.getElementById('appPassModal');
    const body = document.getElementById('appPassBody');
    if (!modal || !body) return;

    body.innerHTML = `
        <div class="pass-slip-sheet">
            <div class="pass-header">
                <div>
                    <h2 style="font-size: 1.3rem; font-weight: 800; color: #1e3a8a; margin-bottom: 2px;">VISHWAKARMA INSTITUTE OF TECHNOLOGY</h2>
                    <div style="font-size: 0.78rem; color: #64748b; font-weight: 600;">Student Clubs & Communities Admission Council</div>
                </div>
                <div class="pass-id">${app.id}</div>
            </div>

            <div class="pass-grid">
                <div>
                    <div class="pass-label">Student Name</div>
                    <div class="pass-val">${app.fullName}</div>
                </div>
                <div>
                    <div class="pass-label">PRN / Roll No</div>
                    <div class="pass-val">${app.prn}</div>
                </div>
                <div>
                    <div class="pass-label">Applied Club</div>
                    <div class="pass-val" style="color: #2563eb;">${app.club}</div>
                </div>
                <div>
                    <div class="pass-label">Target Role</div>
                    <div class="pass-val">${app.domain}</div>
                </div>
                <div>
                    <div class="pass-label">Branch & Year</div>
                    <div class="pass-val">${app.branch} (${app.year})</div>
                </div>
                <div>
                    <div class="pass-label">Submission Date</div>
                    <div class="pass-val">${app.timestamp}</div>
                </div>
            </div>

            <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #e2e8f0; font-size: 0.8rem; color: #475569;">
                <strong>Next Steps:</strong> The ${app.club} core panel will review your application and schedule your offline round at the Student Activity Center. Keep this slip handy.
            </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 20px;">
            <button class="btn btn-primary btn-sm" onclick="window.print();">
                <span>Print Application Slip</span>
            </button>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('appPassModal').close();">Close</button>
        </div>
    `;

    modal.showModal();
}

/* --------------------------------------------------------------------------
   11. Event Feedback & Star Rating Form
   -------------------------------------------------------------------------- */
function initFeedbackForm() {
    const starBtns = document.querySelectorAll('#starRatingBar .star-btn');
    const ratingInput = document.getElementById('fbRatingVal');
    const ratingLabel = document.getElementById('ratingLabel');
    const form = document.getElementById('eventFeedbackForm');
    const reviewsList = document.getElementById('reviewsList');

    const ratingDescriptions = {
        1: "1.0 / 5.0 (Needs Heavy Improvement)",
        2: "2.0 / 5.0 (Fair / Average)",
        3: "3.0 / 5.0 (Good)",
        4: "4.0 / 5.0 (Very Good)",
        5: "5.0 / 5.0 (Excellent / Outstanding)"
    };

    starBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = parseInt(btn.getAttribute('data-star'), 10);
            ratingInput.value = val;
            if (ratingLabel) ratingLabel.textContent = ratingDescriptions[val];

            starBtns.forEach(b => {
                const bVal = parseInt(b.getAttribute('data-star'), 10);
                b.classList.toggle('active', bVal <= val);
            });
        });
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fbName').value.trim();
            const prn = document.getElementById('fbPRN').value.trim();
            const eventVal = document.getElementById('fbEvent').value;
            const comments = document.getElementById('fbComments').value.trim();
            const stars = ratingInput.value;

            let valid = true;
            if (!name) { document.getElementById('fbNameError').textContent = 'Enter your name'; valid = false; }
            else document.getElementById('fbNameError').textContent = '';

            if (!prn) { document.getElementById('fbPRNError').textContent = 'Enter PRN'; valid = false; }
            else document.getElementById('fbPRNError').textContent = '';

            if (!eventVal) { document.getElementById('fbEventError').textContent = 'Select event'; valid = false; }
            else document.getElementById('fbEventError').textContent = '';

            if (!comments) { document.getElementById('fbCommentsError').textContent = 'Please provide feedback'; valid = false; }
            else document.getElementById('fbCommentsError').textContent = '';

            if (!valid) return;

            // Prepend new review card to reviewsList
            if (reviewsList) {
                const newCard = document.createElement('div');
                newCard.className = 'review-card glassmorphism-card';
                newCard.style.animation = 'fadeIn 0.4s ease';
                newCard.innerHTML = `
                    <div class="review-top">
                        <div class="reviewer-meta">
                            <strong>${escapeHTML(name)}</strong>
                            <span class="reviewer-sub">PRN: ${escapeHTML(prn)} (Verified Student)</span>
                        </div>
                        <span class="review-stars">${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</span>
                    </div>
                    <div class="review-event-tag">Event: ${escapeHTML(eventVal)}</div>
                    <p class="review-text">"${escapeHTML(comments)}"</p>
                `;
                reviewsList.insertBefore(newCard, reviewsList.firstChild);
            }

            form.reset();
            ratingInput.value = 5;
            starBtns.forEach(b => b.classList.add('active'));
            if (ratingLabel) ratingLabel.textContent = ratingDescriptions[5];

            showToast('Thank you! Your event review has been verified and posted.', 'success');
        });
    }
}

/* --------------------------------------------------------------------------
   12. Admin & Club Lead Hub (LocalStorage Management)
   -------------------------------------------------------------------------- */
function initAdminDrawer() {
    const openBtn = document.getElementById('openAdminBtn');
    const mobileBtn = document.getElementById('mobileAdminBtn');
    const closeBtn = document.getElementById('closeAdminBtn');
    const drawer = document.getElementById('adminDrawer');
    const overlay = document.getElementById('adminOverlay');
    const exportBtn = document.getElementById('exportApplicantsBtn');
    const filterInput = document.getElementById('adminFilterInput');
    const clubFilter = document.getElementById('adminClubFilter');

    function openDrawer() {
        if (drawer && overlay) {
            renderAdminApplicants();
            drawer.classList.add('open');
            overlay.classList.add('show');
        }
    }

    function closeDrawer() {
        if (drawer && overlay) {
            drawer.classList.remove('open');
            overlay.classList.remove('show');
        }
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (mobileBtn) mobileBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    if (filterInput) filterInput.addEventListener('input', renderAdminApplicants);
    if (clubFilter) clubFilter.addEventListener('change', renderAdminApplicants);

    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const apps = JSON.parse(localStorage.getItem('vit_applications') || '[]');
            if (apps.length === 0) {
                showToast('No applications to export', 'error');
                return;
            }

            let csv = "Application ID,Full Name,PRN,Email,Phone,Year,Branch,Club,Domain,Status,Timestamp\n";
            apps.forEach(a => {
                csv += `"${a.id}","${a.fullName}","${a.prn}","${a.email}","${a.phone}","${a.year}","${a.branch}","${a.club}","${a.domain}","${a.status}","${a.timestamp}"\n`;
            });

            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', `VIT_Club_Applicants_${Date.now()}.csv`);
            link.click();
            showToast('CSV export downloaded successfully', 'success');
        });
    }
}

function renderAdminApplicants() {
    const list = document.getElementById('adminApplicantsList');
    const searchVal = (document.getElementById('adminFilterInput')?.value || '').toLowerCase();
    const clubVal = document.getElementById('adminClubFilter')?.value || 'all';
    if (!list) return;

    // Seed dummy applicants if empty
    let apps = JSON.parse(localStorage.getItem('vit_applications') || '[]');
    if (apps.length === 0) {
        apps = [
            { id: "VIT-2026-1042", fullName: "Kedar Swami", prn: "1251090306", email: "kedar.1251090306@vit.edu", phone: "9876543210", year: "SE", branch: "CSAI", club: "RoboVITics / TRF", domain: "Technical Team", skills: "Python, C++, ROS2, AI", motivation: "Passionate about autonomous robot navigation for Robocon.", status: "approved", timestamp: "31/08/2026, 12:30:00" },
            { id: "VIT-2026-1088", fullName: "Sakshi Patil", prn: "1251090455", email: "sakshi.p@vit.edu", phone: "9822334455", year: "TE", branch: "CSE", club: "Vishwa Conclave", domain: "Event Management & Logistics", skills: "Leadership, Anchoring, Stage Decor", motivation: "Extensive experience organizing inter-collegiate events.", status: "pending", timestamp: "31/08/2026, 14:15:20" },
            { id: "VIT-2026-1120", fullName: "Aman Deshmukh", prn: "1251090120", email: "aman.d@vit.edu", phone: "9123456780", year: "FE", branch: "MECH", club: "Team Veloce Racing", domain: "Technical Team", skills: "SolidWorks, Welding, EV Aerodynamics", motivation: "Dream of engineering Formula electric race cars.", status: "pending", timestamp: "31/08/2026, 15:00:10" }
        ];
        localStorage.setItem('vit_applications', JSON.stringify(apps));
    }

    updateApplicantCounts();

    const filtered = apps.filter(a => {
        const matchSearch = (!searchVal || a.fullName.toLowerCase().includes(searchVal) || a.prn.includes(searchVal));
        const matchClub = (clubVal === 'all' || a.club.includes(clubVal));
        return matchSearch && matchClub;
    });

    list.innerHTML = '';

    if (filtered.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--text-muted);">No matching applicants found.</div>`;
        return;
    }

    filtered.forEach((app, idx) => {
        const card = document.createElement('div');
        card.className = 'applicant-card';

        let statusClass = 'app-status-pending';
        if (app.status === 'approved') statusClass = 'app-status-approved';
        if (app.status === 'rejected') statusClass = 'app-status-rejected';

        card.innerHTML = `
            <div class="applicant-top">
                <div>
                    <span class="app-name">${app.fullName}</span>
                    <span style="font-size: 0.72rem; color: var(--text-muted); margin-left: 6px;">(${app.branch} - ${app.year})</span>
                </div>
                <span class="app-status-chip ${statusClass}">${app.status.toUpperCase()}</span>
            </div>
            <div class="app-club-tag">Target: ${app.club} (${app.domain})</div>
            <div class="applicant-details">
                PRN: <strong>${app.prn}</strong> • ✉️ ${app.email} • 📱 ${app.phone}
            </div>
            <div style="font-size: 0.78rem; color: var(--text-muted); font-style: italic;">
                "${app.motivation.substring(0, 100)}..."
            </div>
            <div class="applicant-actions">
                <button class="btn btn-sm btn-primary app-approve-btn" data-id="${app.id}">Approve</button>
                <button class="btn btn-sm btn-secondary app-reject-btn" data-id="${app.id}">Reject</button>
            </div>
        `;
        list.appendChild(card);
    });

    list.querySelectorAll('.app-approve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            updateAppStatus(id, 'approved');
        });
    });

    list.querySelectorAll('.app-reject-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            updateAppStatus(id, 'rejected');
        });
    });
}

function updateAppStatus(appId, newStatus) {
    let apps = JSON.parse(localStorage.getItem('vit_applications') || '[]');
    apps = apps.map(a => a.id === appId ? { ...a, status: newStatus } : a);
    localStorage.setItem('vit_applications', JSON.stringify(apps));
    renderAdminApplicants();
    showToast(`Application ${appId} marked as ${newStatus.toUpperCase()}`, 'info');
}

function updateApplicantCounts() {
    const apps = JSON.parse(localStorage.getItem('vit_applications') || '[]');
    const totalEl = document.getElementById('adminTotalApps');
    const approvedEl = document.getElementById('adminApprovedApps');
    const pendingEl = document.getElementById('adminPendingApps');
    const navBadge = document.getElementById('navApplicantBadge');

    if (totalEl) totalEl.textContent = apps.length;
    if (approvedEl) approvedEl.textContent = apps.filter(a => a.status === 'approved').length;
    if (pendingEl) pendingEl.textContent = apps.filter(a => a.status === 'pending').length;
    if (navBadge) navBadge.textContent = apps.length;
}

/* --------------------------------------------------------------------------
   13. Global Toast Notifications & Helpers
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-msg">${escapeHTML(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(15px)';
        setTimeout(() => toast.remove(), 300);
    }, 3800);
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}