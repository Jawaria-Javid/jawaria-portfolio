/* =========================================================
   PORTFOLIO DATA — edit this file to update the website.
   Everything on the page is rendered from these objects.
   ========================================================= */

const PROFILE = {
  name: "Jawaria Javid",
  nickname: "Jiya",
  title: "Computer Science Student",
  company: { name: "SAMUFORGE", role: "Managing Director", url: "https://samuforge.com", logo: "assets/logos/orgs/samuforge.svg" },
  roles: [
    "Software Developer",
    "Flutter App Developer",
    "AI & Deep Learning Researcher",
    "Data Analysis Enthusiast",
  ],
  location: "Peshawar, Pakistan",
  timezone: "Asia/Karachi",
  email: "Khanjawaria16@gmail.com",
  phone: "+92 342 1564229",
  github: "https://github.com/Jawaria-Javid",
  // linkedin: "https://www.linkedin.com/in/your-profile",   // add when available
  photo: "assets/images/profile-web.jpg",
  cv: "assets/documents/Jawaria_Javid_CV.pdf",
  status: "Open to internships & collaborations",
  languages: ["English", "Urdu"],
  about: [
    "I'm a Computer Science undergraduate at UET Peshawar with hands-on experience in software development, mobile application development, research and data analysis.",
    "I'm also the Managing Director of SAMUFORGE (samuforge.com), a technology studio that engineers ideas into reality. We build mobile apps, websites and online stores, and help businesses make sense of their data with Excel and Power BI.",
    "I've set up Firebase and integrated authentication in my Flutter project ServeNear, co-authored a deep-learning research paper presented at ICCRIDM-2026, and earned Microsoft certifications in Excel and Power BI.",
    "I enjoy building reliable, user-focused applications and using data to uncover meaningful insights — with a little bit of sparkle along the way. ✨",
  ],
};

const STATS = [
  { value: 5, label: "Projects & Research", icon: "💻" },
  { value: 5, label: "Certificates", icon: "🎀" },
  { value: 1, label: "Published Paper", icon: "📄" },
  { value: 1, label: "International Internship", icon: "🌍" },
];

const SKILLS = [
  {
    category: "Programming",
    items: [
      { name: "Java", logo: "assets/logos/tech/java.svg" },
      { name: "Python", logo: "assets/logos/tech/python.svg" },
      { name: "C", logo: "assets/logos/tech/c.svg" },
      { name: "C++", logo: "assets/logos/tech/cplusplus.svg" },
      { name: "JavaScript", logo: "assets/logos/tech/javascript.svg" },
      { name: "Dart", logo: "assets/logos/tech/dart.svg" },
    ],
  },
  {
    category: "Mobile & Web",
    items: [
      { name: "Flutter", logo: "assets/logos/tech/flutter.svg" },
      { name: "HTML5", logo: "assets/logos/tech/html5.svg" },
      { name: "CSS3", logo: "assets/logos/tech/css3.svg" },
      { name: "Mobile UI", emoji: "📱" },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Firebase", logo: "assets/logos/tech/firebase.svg" },
      { name: "Firebase Auth", emoji: "🔐" },
      { name: "MySQL", logo: "assets/logos/tech/mysql.svg" },
      { name: "SQL", emoji: "🗃️" },
    ],
  },
  {
    category: "AI & Data",
    items: [
      { name: "Power BI", logo: "assets/logos/tech/powerbi.svg" },
      { name: "Excel", logo: "assets/logos/tech/excel.svg" },
      { name: "Deep Learning", logo: "assets/logos/tech/pytorch.svg" },
      { name: "Machine Learning", logo: "assets/logos/tech/tensorflow.svg" },
      { name: "Computer Vision", logo: "assets/logos/tech/opencv.svg" },
      { name: "NLP", emoji: "💬" },
    ],
  },
  {
    category: "Core CS & Tools",
    items: [
      { name: "Git", logo: "assets/logos/tech/git.svg" },
      { name: "GitHub", logo: "assets/logos/tech/github.svg" },
      { name: "OOP", emoji: "🧩" },
      { name: "DSA", emoji: "🌳" },
      { name: "Operating Systems", emoji: "🖥️" },
      { name: "Networking", emoji: "🌐" },
      { name: "Cybersecurity", emoji: "🛡️" },
    ],
  },
];

