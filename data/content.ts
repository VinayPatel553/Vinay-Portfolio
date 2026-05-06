export const navItems = [
  { label: "Home", href: "hero" },
  { label: "About", href: "about" },
  { label: "Education", href: "education" },
  { label: "Experience", href: "experience" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Certifications", href: "certifications" },
  { label: "Contact", href: "contact" },
] as const;

export const heroContent = {
  name: "Vinay Patel",
  title: "Backend Engineering Intern & MCA Candidate",
  tagline:
    "Crafting intuitive, performant digital experiences with modern web tooling.",
  roles: [
    "Backend Engineer",
    "Aspiring Full-Stack Software Engineer",
    "Cloud & DevOps Enthusiast",
    "AI/ML Application Explorer",
  ],
  resumeUrl: "/VinaykumarPatel_Resume.pdf",
  image: "/profile5.jpg",
  primaryCta: "Download Resume",
  secondaryCta: "Contact Me",
};

// export const aboutContent = {
//   description:
//     "I am an MCA candidate with hands-on experience building responsive dashboards, health-tech apps, and intelligent prediction systems. I enjoy translating complex requirements into delightful user journeys while keeping codebases scalable and accessible.",
//   highlights: [
//     "2+ years of combined academic & internship experience across full-stack projects.",
//     "Comfortable leading UI revamps, API integrations, and delivery pipelines.",
//     "Strong focus on clean code, design systems, and data-driven decision making.",
//   ],
// };

export const aboutContent = {
  description:
    "I am an MCA candidate and Backend Engineering Intern with hands-on experience in building scalable, cloud-native systems, microservices-based architectures, and ML-driven applications. I specialize in designing clean backend architectures, developing production-grade APIs, and deploying reliable systems using Docker, Kubernetes, CI/CD pipelines, and AWS.",
  highlights: [
    "Hands-on experience in software development, microservices-based architecture, serverless architecture, and ML-driven applications through academics, internships, and real-world projects.",
    "Strong exposure to cloud-native development using Docker, Kubernetes, AWS, and CI/CD pipelines for scalable deployments.",
    "Focused on clean code, production-grade full-stack development, system design, and performance optimization for real-world problem solving.",
  ],
};


export const education = [
  {
    school: "MPSTME, NMIMS University",
    degree: "Master of Computer Application (MCA)",
    timeline: "Jul 2024 – Present",
    location: "Mumbai, India",
    details: ["CGPA: 9.07/10 (across three semesters)."],
  },
  {
    school: "SICSR, Symbiosis International University",
    degree: "Bachelor of Computer Application (BCA)",
    timeline: "Sep 2021 – May 2024",
    location: "Pune, India",
    details: ["CGPA: 8.40/10 "],
  },
  // {
  //   school: "Shree Swaminarayan Academy",
  //   degree: "HSC (CBSE)",
  //   timeline: "Apr 2020 – May 2021",
  //   location: "Surat, India",
  //   details: ["Percentage: 84.6%"],
  // },
  // {
  //   school: "Shree Swaminarayan Academy",
  //   degree: "SSC (CBSE)",
  //   timeline: "Apr 2018 – Mar 2019",
  //   location: "Surat, India",
  //   details: ["Percentage: 81.6%"],
  // },
] as const;

// export const experience = [
//   // {
//   //   company: "Maxmedia Academy",
//   //   location: "Remote",
//   //   totalDuration: "Nov 2025 – Present",
//   //   positions: [
//   //     {
//   //       title: "Full Stack Developer",
//   //       employmentType: "Full-time",
//   //       timeline: "Jan 2026 – Present",
//   //       duration: "5 mos",
//   //       achievements: [
//   //         "Owning the core learning dashboard architecture with modular Next.js + Node services.",
//   //         "Shipping CI-integrated content workflows that keep product & ops in sync.",
//   //         "Partnering with design to refine interactions, motion, and overall polish.",
//   //       ],
//   //       stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL"],
//   //     },
//   //     {
//   //       title: "Full Stack Developer Intern",
//   //       employmentType: "Internship",
//   //       timeline: "Nov 2025 – Dec 2025",
//   //       duration: "2 mos",
//   //       achievements: [
//   //         "Prototyped data visualizations and onboarding flows that later moved into production.",
//   //         "Set up reusable UI primitives and API conventions to accelerate the team.",
//   //         "Documented deployment runbooks and observability dashboards for the handoff.",
//   //       ],
//   //       stack: ["Next.js", "Tailwind", "PostgreSQL"],
//   //     },
//   //   ],
//   // },
//   {
//     company: "Infinity Brains Pvt Ltd",
//     location: "Remote",
//     totalDuration: "Dec 2023 – May 2024",
//     positions: [
//       {
//         title: "Frontend Developer Intern",
//         employmentType: "Internship",
//         timeline: "Dec 2023 – May 2024",
//         duration: "6 mos",
//         achievements: [
//           "Delivered Vue.js + Vuex enterprise components with REST APIs while improving load times by 30%.",
//           "Converted Figma layouts into responsive Bootstrap experiences with 95%+ accessibility scores.",
//           "Collaborated through GitHub workflows, reinforcing clean coding and CI-ready commits.",
//         ],
//         stack: ["Vue", "Vuex", "Bootstrap", "REST APIs"],
//       },
//     ],
//   },
  
// ] as const;

export const experience = [
  {
    company: "Elixir Equities Pvt. Ltd.",
    location: "India",
    totalDuration: "Jan 2026 – Present",
    positions: [
      {
        title: "Backend Developer Intern",
        employmentType: "Internship",
        timeline: "Jan 2026 – Present",
        duration: "Ongoing",
        achievements: [
          "Designed and developed robust, scalable APIs using FastAPI, including secure authentication services (OTP, tokenmanagement), enabling a unified backend architecture for the PaisaSmart mobile application.",
          "Implemented schema and data migration strategies across multiple microservices, ensuring production-safe transitions and maintaining data integrity during architecture upgrades",
          "Collaborated on cloud-based deployments using Docker, Kubernetes, AWS, and CI/CD pipelines (GitHub Actions), contributing to stable and reliable production releases.",
          "Led research, design, and implementation of a POC for archiving high-volume data from ScyllaDB to AWS S3 cold storage, improving system scalability, storage efficiency, and performance by 40%.",
          "Resolved critical production issues by debugging and analyzing logs and monitoring metrics in Grafana, identifying root causes and improving backend reliability and system stability.",
        ],
        stack: [
          "Python",
          "FastAPI",
          "Microservices",
          "REST APIs",
          "PostgreSQL",
          "ScyllaDB",
          "MongoDB",
          "DuckDB",
          "Docker",
          "Kubernetes",
          "AWS",
          "S3",
          "GitHub Actions",
          "CI/CD",
        ],
      },
    ],
  },
  {
    company: "Infinity Brains Pvt Ltd",
    location: "Remote",
    totalDuration: "Dec 2023 – May 2024",
    positions: [
      {
        title: "Frontend Developer Intern",
        employmentType: "Internship",
        timeline: "Dec 2023 – May 2024",
        duration: "6 mos",
        achievements: [
          "Developed dynamic and scalable frontend components using Vue.js and Vuex, integrating RESTful APIs to deliver seamless user experiences across client projects.",
          "Translated Figma UI/UX designs into fully responsive web applications using Bootstrap, ensuring cross-browser compatibility and consistent performance across 95% of target devices.",
          "Implemented performance-optimized features such as infinite scrolling, improving page load times by 30% and enhancing user engagement.",
          "Maintained clean, modular code with regular GitHub commits, enabling efficient collaboration, version control, and timely project delivery.",
        ],
        stack: ["Vue", "Vuex", "Bootstrap", "REST APIs", "GitHub", "Postman"],
      },
    ],
  },
] as const;


// export const projects = [
//   {
//     title: "Heart Attack Prediction System",
//     description:
//       "ML-based prediction system leveraging Kaggle datasets and Random Forest + Logistic Regression to forecast risk scores with a Streamlit UI.",
//     tech: ["Python", "Streamlit", "scikit-learn", "Matplotlib", "Seaborn"],
//     year: "Feb 2025",
//     links: [
//       { label: "GitHub", url: "https://github.com/VinayPatel553/Heart-Attack-Prediction-System.git" },
//       {
//         label: "Live Demo",
//         url: "https://share.streamlit.io/placeholder/heart-attack",
//       },
//     ],
//   },
//   {
//     title: "Athlete Health Monitoring Dashboard",
//     description:
//       "Real-time dashboard simulating athlete vitals with secure onboarding, season planning tools, and anomaly detection for wellness staff.",
//     tech: ["React", "Node.js", "Express.js", "MongoDB"],
//     year: "Feb 2025",
//     links: [{ label: "GitHub", url: "https://github.com/VinayPatel553" }],
//   },
//   {
//     title: "Pharma Plus – Pharmacy Management",
//     description:
//       "Spring Boot web app digitizing medication inventory, supplier procurement, and invoice reporting for local chemists.",
//     tech: ["Spring Boot", "MySQL", "Bootstrap"],
//     year: "Feb 2025",
//     links: [{ label: "GitHub", url: "https://github.com/VinayPatel553/VinayPatel553-Pharma-Plus-Pharmacy-Management-System.git" }],
//   },
//   {
//     title: "Sangeet – Music Player App",
//     description:
//       "Android music player with Firebase auth, offline playlists, and a refined material interface optimized for commuters.",
//     tech: ["Android", "Firebase", "SQLite", "REST APIs"],
//     year: "Feb 2025",
//     links: [{ label: "GitHub", url: "https://github.com/VinayPatel553/Sangeet-Music-Player-App.git" }],
//   },
// ] as const;
export const projects = [
  
  {
    title: "BeachGuardians – Smart Beach Cleanup Platform",
    description:
      "Serverless full-stack AI-powered web application to organize and manage beach cleanup drives. Features include volunteer registration, event creation, real-time participation tracking, AI-generated certificates, automated email notifications, and responsive UI. Built with a serverless backend on Firebase and deployed on Vercel.",
    tech: [
      "React",
      "Next.js",
      "Firebase",
      "Serverless",
      "AI Integration",
      "Vercel",
      "Tailwind CSS",
    ],
    year: "Apr 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553/beachguardians",
      },
      {
        label: "Live Demo",
        url: "https://beachguardians.vercel.app/",
      },
    ],
  },

  {
    title: "Inventory Management System (Microservices)",
    description:
      "Enterprise-grade Inventory Management System built using Spring Boot microservices architecture. Designed independent Product, Supplier, Stock, and Order services with OpenFeign-based communication, centralized API Gateway, Eureka service discovery, and real-time monitoring using Prometheus and Grafana. Containerized with Docker and deployed on Kubernetes, hosted on AWS EC2.",
    tech: [
      "Java",
      "Spring Boot",
      "Microservices",
      "MySQL",
      "OpenFeign",
      "Eureka",
      "API Gateway",
      "Docker",
      "Kubernetes",
      "AWS EC2",
      "Prometheus",
      "Grafana",
      "React",
    ],
    year: "Apr 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553/msa-ims",
      },
    ],
  },

  {
    title: "Heart Attack Prediction System",
    description:
      "ML-based healthcare risk prediction system where users can input real blood report values to assess heart attack risk. Implemented end-to-end ML pipeline with EDA, feature engineering, multiple classifiers, and performance evaluation via accuracy, precision, recall, F1-score, and confusion matrix, delivered through a Streamlit web app.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
    year: "Mar 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553/Heart-Attack-Prediction-System",
      },
      {
        label: "Live Demo",
        url: "https://heart-attack-prediction-system-1.streamlit.app/",
      },
    ],
  },


  {
    title: "Athlete Health Monitoring Dashboard",
    description:
      "Real-time health monitoring dashboard simulating athlete vitals with secure authentication, season planning tools, and anomaly detection support for wellness staff.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    year: "Feb 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553",
      },
    ],
  },

  {
    title: "Pharma Plus – Pharmacy Management",
    description:
      "Spring Boot web application digitizing medication inventory, supplier procurement, billing, and invoice reporting for local pharmacies.",
    tech: ["Spring Boot", "MySQL", "Bootstrap"],
    year: "Feb 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553/VinayPatel553-Pharma-Plus-Pharmacy-Management-System.git",
      },
    ],
  },

  {
    title: "Sangeet – Music Player App",
    description:
      "Android-based music player application featuring Firebase authentication, offline playlists, media controls, and a clean Material UI optimized for everyday users.",
    tech: ["Android", "Firebase", "SQLite", "REST APIs"],
    year: "Feb 2025",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/VinayPatel553/Sangeet-Music-Player-App.git",
      },
    ],
  },
] as const;


