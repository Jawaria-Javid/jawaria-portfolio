/* =========================================================
   PORTFOLIO DATA — edit this file to update the website.
   Everything on the page is rendered from these objects.
   ========================================================= */

const PROFILE = {
  name: "Jawaria Javid",
  title: "Managing Director, SAMUFORGE · Computer Science, UET Peshawar",
  company: { name: "SAMUFORGE", role: "Managing Director", url: "https://samuforge.com", logo: "assets/logos/orgs/samuforge.svg" },
  roles: [
    "Software & Mobile App Developer",
    "Deep Learning Researcher",
    "Data Analysis & BI",
  ],
  location: "Peshawar, Pakistan",
  timezone: "Asia/Karachi",
  email: "Khanjawaria16@gmail.com",
  phone: "+92 342 1564229",
  github: "https://github.com/Jawaria-Javid",
  // linkedin: "https://www.linkedin.com/in/your-profile",   // add when available
  photo: "assets/images/profile-web.jpg",
  cv: "assets/documents/Jawaria_Javid_CV.pdf",
  about: [
    "I am the Managing Director of SAMUFORGE, a technology studio that builds mobile apps, websites and online stores, and helps businesses turn scattered data into reliable reports and dashboards with Excel and Power BI.",
    "Alongside this, I am pursuing a BS in Computer Science at the University of Engineering and Technology, Peshawar. My work spans cross-platform development with Flutter and Firebase, applied deep learning, and data analysis.",
    "I co-authored a peer-reviewed conference paper on deep-learning-based crack segmentation for structural health monitoring (ICCRIDM-2026), and completed an internship with the Ocular Imaging Research and Reading Center in Sunnyvale, California.",
  ],
};

const STATS = [
  { value: 5, suffix: "", label: "Projects & research works" },
  { value: 5, suffix: "", label: "Certifications & awards" },
  { value: 1, suffix: "", label: "Conference paper published" },
  { value: 6, suffix: "+", label: "Programming languages" },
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
      { name: "Mobile UI Development", logo: "assets/logos/tech/mobile-ui.svg" },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Firebase", logo: "assets/logos/tech/firebase.svg" },
      { name: "Firebase Authentication", logo: "assets/logos/tech/firebase-auth.svg" },
      { name: "MySQL", logo: "assets/logos/tech/mysql.svg" },
      { name: "SQL", logo: "assets/logos/tech/sql.svg" },
    ],
  },
  {
    category: "AI & Data",
    items: [
      { name: "Power BI", logo: "assets/logos/tech/powerbi.svg" },
      { name: "Microsoft Excel", logo: "assets/logos/tech/excel.svg" },
      { name: "Deep Learning", logo: "assets/logos/tech/pytorch.svg" },
      { name: "Machine Learning", logo: "assets/logos/tech/tensorflow.svg" },
      { name: "Computer Vision", logo: "assets/logos/tech/opencv.svg" },
      { name: "NLP", logo: "assets/logos/tech/nlp.svg" },
    ],
  },
  {
    category: "Core CS & Tools",
    items: [
      { name: "Git", logo: "assets/logos/tech/git.svg" },
      { name: "GitHub", logo: "assets/logos/tech/github.svg" },
      { name: "OOP", logo: "assets/logos/tech/oop.svg" },
      { name: "Data Structures & Algorithms", logo: "assets/logos/tech/dsa.svg" },
      { name: "Operating Systems", logo: "assets/logos/tech/operating-systems.svg" },
      { name: "Networking", logo: "assets/logos/tech/networking.svg" },
      { name: "Cybersecurity Basics", logo: "assets/logos/tech/cybersecurity.svg" },
    ],
  },
];

