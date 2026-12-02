/* =====================================================================
   EDIT THIS FILE TO CHANGE THE WEBSITE TEXT
   ---------------------------------------------------------------------
   - Everything the visitor reads comes from here.
   - Text inside [BRACKETS] is a placeholder. Replace it with real info.
   - To hide an item, delete it from its list.
   - Images go in the /public/images folder. Use the same file name
     written here, or change the path to match your file.
   ===================================================================== */

export const profile = {
  name: "Miguelito Chester Pawig",
  shortName: "Miguelito",
  initials: "MCP",
  title: "Back-end Developer & Systems Analyst",
  tagline: "I build the logic behind systems, and I map them before I code them.",
  location: "South Caloocan City, Philippines",
  status: "Open to internships, OJT and junior roles",
  photo: "/images/profile.webp", // 46 KB (the original PNG was 1.6 MB)
  cv: "/Pawig-CurriculumVitae.pdf", // put your Curriculum Vitae in /public/Pawig-CurriculumVitae.pdf

  about: [
    "I'm an IT student at Global Reciprocal Colleges who enjoys the part of software most people never see: the back-end logic, the data, and how everything flows together.",
    "Before I write code, I like to draw it out. Flowcharts, system flows and diagrams help me catch problems early and explain ideas clearly to a team.",
    "I'm a full (100%) scholar of the Motortrade Life and Livelihood Assistance Foundation (MLALAF), and also a working student and freelance artist, so I know how to manage my time, deal with clients, and keep learning on my own.",
  ],

  // Short facts shown beside the About text
  quickFacts: [
    { label: "Course", value: "BS Information Technology" }, // [CHANGE if different]
    { label: "School", value: "Global Reciprocal Colleges" },
    { label: "Year", value: "4th Year" },
    { label: "Based in", value: "South Caloocan City, PH" },
  ],

  // "Availability" card under the hero. Delete a row to hide it.
  // value can be text, or a list ["A", "B"] which shows as tags.
  availability: [
    { icon: "fi-rr-search", label: "Seeking", value: ["OJT", "Internship", "Junior IT role"] },
    { icon: "fi-rr-briefcase", label: "Roles", value: ["Systems Analyst", "IT Support", "Junior Web Developer"] },
    { icon: "fi-rr-marker", label: "Location", value: "South Caloocan City · can report anywhere in Metro Manila (own motorcycle)" },
    { icon: "fi-rr-building", label: "Work setup", value: ["Onsite", "Hybrid"] },
    { icon: "fi-rr-calendar", label: "Can start", value: "January 2027" },
    { icon: "fi-rr-hourglass-end", label: "OJT hours", value: "600 hours required" },
    // school's preferred company qualifications
    { icon: "fi-rr-time-past", label: "Company", value: "Established for at least 3 years" },
    { icon: "fi-rr-document-signed", label: "MOA", value: "Willing to take OJT students and sign a Memorandum of Agreement (MOA) with my school" },
    { icon: "fi-rr-wallet", label: "Allowance", value: "Internship allowance preferred · open to unpaid / voluntary OJT" },
  ] as { icon: string; label: string; value: string | string[] }[],

  links: {
    email: "miguelitochesterpawig@gmail.com",
    github: "https://github.com/MiguelitoChesterPawig",
    linkedin: "https://www.linkedin.com/in/miguelito-chester-pawig-28aa7144a/",
    phone: "0950 589 0737", // shown as written; the call link uses +63
    // chat apps (leave empty to hide)
    whatsapp: "https://wa.me/639505890737",
    telegram: "https://t.me/MCPAWIG",
    viber: "viber://chat?number=%2B639505890737",
    instagram: "https://www.instagram.com/chstr_._/",
    facebook: "https://www.facebook.com/share/1KTVfASat8/", // leave empty to hide
  },
};

/* ---------------- SKILLS ----------------
   level 3 or 4 = shown under "Have used in projects or work"
   level 1 or 2 = shown under "Know the basics, still learning"
   (levels are never shown as numbers or bars on the site) */
