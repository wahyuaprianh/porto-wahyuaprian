// Portfolio Configuration Data - Wahyu Aprian Hadiansyah
window.portfolioData = {
  profile: {
    name: "Wahyu Aprian Hadiansyah",
    firstName: "Wahyu",
    logoText: "W.A.H",
    title: "System Analyst | Web Developer | Data Scientist",
    tagline: "Graduate student at Gunadarma University Information Systems study program who designs scalable web architectures, analyzes complex data, and implements intelligent systems.",
    availability: "Open for freelance & full-time work",
    clientsSnippet: "BNSP Certified System Analyst & Graduate from <strong>Universitas Gunadarma</strong>.",
    socials: {
      linkedin: "https://www.linkedin.com/in/wahyuaprianhadiansyah",
      instagram: "https://instagram.com/wahyuaprianh",
      github: "https://github.com/wahyuaprianh",
      email: "mailto:wahyuaprian33@gmail.com"
    },
    heroImage: "assets/images/profile-hero.png",
    aboutImage: "assets/images/profile-about.png"
  },
  
  principles: {
    title: "My Principles",
    description: "I balance robust system analysis (BNSP Certified) with responsive web engineering and advanced NLP modeling to deliver clean, scalable, and intelligent software systems.",
    list: [
      { id: "sys-analyst", name: "System Analysis", category: "dev", icon: "zap", color: "orange" },
      { id: "web-dev", name: "Fullstack Web Dev", category: "dev", icon: "zap", color: "blue" },
      { id: "data-science", name: "Data Science & NLP", category: "ops", icon: "zap", color: "black" },
      { id: "uiux-design", name: "UI/UX Design", category: "ops", icon: "sparkles", color: "yellow" },
      { id: "api-eng", name: "API Engineering", category: "dev", icon: "sparkles", color: "pink" },
      { id: "webgis", name: "GIS & WebGIS SINTA", category: "dev", icon: "plus", color: "green" }
    ]
  },

  skills: {
    title: "Tech Stack & Tools",
    description: "Languages, frameworks, databases, and modeling tools that I use to design and build reliable digital systems.",
    list: [
      { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "CodeIgniter", icon: "https://cdn.simpleicons.org/codeigniter/EE4326" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", icon: "assets/images/css.png" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Golang", icon: "https://cdn.simpleicons.org/go/00ADD8" },
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Bootstrap", icon: "https://cdn.simpleicons.org/bootstrap/7952B3" },
      { name: "Leaflet.js", icon: "https://cdn.simpleicons.org/leaflet/199900" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "Oracle DB", icon: "assets/images/oracle.png" },
      { name: "Streamlit", icon: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
      { name: "Git / GitHub", icon: "https://cdn.simpleicons.org/github/181717" },
      { name: "IBM Watson", icon: "assets/images/watson.png" },
      { name: "OpenAI API", icon: "assets/images/openai.png" },
      { name: "draw.io / SDLC", icon: "assets/images/drawio.png" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" }
    ]
  },

  process: {
    title: "My Process",
    subtitle: "Here's how I work",
    steps: [
      {
        number: "01",
        name: "Analyze & Architect",
        description: "Designing database structures, capturing system requirements, and planning workflows using SDLC (Waterfall) methodology."
      },
      {
        number: "02",
        name: "Develop & Model",
        description: "Writing clean, functional code (Laravel, CodeIgniter, Python) and building NLP/machine learning pipelines (BERT, GPT-3)."
      },
      {
        number: "03",
        name: "Integrate & Deploy",
        description: "Connecting frontend-backend interfaces via APIs, optimizing databases, and deploying responsive portals and dashboards."
      }
    ]
  },

  projects: {
    title: "Selected Works",
    subtitle: "Projects & Research",
    categories: [
      { id: "all", name: "All Work" },
      { id: "web", name: "Web Dev" },
      { id: "data-science", name: "Data Analyst AI" },
      { id: "uiux", name: "UI/UX Design" }
    ],
    list: [
      {
        id: 1,
        title: "Pet shop Management",
        category: "web",
        tags: ["PHP", "MySQL", "Bootstrap"],
        images: [
          "assets/images/projects/petshop-dashboard.jpg",
          "assets/images/projects/petshop-barang.jpg",
          "assets/images/projects/petshop-laporan.png"
        ],
        description: "Designed and developed an inventory management system for a pet shop using the SDLC (Waterfall) methodology. Implemented product management, stock monitoring, and transaction features to optimize warehouse and sales workflows.",
        link: "#"
      },
      {
        id: 2,
        title: "Sipantau",
        category: "web",
        tags: ["Laravel", "React", "Inertia.js", "MySQL"],
        images: [
          "assets/images/projects/sipantau-login.png",
          "assets/images/projects/sipantau-dashboard.png",
          "assets/images/projects/sipantau-ac.png",
          "assets/images/projects/sipantau-form.png",
          "assets/images/projects/sipantau-daftar.png",
          "assets/images/projects/sipantau-program.png"
        ],
        description: "Developed SIPANTAU K3, a web-based safety and inspection management system using Laravel (backend) and React + Inertia.js (frontend). Designed and optimized database structures (MySQL) to support inspection modules and master data. Implemented PDF export features with Blade templates for reporting and compliance.",
        link: "https://sipantau.kimiafarma.app"
      },
      {
        id: 3,
        title: "Epropman",
        category: "web",
        tags: ["CodeIgniter 4", "Bootstrap 5", "MySQL"],
        images: [
          "assets/images/projects/epropman-dashboard.jpg",
          "assets/images/projects/epropman-water.png",
          "assets/images/projects/epropman-electricity.png"
        ],
        description: "Developed Epropman, a web-based property management system using CodeIgniter 4 and Bootstrap 5. Implemented session-based data filtering to restrict access by user level and location, ensuring data integrity and tenant security.",
        link: "#"
      },
      {
        id: 4,
        title: "SINTA",
        category: "web",
        tags: ["CodeIgniter", "Leaflet.js", "PHP", "MySQL", "JavaScript"],
        images: [
          "assets/images/projects/sinta-login.png",
          "assets/images/projects/sinta-dashboard.png",
          "assets/images/projects/sinta-3d.png",
          "assets/images/projects/sinta-2d.png",
          "assets/images/projects/sinta-order.png"
        ],
        description: "Developed a WebGIS system (SINTA) for geographic data management and visualization using CodeIgniter and Leaflet.js. Built interactive mapping features to represent physical property locations and land details.",
        link: "#"
      },
      {
        id: 5,
        title: "SANORE",
        category: "web",
        tags: ["HTML5", "CSS3", "JavaScript"],
        images: [
          "assets/images/projects/sanore-hero.png",
          "assets/images/projects/sanore-catalog.png",
          "assets/images/projects/sanore-detail.png"
        ],
        description: "Developed SANORE, a premium perfume e-commerce web application. Built custom interactive shopping interfaces, catalog filters, responsive layout structures, and cart state management using pure vanilla JavaScript.",
        link: "https://sanore.vercel.app/",
        directLink: true
      },
      {
        id: 6,
        title: "LMS SDIT",
        category: "web",
        tags: ["PHP", "MySQL"],
        images: [
          "assets/images/projects/lms-home.png",
          "assets/images/projects/lms-submission.png",
          "assets/images/projects/lms-quiz.png",
          "assets/images/projects/lms-courses.png",
          "assets/images/projects/lms-users.png"
        ],
        description: "Built an LMS platform for SDIT Al-Muzzammil as part of the Information Systems Project Management course. Enabled user roles (teachers, students, parents) with content delivery, progress tracking, and secure logins.",
        link: "#"
      },
      {
        id: 7,
        title: "Sentiment Analysis of Magic Chess (Thesis)",
        category: "data-science",
        tags: ["IndoBERT", "Python", "Streamlit"],
        images: [
          "assets/images/projects/magicchess-home.png",
          "assets/images/projects/magicchess-scraping.png",
          "assets/images/projects/magicchess-preprocessing.png"
        ],
        description: "Developed a sentiment analysis system using IndoBERT (Transformer-based model) on ~16,000 Google Play Store reviews of Magic Chess. Applied NLP data preprocessing (stemming, tokenization) and SMOTE balancing to handle class imbalance.",
        link: "#"
      },
      {
        id: 8,
        title: "IBM Watsonx.ai & OpenAI Chatbot",
        category: "data-science",
        tags: ["IBM Watsonx.ai", "OpenAI API", "Streamlit", "Python"],
        images: [
          "assets/images/projects/watson-chatbot.png"
        ],
        description: "Developed an interactive chatbot application integrating IBM Watsonx.ai LLM and OpenAI's GPT API using the Streamlit framework. Built with responsive web interfaces to support natural language conversation, dynamic Q&A, and direct LLM testing.",
        link: "#"
      },
      {
        id: 9,
        title: "Website Wisata Curug Leuwi Hejo",
        category: "web",
        tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
        images: [
          "assets/images/projects/leuwi-hejo-hero.jpg",
          "assets/images/projects/leuwi-hejo-sejarah.png",
          "assets/images/projects/leuwi-hejo-dokumentasi.png",
          "assets/images/projects/leuwi-hejo-testimoni.png"
        ],
        description: "Developed a beautiful and interactive tourism portal for Curug Leuwi Hejo waterfall. Features include detailed destination guides, interactive travel routes, visitor testimonials, ticketing information, and a responsive layout to help tourists explore the natural destination.",
        link: "#"
      },
      {
        id: 10,
        title: "NanamIN",
        category: "uiux",
        tags: ["Figma"],
        images: [
          "assets/images/projects/nanamin.png",
          "assets/images/projects/nanamin-logo.png",
          "assets/images/projects/nanamin-shop.png",
          "assets/images/projects/nanamin-detail.png",
          "assets/images/projects/nanamin-artikel.png",
          "assets/images/projects/nanamin-masuk.png"
        ],
        description: "Conceptualized a plant care app tailored for millennials and Gen Z. Designed UI/UX prototypes featuring AI-powered plant & disease scanner, community forum, and plant shop. Created interactive Figma wireframes and visual design flows.",
        link: "#"
      },
      {
        id: 11,
        title: "Haven",
        category: "uiux",
        tags: ["Figma"],
        images: [
          "assets/images/projects/haven.png",
          "assets/images/projects/haven-logo.png",
          "assets/images/projects/haven-home.jpg",
          "assets/images/projects/haven-konsultasi.jpg",
          "assets/images/projects/haven-meditasi.png",
          "assets/images/projects/haven-jurnal.jpg"
        ],
        description: "Designed a mobile app prototype to assist victims of domestic violence (KDRT) with safety and reporting features. Created wireframes and interactive prototypes in Figma focusing on user-centered design and accessibility. Developed key features including emergency button, reporting system, and resource center.",
        link: "#"
      },
      {
        id: 12,
        title: "elco",
        category: "uiux",
        tags: ["Figma"],
        images: [
          "assets/images/projects/elco-ui.png",
          "assets/images/projects/elco-logo.png",
          "assets/images/projects/elco-home.png",
          "assets/images/projects/elco-map.png",
          "assets/images/projects/elco-detail-gbk.png",
          "assets/images/projects/elco-detail-tebet.png"
        ],
        description: "Created a design plan for an application interface that is friendly for the elderly. Created social media content as a form of promotion of activities and products created. Passed funding for the PKM program from the Ministry of Education.",
        link: "#"
      }
    ]
  },

  about: {
    title: "Who am i",
    subtitle: "Getting to Know me",
    bio: "I'm a Gunadarma University Information Systems graduate with a strong passion for web development and data analytics. My academic focus in NLP combined with a BNSP Certified System Analyst qualification enables me to construct reliable web portals and implement smart, data-driven backends.",
    timeline: [
      {
        role: "Application Development",
        company: "Perum Perumnas",
        logo: "assets/images/logo-perumnas.png",
        year: "2025 - 2026"
      },
      {
        role: "Application Development & Management",
        company: "PT Kimia Farma Tbk",
        logo: "assets/images/logo-kimiafarma.png",
        year: "2025"
      },
      {
        role: "Data Scientist SIB Batch 6",
        company: "Hacktiv8 (Studi Independen)",
        logo: "assets/images/logo-hacktiv8.png",
        year: "2024"
      },
      {
        role: "Engineering Internship",
        company: "PT Aquanur Powerindo",
        logo: "assets/images/logo-aquanur.png",
        year: "2020"
      }
    ],
    education: [
      {
        degree: "Sistem Informasi",
        institution: "Universitas Gunadarma",
        year: "2021 - 2025",
        logo: "assets/images/logo-gunadarma.png"
      },
      {
        degree: "Teknik Komputer Jaringan",
        institution: "SMK Negeri 3 Jakarta",
        year: "2018 - 2021",
        logo: "assets/images/logo-smk.png"
      }
    ],
    certificates: [
      {
        title: "Application Development Internship",
        issuer: "Perum Perumnas",
        logo: "assets/images/logo-perumnas.png",
        year: "2026",
        pdf: "assets/docs/sertifikat_f7dc01c9-4027-4082-890b-a3ea5ac87809 (1).pdf"
      },
      {
        title: "BNSP Certified System Analyst",
        issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
        logo: "assets/images/logo-bnsp.png",
        year: "2025",
        pdf: "assets/docs/BNSP.pdf"
      },
      {
        title: "Magenta Application Development & Management",
        issuer: "PT Kimia Farma Tbk (MAGENTA BUMN)",
        logo: "assets/images/logo-kimiafarma.png",
        year: "2025",
        pdf: "assets/docs/00188-MAGENTA-13-11-25.pdf"
      },
      {
        title: "Certified Data Scientist",
        issuer: "Hacktiv8 Indonesia (Studi Independen)",
        logo: "assets/images/logo-hacktiv8.png",
        year: "2024",
        pdf: "assets/docs/SERTIF HACKTIV8 WAHYU APRIAN HADIANSYAH.pdf"
      }
    ]
  }
};