// export const skills = [
//   {
//     category: "Languages",
//     items: [
//       { name: "Java" },
//       { name: "Python" },
//       { name: "JavaScript" },
//       { name: "HTML/CSS" },
//       { name: "PHP" },
//     ],
//   },
//   {
//     category: "Frameworks",
//     items: [
//       { name: "React.js / Next.js" },
//       { name: "Node.js & Express" },
//       { name: "Vue.js" },
//       { name: "Spring Boot" },
//       { name: "Bootstrap" },
//     ],
//   },
//   {
//     category: "Data & Cloud",
//     items: [
//       { name: "MySQL" },
//       { name: "MongoDB" },
//       { name: "Firebase" },
//       { name: "Oracle Cloud" },
//     ],
//   },
//   {
//     category: "Tools",
//     items: [
//       { name: "Git & GitHub" },
//       { name: "VS Code" },
//       { name: "Android Studio" },
//       { name: "Figma" },
//     ],
//   },
// ] as const;

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "Java" },
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "HTML/CSS" },
      { name: "PHP" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
      { name: "Vue.js" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Spring Boot" },
      { name: "FastAPI" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "OpenFeign" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "ScyllaDB" },
      { name: "DuckDB" },
      { name: "Firebase (Cloud Firestore)" },
      { name: "SQLite" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS" },
      { name: "Oracle Cloud" },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Jenkins" },
      { name: "Github Actions" },
      { name: "CI/CD Pipelines" },
    ],
  },
  {
    category: "Microservices & Monitoring",
    items: [
      { name: "Microservices Architecture" },
      { name: "Eureka Service Discovery" },
      { name: "API Gateway" },
      { name: "Prometheus" },
      { name: "Grafana" },
    ],
  },
  {
    category: "Machine Learning",
    items: [
      { name: "scikit-learn" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "EDA & Feature Engineering" },
      { name: "Model Evaluation Metrics" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git & GitHub" },
      { name: "Claude" },
      { name: "Codex" },
      { name: "VS Code" },
      { name: "IntelliJ IDEA" },
      { name: "Eclipse" },
      { name: "Google Colab" },
      { name: "Firebase" },
      { name: "Android Studio" },
      { name: "Postman" },
      { name: "Figma" },
    ],
  },
] as const;

export const certifications = [
  {
    name: "AWS Academy Graduate - Cloud Architecting",
    issuer: "Amazon Web Services (AWS)",
    year: "2025",
    link: "https://www.credly.com/badges/9996aae8-be5b-4709-9848-bbf8b5eb251f/print",
  },
  {
    name: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=11F474678E7B40EE1A2CB6FC851005B006646E5B45CF6037DEB4E015948C0787",
  },
  {
    name: "AI for Business, Intellicogent and Ethics",
    issuer: "Coursera",
    year: "2023",
    link: "https://www.coursera.org/account/accomplishments/verify/C9YEX3AMWN5S",
  },
  {
    name: "IoT Wireless & Cloud Computing Engineering Technologies",
    issuer: "Coursera",
    year: "2023",
    link: "https://www.coursera.org/account/accomplishments/certificate/U6CRD7NWKDM5",
  },
] as const;

export const contactInfo = {
  email: "vinay.vp477@gmail.com",
  phone: "+91-8799297590",
  location: "Surat, Gujarat, India",
};

export const socialLinks = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/vinay-patel-460b34199",
    handle: "@vinayapatel",
  },
  {
    label: "GitHub",
    url: "https://github.com/VinayPatel553",
    handle: "@VinayPatel553",
  },
] as const;