const TIMELINE = [
  {
    date: "Present",
    title: "Managing Director",
    org: "SAMUFORGE",
    place: "samuforge.com",
    logo: "assets/logos/orgs/samuforge.svg",
    link: "https://samuforge.com",
    type: "Leadership",
    points: [
      "Lead a technology studio delivering mobile apps (Flutter), full-stack websites and e-commerce stores.",
      "Oversee data and business-intelligence services: Excel solutions, Power BI dashboards and statistical reporting.",
    ],
  },
  {
    date: "Nov 2026",
    title: "Conference Paper Author",
    org: "ICCRIDM-2026",
    place: "Department of Civil Engineering, UET Peshawar",
    logo: "assets/logos/orgs/oric-uet.png",
    type: "Research",
    points: [
      "Presented “Deep Learning-Based Crack Segmentation and Width Quantification for Structural Health Monitoring” at the 4th International Conference on Climate Resilient Infrastructure & Disaster Management, 12–13 November 2026.",
      "Received a Certificate of Appreciation for paper authorship.",
    ],
  },
  {
    date: "Jul 2025 – Sep 2025",
    title: "Intern",
    org: "Ocular Imaging Research and Reading Center (OIRRC)",
    place: "Sunnyvale, California, USA",
    logo: "assets/logos/orgs/oirrc-icon.png",
    type: "Experience",
    points: [
      "Completed an internship from 10 July to 10 September 2025, gaining practical experience in an international, professional research environment.",
    ],
  },
  {
    date: "2024 – 2028",
    title: "BS Computer Science",
    org: "University of Engineering and Technology, Peshawar",
    place: "Expected graduation 2028",
    logo: "assets/logos/orgs/uet-peshawar.png",
    type: "Education",
    points: [
      "Coursework in object-oriented programming, data structures & algorithms, operating systems, networking, databases and cybersecurity.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Fyltrix",
    subtitle: "Private file converter for Windows & Linux",
    category: "desktop",
    icon: "assets/projects/fyltrix-icon.png",
    image: "assets/projects/fyltrix-home.jpg",
    imageAlt: "Fyltrix home screen: a drop area for files and a tile for each tool",
    status: "Released · v0.1.0",
    tags: ["Python", "FastAPI", "React", "TypeScript", "Electron"],
    summary: "A desktop app that converts images, PDFs and Office files on your own computer. Nothing is uploaded.",
    details: [
      "Images: convert, resize and compress, including iPhone HEIC photos.",
      "Passport photos cropped to official sizes, with printable A4 and Letter sheets.",
      "PDF tools: merge, split, reorder pages, compress, and add or remove passwords.",
      "Office to PDF and PDF to Word; macros never run.",
      "Each job runs in its own process with time and memory limits, so a damaged file can't crash the app.",
      "Built with Muhammad Saad Afridi.",
    ],
    downloads: [
      { label: "Download for Windows", note: "Installer · 148 MB", href: "https://github.com/MuhammadAfridi1/Fyltrix/releases/latest/download/Fyltrix-Windows-Setup.exe", primary: true },
      { label: "Download for Linux", note: ".deb for Ubuntu, Debian, Mint · 138 MB", href: "https://github.com/MuhammadAfridi1/Fyltrix/releases/latest/download/Fyltrix-Linux.deb" },
    ],
    moreDownloads: [
      { label: "Windows portable (no install)", href: "https://github.com/MuhammadAfridi1/Fyltrix/releases/latest/download/Fyltrix-Windows-Portable.exe" },
      { label: "Linux AppImage", href: "https://github.com/MuhammadAfridi1/Fyltrix/releases/latest/download/Fyltrix-Linux.AppImage" },
    ],
    source: "https://github.com/Jawaria-Javid/Fyltrix",
  },
  {
    title: "ServeNear",
    subtitle: "Local services marketplace app",
    category: "mobile",
    icon: "assets/logos/tech/flutter.svg",
    status: "In development",
    tags: ["Flutter", "Dart", "Firebase"],
    summary: "A cross-platform mobile app connecting customers with nearby service professionals.",
    details: [
      "Three user roles: customer, service provider and administrator.",
      "Service listings and end-to-end booking workflows.",
      "Firebase project setup and Firebase Authentication integration.",
      "Single Flutter codebase targeting Android and iOS.",
    ],
  },
  {
    title: "Crack Segmentation & Width Quantification",
    subtitle: "Conference paper · ICCRIDM-2026",
    category: "ai research",
    icon: "assets/logos/tech/pytorch.svg",
    status: "Published",
    tags: ["Deep Learning", "Semantic Segmentation", "Computer Vision"],
    summary: "Deep-learning pipeline for structural health monitoring: detecting surface cracks and measuring their width.",
    details: [
      "Pixel-level crack segmentation on images of structural surfaces.",
      "Crack-width quantification to support damage-severity assessment.",
      "Presented at the 4th International Conference on Climate Resilient Infrastructure & Disaster Management, UET Peshawar (12–13 Nov 2026).",
      "Recognised with a Certificate of Appreciation for authorship.",
    ],
  },
  {
    title: "Human vs AI-Generated Text Detection",
    subtitle: "Multi-class text classification",
    category: "ai",
    icon: "assets/logos/tech/python.svg",
    status: "Completed",
    tags: ["Python", "NLP", "TF-IDF", "SVM", "LSTM"],
    summary: "Machine-learning models that distinguish human-written text from AI-generated text.",
    details: [
      "Text pre-processing and TF-IDF feature extraction.",
      "Support Vector Machine baseline for classical classification.",
      "LSTM network for sequence-based modelling.",
      "Comparative evaluation of model performance across classes.",
    ],
  },
  {
    title: "Capsule Endoscopy Image Classification",
    subtitle: "Medical computer vision",
    category: "ai",
    icon: "assets/logos/tech/opencv.svg",
    status: "Completed",
    tags: ["Computer Vision", "YOLOv8", "Deep Learning"],
    summary: "Classification of gastrointestinal images from capsule endoscopy using a YOLOv8-based approach.",
    details: [
      "Worked with medical image datasets of the gastrointestinal tract.",
      "Data augmentation to improve model generalisation.",
      "YOLOv8-based classification pipeline.",
    ],
  },
  {
    title: "SimuEats",
    subtitle: "Food delivery simulation",
    category: "desktop",
    icon: "assets/logos/tech/java.svg",
    status: "Completed",
    tags: ["Java", "OOP", "GUI"],
    summary: "A desktop food-delivery simulation with menu, customer and order management.",
    details: [
      "Menu browsing, customer management and order tracking.",
      "Designed around encapsulation, inheritance and polymorphism.",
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
    logo: "assets/logos/orgs/oirrc-icon.png",
    preview: "assets/certificates/previews/oirrc-internship-verification-2025.jpg",
    pdf: "assets/certificates/pdf/oirrc-internship-verification-2025.pdf",
  },
];

/* Portfolio assistant — keyword → answer (first match wins) */
const BOT_REPLIES = [
  { keys: ["samuforge", "company", "director", "business", "studio", "agency", "service"], answer: "Jawaria is the Managing Director of SAMUFORGE (samuforge.com), a technology studio that builds mobile apps, websites and online stores, and delivers Excel and Power BI data solutions for businesses." },
  { keys: ["research", "paper", "publication", "crack", "iccridm", "conference"], answer: "She co-authored “Deep Learning-Based Crack Segmentation and Width Quantification for Structural Health Monitoring”, presented at ICCRIDM-2026, UET Peshawar (12–13 November 2026)." },
  { keys: ["intern", "experience", "oirrc"], answer: "She completed an internship at the Ocular Imaging Research and Reading Center (OIRRC), Sunnyvale, California, from 10 July to 10 September 2025." },
  { keys: ["skill", "tech", "language", "stack"], answer: "Languages: Java, Python, C, C++, JavaScript and Dart. Development: Flutter, Firebase, SQL/MySQL. Data: Excel and Power BI. AI: deep learning, computer vision and NLP." },
  { keys: ["project", "built", "app", "servenear", "portfolio"], answer: "Key projects: ServeNear (Flutter + Firebase marketplace app), human vs AI-generated text detection (NLP, SVM, LSTM), capsule endoscopy image classification (YOLOv8) and SimuEats (Java, OOP). See the Projects section for details." },
  { keys: ["certif", "course", "coursera", "microsoft", "power bi", "excel"], answer: "Certifications include Microsoft’s Power BI and Excel data-preparation courses (via Coursera) and a Coursera project on Excel formulas and functions. Each can be verified from the Certifications section." },
  { keys: ["study", "education", "university", "uet", "degree"], answer: "She is pursuing a BS in Computer Science at the University of Engineering and Technology, Peshawar (2024 – 2028)." },
  { keys: ["contact", "email", "hire", "reach", "phone", "mail", "available"], answer: "You can email Jawaria at Khanjawaria16@gmail.com or use the contact form at the end of the page. She is open to internships, collaborations and client projects." },
  { keys: ["cv", "resume"], answer: "Her CV is available from the “Download CV” button at the top of the page." },
  { keys: ["hi", "hello", "hey", "salam", "assalam"], answer: "Hello. I can answer questions about Jawaria’s role at SAMUFORGE, her research, experience, projects, skills and certifications." },
  { keys: ["thank", "thanks", "bye"], answer: "You’re welcome. Feel free to get in touch through the contact section." },
];