export const skillGroups = [
  {
    name: "Back-end & Logic",
    icon: "process",
    skills: [
      { name: "PHP", level: 3 },
      { name: "MySQL", level: 3 },
      { name: "C#", level: 3 },
      { name: "Python", level: 2 },
      { name: "JavaScript", level: 2 },
    ],
  },
  {
    name: "Systems Analysis",
    icon: "decision",
    skills: [
      { name: "Flowcharts", level: 4 },
      { name: "System Flow / DFD", level: 3 },
      { name: "ERD & Database Design", level: 3 },
      { name: "Requirements Gathering", level: 3 },
    ],
  },
  {
    name: "Mobile & Front-end",
    icon: "io",
    skills: [
      { name: "Flutter", level: 2 },
      { name: "Dart", level: 2 },
      { name: "HTML & CSS", level: 3 },
    ],
  },
  {
    name: "IT Support",
    icon: "data",
    skills: [
      { name: "Hardware Cleaning", level: 2 },
      { name: "App & System Updates", level: 3 },
      { name: "OS Installation", level: 1 },
    ],
  },
  {
    name: "Tools & Soft Skills",
    icon: "terminal",
    skills: [
      { name: "Git & GitHub", level: 3 },
      { name: "Canva / Photoshop", level: 3 },
      { name: "Public Speaking", level: 3 },
      { name: "Team Leadership", level: 3 },
    ],
  },
];

/* ---------------- PROJECTS ----------------
   featured: true shows the big card at the top */