const TIMELINE = [
  {
    date: "Present",
    title: "Managing Director",
    org: "SAMUFORGE · samuforge.com",
    logo: "assets/logos/orgs/samuforge.svg",
    link: "https://samuforge.com",
    type: "leadership",
    text: "Leading a technology studio that engineers ideas into reality across mobile, web, data and commerce: Flutter apps, full-stack websites, online stores, and Excel / Power BI dashboards and reports for businesses.",
  },
  {
    date: "Nov 2026",
    title: "Research Paper Author — ICCRIDM-2026",
    org: "Dept. of Civil Engineering, UET Peshawar",
    logo: "assets/logos/orgs/oric-uet.png",
    type: "research",
    text: "Presented “Deep Learning-Based Crack Segmentation and Width Quantification for Structural Health Monitoring” on 12–13 November 2026 and received a Certificate of Appreciation.",
  },
  {
    date: "Jun – Aug 2026",
    title: "Microsoft Data Analysis Certifications",
    org: "Microsoft · Coursera",
    logo: "assets/logos/orgs/microsoft.svg",
    type: "learning",
    text: "Completed courses in Excel formulas & functions, preparing data for analysis with Excel, and harnessing the power of data with Power BI.",
  },
  {
    date: "Jul – Sep 2025",
    title: "Intern",
    org: "Ocular Imaging Research and Reading Center (OIRRC) · Sunnyvale, California, USA",
    logo: "assets/logos/orgs/oirrc.png",
    type: "work",
    text: "Completed an internship from 10 July to 10 September 2025, gaining practical experience and exposure to a professional, international work environment.",
  },
  {
    date: "2024 – 2028",
    title: "BS Computer Science",
    org: "University of Engineering and Technology, Peshawar",
    logo: "assets/logos/orgs/uet-peshawar.png",
    type: "education",
    text: "Studying core computer science — OOP, data structures & algorithms, operating systems, networking, databases and cybersecurity. Expected graduation 2028.",
  },
];

const PROJECTS = [
  {
    title: "ServeNear",
    subtitle: "Local Services Marketplace App",
    category: "mobile",
    emoji: "📍",
    status: "In development",
    tags: ["Flutter", "Dart", "Firebase"],
    summary: "A cross-platform app connecting customers with nearby service professionals.",
    details: [
      "Three roles: customer, service provider and admin.",
      "Service listings and complete booking workflows.",
      "Firebase project setup and Firebase Authentication integration.",
      "Built with Flutter for Android & iOS from a single codebase.",
    ],
  },
  {
    title: "Crack Segmentation & Width Quantification",
    subtitle: "Published Research · ICCRIDM-2026",
    category: "ai research",
    emoji: "🏗️",
    status: "Presented Nov 2026",
    tags: ["Deep Learning", "Segmentation", "Computer Vision"],
    summary: "Deep learning for structural health monitoring — finding cracks and measuring their width.",
    details: [
      "Pixel-level crack segmentation on structural surface images.",
      "Width quantification to assess damage severity.",
      "Presented at the 4th International Conference on Climate Resilient Infrastructure & Disaster Management, UET Peshawar.",
      "Awarded a Certificate of Appreciation for paper authorship.",
    ],
  },
  {
    title: "Human vs AI-Generated Text",
    subtitle: "Multi-Class Text Detection",
    category: "ai",
    emoji: "🤖",
    status: "Completed",
    tags: ["Python", "NLP", "TF-IDF", "SVM", "LSTM"],
    summary: "Classifying whether text was written by a human or generated by AI.",
    details: [
      "Text pre-processing and TF-IDF feature extraction.",
      "Classical ML baseline with Support Vector Machines.",
      "Sequence modelling with LSTM neural networks.",
      "Comparison of model performance across classes.",
    ],
  },
  {
    title: "Capsule Endoscopy Classification",
    subtitle: "Medical Image Analysis",
    category: "ai",
    emoji: "🩺",
    status: "Completed",
    tags: ["Computer Vision", "YOLOv8", "Deep Learning"],
    summary: "Classifying gastrointestinal images from capsule endoscopy using YOLOv8.",
    details: [
      "Worked with medical image datasets of the GI tract.",
      "Data augmentation to improve generalisation.",
      "YOLOv8-based classification pipeline.",
    ],
  },
  {
    title: "SimuEats",
    subtitle: "Food Delivery App Simulation",
    category: "desktop",
    emoji: "🍰",
    status: "Completed",
    tags: ["Java", "OOP", "GUI"],
    summary: "A food delivery simulation with menus, customers and order management.",
    details: [
      "Menu browsing, customer management and order tracking.",
      "Designed around core OOP principles — encapsulation, inheritance, polymorphism.",
      "Desktop graphical user interface in Java.",
    ],
  },
];

const PROJECT_FILTERS = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile" },
  { key: "ai", label: "AI / ML" },
  { key: "research", label: "Research" },
  { key: "desktop", label: "Desktop" },
];

const CERTIFICATES = [
  {
    title: "Certificate of Appreciation — Paper Author",
    issuer: "ICCRIDM-2026 · UET Peshawar",
    date: "Nov 2026",
    logo: "assets/logos/orgs/uet-peshawar.png",
    preview: "assets/certificates/previews/iccridm-2026-certificate-of-appreciation.jpg",
    pdf: "assets/certificates/pdf/iccridm-2026-certificate-of-appreciation.pdf",
  },
  {
    title: "Harnessing the Power of Data with Power BI",
    issuer: "Microsoft · Coursera",
    date: "Aug 2026",
    logo: "assets/logos/orgs/microsoft.svg",
    preview: "assets/certificates/previews/coursera-microsoft-power-bi.jpg",
    pdf: "assets/certificates/pdf/coursera-microsoft-power-bi.pdf",
    verify: "https://coursera.org/verify/E7CDXMP40PQL",
  },
  {
    title: "Preparing Data for Analysis with Microsoft Excel",
    issuer: "Microsoft · Coursera",
    date: "Jul 2026",
    logo: "assets/logos/orgs/microsoft.svg",
    preview: "assets/certificates/previews/coursera-microsoft-excel-data-preparation.jpg",
    pdf: "assets/certificates/pdf/coursera-microsoft-excel-data-preparation.pdf",
    verify: "https://coursera.org/verify/Y1UUPCEDF7GV",
  },
  {
    title: "Using Basic Formulas and Functions in Microsoft Excel",
    issuer: "Coursera Project",
    date: "Jun 2026",
    logo: "assets/logos/orgs/coursera.svg",
    preview: "assets/certificates/previews/coursera-excel-basic-formulas-functions.jpg",
    pdf: "assets/certificates/pdf/coursera-excel-basic-formulas-functions.pdf",
    verify: "https://coursera.org/verify/7LMT0MQIAY7C",
  },
  {
    title: "Internship Verification Letter",
    issuer: "OIRRC · Sunnyvale, California",
    date: "Sep 2025",
    logo: "assets/logos/orgs/oirrc.png",
    preview: "assets/certificates/previews/oirrc-internship-verification-2025.jpg",
    pdf: "assets/certificates/pdf/oirrc-internship-verification-2025.pdf",
  },
];

/* Little assistant — keyword → answer */
const BOT_REPLIES = [
  { keys: ["hi", "hello", "hey", "salam", "assalam"], answer: "Hi there! 🌸 I'm Jiya's little helper. Ask me about her company SAMUFORGE, skills, projects, research, internship, certificates or how to contact her!" },
  { keys: ["skill", "tech", "language", "stack", "know"], answer: "Jawaria works with Java, Python, C/C++, JavaScript and Dart, builds apps in Flutter with Firebase, uses SQL/MySQL, and analyses data with Excel & Power BI. 💻" },
  { keys: ["project", "work", "built", "app", "servenear"], answer: "Highlights: ServeNear (Flutter + Firebase marketplace app), a human-vs-AI text detector (NLP, SVM, LSTM), capsule endoscopy classification (YOLOv8), and SimuEats (Java OOP). Scroll to Projects to explore! 🎀" },
  { keys: ["research", "paper", "publication", "crack", "iccridm"], answer: "She authored “Deep Learning-Based Crack Segmentation and Width Quantification for Structural Health Monitoring”, presented at ICCRIDM-2026 (UET Peshawar, 12–13 Nov 2026). 📄" },
  { keys: ["intern", "experience", "oirrc", "job"], answer: "She interned at the Ocular Imaging Research and Reading Center (OIRRC), Sunnyvale, California, from 10 July to 10 September 2025. 🌍" },
  { keys: ["certif", "course", "coursera", "microsoft", "power bi", "excel"], answer: "She holds Microsoft/Coursera certificates in Power BI and Excel data preparation, plus a Coursera project in Excel formulas — all verifiable in the Certificates section. 🏅" },
  { keys: ["samuforge", "company", "director", "business", "studio", "agency", "service"], answer: "Jawaria is the Managing Director of SAMUFORGE (samuforge.com), a studio that builds mobile apps, websites and online stores, and turns business data into Excel & Power BI dashboards. 🚀" },
  { keys: ["study", "education", "university", "uet", "degree"], answer: "She's pursuing a BS in Computer Science at UET Peshawar (2024 – 2028). 🎓" },
  { keys: ["contact", "email", "hire", "reach", "phone", "mail"], answer: "You can email her at Khanjawaria16@gmail.com or use the contact form at the bottom of the page. She's open to internships & collaborations! 💌" },
  { keys: ["cv", "resume"], answer: "You can download her CV with the “Download CV” button at the top of the page. 📎" },
  { keys: ["thank", "thanks", "bye"], answer: "You're welcome! Have a lovely day 💕" },
];