export const projects = [
  {
    featured: true,
    name: "TechWorld (ETPCP-AI)",
    subtitle:
      "E-commerce (B2C) Technology Product Configuration Platform with AI-Based Recommendation System for TechWorld Computer Store",
    role: "Lead Developer · System Analyst · Back-end Developer",
    period: "Jan 2026 - Present",
    // Facts below come from the team's approved capstone documentation (Nov 2026).
    problem:
      "TechWorld Computer Store tracked stock in spreadsheets, wrote sales on paper receipts and answered product questions one by one on Facebook Messenger. Stock often didn't match, replies were slow, and the advice changed depending on which staff member answered.",
    solution:
      "One online platform for the whole store: customers get complete, compatible PC builds from what is actually in stock, then order, pay and track their order. Managers, delivery staff and the owner each have their own portal, and stock updates itself with every order.",
    features: [
      "AI Builder: full PC builds from in-stock parts (Google Gemini)",
      "Every build checked for CPU socket, RAM type, power supply and budget",
      "Rule-based backup engine when the AI is unavailable",
      "OTP email verification and multi-factor authentication (MFA)",
      "QR code order processing and 60-minute pickup codes",
      "Delivery tracking with proof-of-delivery photos",
      "Per-unit serial / IMEI tracking for warranties and returns",
      "Demand forecasting and a full audit trail",
      "4 portals: Customer, Admin (Manager), Delivery Personnel, Super Admin (Owner)",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Google Gemini API", "Xendit", "OpenStreetMap", "XAMPP"],
    results: [
      "All 64 of 64 unit and integration tests passed",
      "100% user acceptance (350 of 350 checklist answers)",
      "Rated 4.49 / 5 (ISO/IEC 25010) by 37 respondents: 30 customers, 2 managers, 5 IT experts",
      "Defended as a capstone in Oct 2026, candidate for Best Capstone",
    ],
    // Real problems you solved — recruiters love these
    challenges: [
      "Mapped the first system flowchart and process flow with Mr. Ravelo before any code; Mr. Pelayo then drew the final DFDs, ERD and activity diagram from them",
      "Stopped two customers from buying the last unit at the same time: stock is held during checkout, and the hold expires on its own",
      "Blocked double orders from double-clicks with short per-customer order locks",
      "Kept AI costs low: repeated requests are answered from a cache, and every Gemini call is logged with its tokens and cost",
      "Protected accounts with MFA, Google sign-in, account auto-lock and rate limits on login codes",
      "Built product identity tracking (unique serial / IMEI per unit) to verify genuine items and secure returns",
    ],
    images: [
      "/images/projects/ETPCP-AI(Customer Landing Page).jpg",
      "/images/projects/ETPCP-AI(Admin Dashboard).jpg",
      "/images/projects/ETPCP-AI(SuperAdmin Dashboard).jpg",
    ],
    // From the approved documentation. Formal diagrams drawn by M. A. Pelayo (see the case study page).
    diagrams: [
      "/images/projects/ETPCP-AI(Context Diagram).webp",
      "/images/projects/ETPCP-AI(Use Case Diagram).webp",
      "/images/projects/ETPCP-AI(DFD Level 2 - AI Builder).webp",
      "/images/projects/ETPCP-AI(Activity Diagram - Old Manual Process).webp",
      "/images/projects/ETPCP-AI(ERD - AI Builder).webp",
      "/images/projects/ETPCP-AI(ERD - Race Condition Prevention).webp",
    ],
    caseStudy: "/projects/techworld", // full write-up page
    links: { live: "", github: "" }, // add links when ready
  },
  {
    featured: false,
    name: "Student Concern Management System",
    subtitle: "Hackathon build (team CTRL+ALT+DEFEAT): students submit concerns, AI routes them to the right office.",
    role: "Back-end Developer (team CTRL+ALT+DEFEAT)",
    period: "2026",
    problem: "Student concerns (academic, financial, welfare) get lost between offices, and nobody can see how long they take to resolve.",
    solution:
      "A three-portal web system: students submit and track concerns with a tracking code, AI routes each one to the right department, staff screen and resolve it, and admins watch analytics and a full audit trail.",
    features: [
      "AI smart routing (Hugging Face zero-shot classification)",
      "Concern tracking by code",
      "Forward-only workflow: Routed → Read → Screened → Resolved",
      "SLA auto-escalation of overdue concerns",
      "Admin analytics with CSV / PDF export",
      "Full audit trail of every action",
      "Student, Staff and Admin portals",
    ],
    tech: ["PHP", "MySQL", "Tailwind CSS", "Hugging Face API", "TCPDF"],
    results: [],
    challenges: [],
    images: [
      "/images/projects/CTRL_ALT_DEFEAT(Admin Dashboard).jpg",
      "/images/projects/CTRL_ALT_DEFEAT(Analytics).jpg",
      "/images/projects/CTRL_ALT_DEFEAT(Audit Trail).jpg",
      "/images/projects/CTRL_ALT_DEFEAT(Track Concern).jpg",
      "/images/projects/CTRL_ALT_DEFEAT(Student Login).jpg",
      "/images/projects/CTRL_ALT_DEFEAT(Staff Admin Login).jpg",
    ],
    diagrams: [],
    links: { live: "", github: "https://github.com/rhuel01/CTRL_ALT_DEFEAT_HackathonApp" },
  },
  {
    featured: false,
    name: "Don't Blame The Kids (Apparel Shop App)",
    subtitle: "A Flutter + Firebase mobile shop for a clothing brand, with an admin side and live chat.",
    role: "Developer",
    period: "2025",
    problem: "A small apparel brand needed a way to sell online, manage orders and answer customers without separate tools.",
    solution:
      "A cross-platform shopping app: customers browse products, pick sizes, add to cart or wishlist, check out with GCash or card and track their orders; the admin uploads products, updates order status and chats with customers in real time.",
    features: [
      "Firebase email sign-up / login",
      "Product details with size and quantity",
      "Cart and wishlist synced to the cloud",
      "Checkout with GCash or credit/debit card",
      "Order tracking: Pending → Processing → Shipped → Delivered",
      "Admin panel: upload products, manage all orders",
      "Real-time customer ↔ admin chat",
      "In-app notifications on order updates",
    ],
    tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Provider"],
    results: [],
    challenges: [],
    mobile: true, // phone screenshots → shown in a phone-shaped frame
    images: [
      "/images/projects/DBTK(Home).jpg",
      "/images/projects/DBTK(Product Details).jpg",
      "/images/projects/DBTK(Side Menu).jpg",
      "/images/projects/DBTK(Cart).jpg",
      "/images/projects/DBTK(Admin Panel).jpg",
      "/images/projects/DBTK(Admin Manage Orders).jpg",
      "/images/projects/DBTK(Login).jpg",
    ],
    diagrams: [],
    links: { live: "", github: "https://github.com/MiguelitoGuerrero/BMCFinalProjectFinalProject" },
  },
  {
    featured: false,
    name: "This Portfolio",
    subtitle: "A flowchart-themed portfolio with an AI assistant that answers questions about me.",
    role: "Designer & Developer",
    period: "2026",
    problem: "Most student portfolios look the same and don't show how a person thinks.",
    solution:
      "A site built like a flowchart, with a built-in AI chat, a working contact form and personalized greetings for recruiters.",
    features: [
      "AI chat assistant that only answers about me (Gemini, with backup models)",
      "Contact form with email alerts and captcha",
      "Personalized greeting links",
      "Certificate viewer that opens in a pop-up",
      "One-page CV made from the same data as the site",
      "Fully responsive on phone, tablet and desktop",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API", "Supabase", "Vercel"],
    results: [],
    challenges: [],
    images: [
      // "Mobile" in a file name → the gallery shows it in a phone-shaped frame
      "/images/projects/Portfolio(Home).jpg",
      "/images/projects/Portfolio(Mobile Home).jpg",
      "/images/projects/Portfolio(Projects).jpg",
      "/images/projects/Portfolio(Mobile Projects).jpg",
      "/images/projects/Portfolio(AI Assistant).jpg",
      "/images/projects/Portfolio(Mobile AI Assistant).jpg",
      "/images/projects/Portfolio(Certificates).jpg",
      "/images/projects/Portfolio(Mobile Menu).jpg",
    ],
    diagrams: [],
    links: { live: "", github: "https://github.com/MiguelitoChesterPawig/My_Portfolio_version1-" },
  },
];

/* ---------------- EXPERIENCE ---------------- */
/* proof: photos and .mp4 videos shown when a visitor clicks the job card.
   Put the files in /public/images/experience/ and list them here.
   All photos are shown together as a collage on the first slide;
   every video gets its own slide after that and plays when the visitor reaches it.
   Use lowercase file names (the live server treats "Clown1.jpg" and "clown1.jpg" as different files). */
export const experience = [
  {
    role: "Freelance Computer Shop Attendant",
    org: "M&M Secret Computer Shop",
    period: "Oct 2025 - Jul 2026",
    proof: ["/images/experience/comshop-1.jpg", "/images/experience/comshop-2.mp4", "/images/experience/comshop-3.mp4"],
    points: [
      "Troubleshot common hardware, software and application errors on my own",
      "Monitored system health and reported server issues and unusual behavior to the owner",
      "Cleaned and maintained system units to keep them running reliably",
      "Assisted customers and kept daily shop operations running smoothly",
    ],
  },
  {
    role: "Freelance Clown, Party Host & Face Painter",
    org: "PotPot Clowns, Zia's Clown & other agencies",
    period: "2015 - Present",
    proof: ["/images/experience/clown-1.jpg", "/images/experience/clown-2.jpg", "/images/experience/clown-3.jpg", "/images/experience/clown-4.jpg"],
    points: [
      "Host and perform at children's parties and events",
      "Face and body painting for birthdays and events, with designs based on client requests",
      "Built confidence and public speaking skills",
      "Handle clients and adjust to their requests on the spot",
    ],
  },
  {
    role: "Freelance Assistant",
    org: "Poor Boiz Auto Repair",
    period: "2020 - 2023",
    proof: ["/images/experience/assistant-1.jpg", "/images/experience/assistant-2.jpg", "/images/experience/assistant-3.jpg"],
    points: [
      "Assisted with bumper lifters, car painting and roof repairs",
      "Hands-on troubleshooting, repairs and maintenance",
      "Organized materials and helped with customer service",
    ],
  },
  // Add OJT / internship here when you have one:
  // { role: "[IT Intern]", org: "[Company]", period: "[2027]", points: ["[What you did]"] },
];

/* ---------------- EDUCATION ---------------- */
export const education = [
  {
    level: "College",
    school: "Global Reciprocal Colleges",
    detail: "BS Information Technology",
    period: "2023 - Present",
    honor: "100% Scholar · MLALAF",
    website: "https://grc.edu.ph/",
    preview: "/images/education/grc.jpg",
  },
  {
    level: "Senior High School",
    school: "Arellano University (Jose Rizal Campus)",
    detail: "HUMSS",
    period: "2021 - 2023",
    website: "https://www.arellano.edu.ph/news/arellano-university-news/chiefs-justice-au-jose-rizal-campus-proudly-welcomes-its-new/",
    preview: "/images/education/arellano.jpg",
  },
  {
    level: "High School",
    school: "Ramon Magsaysay (Cubao) High School",
    detail: "",
    period: "2017 - 2021",
    website: "https://sites.google.com/depedqc.ph/rmchs",
    preview: "/images/education/rmchs.jpg",
  },
];

/* ---------------- CERTIFICATES & SEMINARS ---------------- */
export const certificates = [
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy and OpenEDG Python Institute",
    date: "Nov 2024",
    image: "/images/certificates/python-essentials-1.jpg",
    link: "",
  },
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy and OpenEDG Python Institute",
    date: "Nov 2024",
    image: "/images/certificates/python-essentials-2.jpg",
    link: "",
  },
  {
    // seminar with no certificate: the photo is the event's official class picture
    title: "ASEAN Data Science Explorers Seminar",
    issuer: "Break The Fake Movement, at Global Reciprocal Colleges",
    date: "Jul 2026",
    image: "/images/certificates/asean-data-science-explorers.jpg",
    link: "",
  },
];

/* ---------------- AI CHAT ----------------
   Extra facts the AI assistant can use when visitors ask questions.
   Keep it honest: the AI will only answer from what's in this file. */
export const aiExtraNotes = [
  "Miguelito is interested in back-end development, systems analysis and IT support, but he is not limited to back-end. He is open to front-end, mobile, IT support and other roles, and loves exploring new things as he learns.",
  "He is willing to learn new tools and is currently learning OS installation.",
  "In the Student Concern Management System (hackathon, team CTRL+ALT+DEFEAT), Miguelito was the back-end developer. The only part that was not his was the front-end styling, which a teammate made.",
  "He is a full (100%) scholar of the Motortrade Life and Livelihood Assistance Foundation (MLALAF) in college.",
  "TechWorld (ETPCP-AI) was a 5-person capstone team: Raphael Luther Ravelo (team leader, front-end), Miguelito Chester Pawig (lead developer, system analyst, back-end), Niño Angelo Go (system analyst, back-end, QA), Rhuel Cerda (database designer, back-end, QA) and Marc Adrian Pelayo (front-end, diagrams, technical writer). Miguelito and Mr. Ravelo made the first system flowchart and process flow; Mr. Pelayo drew the final formal diagrams (context diagram, DFDs, activity diagram, ERD). If asked who made the DFDs or ERD, say this honestly.",
  "TechWorld's AI Builder uses Google Gemini, not a self-trained machine learning model. It picks parts from what is in stock and checks CPU socket, RAM type, power supply wattage and budget, with a rule-based engine as backup. The system also has MFA and per-unit serial / IMEI tracking.",
  "TechWorld results: 64 of 64 unit and integration tests passed, 100% user acceptance (350 of 350), and an ISO/IEC 25010 overall rating of 4.49 out of 5 from 37 respondents. Usability scored lowest (4.40), so a first-time tutorial and a better mobile layout are the next improvements. A full case study is on the site at /projects/techworld.",
  "[Add anything else you want the AI to know, e.g. availability, preferred work setup]",
];

export const chatSuggestions = [
  "What did he build for TechWorld?",
  "What are his strongest skills?",
  "Is he open to internships?",
];
