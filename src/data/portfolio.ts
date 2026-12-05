export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightStat {
  label: string;
  value: string;
  detail: string;
  isStatus?: boolean;
}

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
  icon: "code" | "server" | "sparkles";
}

export type SkillCategory =
  | "Languages"
  | "Web & Backend"
  | "Mobile & Systems"
  | "Cloud, AI & Tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  context: string;
}

export type ProjectCategory = "Backend & Streaming" | "AI / Cybersecurity";

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  categories: ProjectCategory[];
  featured: boolean;
  summary: string;
  roleTitle: string;
  responsibilities: string[];
  techStack: string[];
  repoUrl: string | null;
  repoLabel: string;
  liveUrl: string | null;
  architectureNodes: {
    stage: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship / Partner" | "Team Project" | "Community";
  period: string;
  location?: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  focusAreas: string[];
}

export type CertificationCategory =
  | "AI & Cloud"
  | "Systems & Networking"
  | "Programming & Analytics"
  | "Hackathons & Community";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  tag: string;
  issuedDate: string;
  highlight?: string;
  credentialId?: string;
  previewImage: string;
  credentialUrl: string | null;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  link?: string;
  linkLabel?: string;
}

export interface PortfolioData {
  brand: {
    firstName: string;
    lastName: string;
    fullName: string;
    monogram: string;
    domainTitle: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    roles: string[];
    lead: string;
    location: string;
    timelineLabel: string;
    photoSrc: string | null;
    photoAlt: string;
    resumeUrl: string | null;
    resumeFileName: string;
  };
  highlightsStrip: HighlightStat[];
  about: {
    eyebrow: string;
    title: string;
    accentWord: string;
    paragraphs: string[];
    pillars: AboutPillar[];
  };
  skills: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    categories: ("All" | SkillCategory)[];
    items: SkillItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    categories: ("All" | ProjectCategory)[];
    items: ProjectItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    accentWord: string;
    items: EducationItem[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    categories: ("All" | CertificationCategory)[];
    items: CertificationItem[];
  };
  achievements: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    items: AchievementItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    location: string;
    affiliation: string;
    linkedinUrl: string;
    email: string | null;
    githubUrl: string | null;
  };
}

export const portfolioData: PortfolioData = {
  brand: {
    firstName: "Rohit S",
    lastName: "Gowda",
    fullName: "Rohit S Gowda",
    monogram: "RSG.",
    domainTitle: "Developer Portfolio",
  },
  seo: {
    title: "Rohit S Gowda | Software Developer & Backend Enthusiast",
    description:
      "Rohit S Gowda — B.Tech Computer Science student at Amity University Bengaluru, building backend & streaming systems, AI-powered applications, and mobile software.",
    keywords: [
      "Rohit S Gowda",
      "Software Developer",
      "Backend Engineering",
      "FastAPI",
      "WebSockets",
      "CODEZILLA",
      "Smart India Hackathon",
      "Amity University Bengaluru",
      "NPTEL IoT Elite",
      "Red Hat Ansible",
    ],
    siteUrl: "https://rohit-s-gowda.vercel.app",
  },
  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "education", label: "Education", href: "#education" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "COMPUTER SCIENCE & ENGINEERING · BENGALURU",
    roles: [
      "Aspiring Software Developer",
      "Backend & Streaming Enthusiast",
      "AI-Powered Project Builder",
      "Mobile Developer · Swift & Android",
    ],
    lead: "I'm a B.Tech Computer Science student at Amity University Bengaluru, focused on software development, backend and streaming systems, AI-powered applications, and mobile engineering.",
    location: "Bengaluru, Karnataka, India",
    timelineLabel: "2024 — 2028",
    photoSrc: "/images/profile.jpeg",
    photoAlt: "Portrait photograph of Rohit S Gowda",
    resumeUrl: "/resume/Rohit-S-Gowda-Resume.pdf",
    resumeFileName: "Rohit-S-Gowda-Resume.pdf",
  },
  highlightsStrip: [
    {
      label: "Degree",
      value: "B.Tech CSE",
      detail: "Sept 2024 – June 2028",
    },
    {
      label: "University",
      value: "Amity University",
      detail: "Bengaluru, Karnataka",
    },
    {
      label: "Core Focus",
      value: "Backend & AI",
      detail: "Streaming, Cloud & Mobile",
    },
    {
      label: "Featured Build",
      value: "CODEZILLA",
      detail: "AUB SIH 2025 · Team Project",
    },
    {
      label: "Credentials",
      value: "15 Verified",
      detail: "NPTEL, Red Hat & Hackathons",
      isStatus: true,
    },
  ],
  about: {
    eyebrow: "01 / INTRODUCTION",
    title: "About",
    accentWord: "Me",
    paragraphs: [
      "My primary goal is to follow my passion in software development while collaborating with builders who share a mindset for creating practical, impactful products in science and technology.",
      "Currently pursuing B.Tech in Computer Science at Amity University Bengaluru (2024–2028), I combine coursework with hands-on systems engineering — from designing FastAPI and streaming pipelines for our Smart India Hackathon project CODEZILLA to mobile development with Xcode/Swift and Android Studio, network automation with Red Hat Ansible, and NPTEL coursework in IoT and Safe AI.",
    ],
    pillars: [
      {
        index: "01 / BUILD",
        title: "Software & Mobile Engineering",
        description:
          "Writing structured applications across Python, Java, C/C++, and exploring native mobile development with Xcode/Swift and Android Studio.",
        icon: "code",
      },
      {
        index: "02 / STREAM",
        title: "Backend & Streaming Systems",
        description:
          "Designing FastAPI endpoints, WebSocket streams, model inference integration, and real-time alert pipelines.",
        icon: "server",
      },
      {
        index: "03 / AUTOMATE",
        title: "AI, IoT & Network Automation",
        description:
          "Exploring Safe AI systems, IoT foundations, Copilot Studio, and Red Hat Ansible network automation.",
        icon: "sparkles",
      },
    ],
  },
  skills: {
    eyebrow: "02 / TOOLBOX",
    title: "Technical",
    accentWord: "Skills",
    description:
      "Languages, backend services, mobile platforms, and infrastructure tools applied across coursework, certifications, and team builds.",
    categories: [
      "All",
      "Languages",
      "Web & Backend",
      "Mobile & Systems",
      "Cloud, AI & Tools",
    ],
    items: [
      {
        name: "Python",
        category: "Languages",
        context: "Backend APIs, streaming services, ML integration & HackerRank certified",
      },
      {
        name: "Java",
        category: "Languages",
        context: "Object-oriented programming & core computer science foundations",
      },
      {
        name: "C / C++",
        category: "Languages",
        context: "Data structures, algorithms & foundational systems programming",
      },
      {
        name: "SQL",
        category: "Languages",
        context: "Relational schema design & structured querying",
      },
      {
        name: "FastAPI",
        category: "Web & Backend",
        context: "API design, request validation & model inference endpoints",
      },
      {
        name: "WebSockets",
        category: "Web & Backend",
        context: "Real-time event streaming & threat alert delivery",
      },
      {
        name: "HTML & CSS",
        category: "Web & Backend",
        context: "Semantic markup, responsive layouts & Programiz certified",
      },
      {
        name: "Swift / Xcode",
        category: "Mobile & Systems",
        context: "iOS application exploration & Apple ecosystem tooling",
      },
      {
        name: "Android Studio",
        category: "Mobile & Systems",
        context: "Mobile application development & Android workflows",
      },
      {
        name: "Red Hat Ansible",
        category: "Mobile & Systems",
        context: "Network automation (AU457 - RHA Ver. 2.6, 40 credit hours)",
      },
      {
        name: "Linux",
        category: "Mobile & Systems",
        context: "Command-line workflows, server environments & automation",
      },
      {
        name: "Git & GitHub",
        category: "Cloud, AI & Tools",
        context: "Version control, branching & collaborative hackathon workflows",
      },
      {
        name: "Docker",
        category: "Cloud, AI & Tools",
        context: "Containerized application packaging & reproducible runtime",
      },
      {
        name: "Google Cloud & AI",
        category: "Cloud, AI & Tools",
        context: "Google Cloud Skills Boost, Copilot Studio & Safe AI coursework",
      },
      {
        name: "Power BI",
        category: "Cloud, AI & Tools",
        context: "Interactive analytics dashboards & data visualization",
      },
    ],
  },
  projects: {
    eyebrow: "03 / SELECTED WORK",
    title: "Featured",
    accentWord: "Project",
    description:
      "Collaborative engineering work highlighting backend architecture, streaming data flows, and AI model integration.",
    categories: ["All", "Backend & Streaming", "AI / Cybersecurity"],
    items: [
      {
        id: "codezilla",
        title: "CODEZILLA",
        badge: "AUB Smart India Hackathon 2025 · Team Project",
        categories: ["Backend & Streaming", "AI / Cybersecurity"],
        featured: true,
        summary:
          "AI-based cyber threat detection platform operating on unified IP traffic analysis, built as a member of Team CODEZILLA during AUB Smart India Hackathon 2025.",
        roleTitle: "My Responsibility: Backend & Streaming",
        responsibilities: [
          "API design and backend service orchestration using Python and FastAPI.",
          "Model inference integration connecting unified IP traffic streams to AI threat classifiers.",
          "Real-time alert generation pipeline for surfacing detected cyber anomalies.",
        ],
        techStack: ["Python", "FastAPI", "WebSockets", "Streaming", "AI / ML"],
        repoUrl: "https://github.com/yashwanthsr2/Final-SIH",
        repoLabel: "Team Repository",
        liveUrl: null,
        architectureNodes: [
          {
            stage: "01 · Unified IP Traffic",
            detail: "Network packet & flow ingestion stream",
          },
          {
            stage: "02 · FastAPI & Streaming",
            detail: "API layer & asynchronous transport",
          },
          {
            stage: "03 · Model Inference",
            detail: "AI-based cyber threat classification",
          },
          {
            stage: "04 · Alert Generation",
            detail: "Structured real-time threat notifications",
          },
        ],
      },
    ],
  },
  experience: {
    eyebrow: "04 / EXPERIENCE & ROLES",
    title: "Experience &",
    accentWord: "Involvement",
    description:
      "Verified student partner experience, hackathon engineering responsibilities, and campus technical leadership.",
    items: [
      {
        id: "internshala-isp",
        role: "Internshala Student Partner (ISP)",
        organization: "Internshala",
        type: "Internship / Partner",
        period: "June 2025 – July 2025 · 2 months",
        location: "Bengaluru, Karnataka, India",
        description:
          "Selected for the Internshala Student Partner (ISP) program to bridge students on campus with internship and online training opportunities.",
        highlights: [
          "Educated peers across campus on internships, career readiness, and online skill trainings",
          "Represented Internshala initiatives within the student developer community",
        ],
      },
      {
        id: "codezilla-backend",
        role: "Backend & Streaming Contributor",
        organization: "Team CODEZILLA — AUB Smart India Hackathon 2025",
        type: "Team Project",
        period: "September 2025",
        location: "Amity University Bengaluru",
        description:
          "Owned backend and streaming implementation for CODEZILLA, an AI-based cyber threat detection system analyzing unified IP traffic.",
        highlights: [
          "Designed FastAPI endpoints for structured traffic ingestion and service integration",
          "Integrated AI model inference directly into the streaming backend flow",
          "Implemented real-time alert generation for detected network threats",
        ],
      },
      {
        id: "gdg-mlsa-community",
        role: "Technical Community Participant",
        organization: "GDG on Campus (Amity) & Microsoft Learn Student Ambassador Sessions",
        type: "Community",
        period: "2025 – 2026",
        location: "Bengaluru, India",
        description:
          "Active participant in campus developer sessions covering Generative AI, Copilot Studio, Git/GitHub version control, and Internal SIH 2026.",
        highlights: [
          "Completed Build with AI (Apr 2025) and Ignite AI (Jul 2025) hosted by GDG on Campus",
          "Completed Microsoft Learn Student Ambassador workshops on Git/GitHub and Copilot Studio",
        ],
      },
    ],
  },
  education: {
    eyebrow: "05 / ACADEMIC JOURNEY",
    title: "Academic",
    accentWord: "Foundation",
    items: [
      {
        id: "amity-btech",
        institution: "Amity University Bengaluru",
        degree: "Bachelor of Technology (B.Tech)",
        field: "Computer Science and Engineering",
        period: "September 2024 – June 2028 · Expected",
        location: "Bengaluru, Karnataka, India",
        focusAreas: [
          "Software Development",
          "Backend & Streaming Systems",
          "Artificial Intelligence",
          "Internet of Things & Networking",
        ],
      },
      {
        id: "nagarjuna-puc",
        institution: "Nagarjuna Pre-University College",
        degree: "Pre-University (PCMC)",
        field: "Physics, Chemistry, Mathematics, Computer Science",
        period: "July 2022 – April 2024",
        location: "Bengaluru, Karnataka, India",
        focusAreas: ["Computer Science", "Mathematics", "Physics", "Chemistry"],
      },
      {
        id: "sree-rama-school",
        institution: "Sree Rama High School",
        degree: "High School Diploma",
        field: "Primary & Secondary Education",
        period: "June 2010 – April 2022",
        location: "Karnataka, India",
        focusAreas: ["Foundational Academics", "Mathematics & Science"],
      },
    ],
  },
  certifications: {
    eyebrow: "06 / VERIFIED CREDENTIALS",
    title: "Certifications &",
    accentWord: "Licenses",
    description:
      "All 15 verified certificates across hackathons, NPTEL coursework, Red Hat automation, AI workshops, and programming. Click any card to inspect the full certificate.",
    categories: [
      "All",
      "Hackathons & Community",
      "AI & Cloud",
      "Systems & Networking",
      "Programming & Analytics",
    ],
    items: [
      {
        id: "nptel-iot",
        title: "Introduction to Internet of Things (Elite · 83%)",
        issuer: "IIT Kharagpur · NPTEL / SWAYAM",
        category: "Systems & Networking",
        tag: "NPTEL Elite",
        issuedDate: "Jul – Oct 2026",
        highlight: "83% Consolidated · 25/25 Assignments",
        credentialId: "NPTEL26CS161S352102546",
        previewImage: "/certificates/certificate-14.png",
        credentialUrl: null,
      },
      {
        id: "redhat-ansible",
        title: "Network Automation with Red Hat Ansible Automation Platform (AU457 - RHA)",
        issuer: "Red Hat",
        category: "Systems & Networking",
        tag: "40 Credit Hours",
        issuedDate: "03 November 2026",
        highlight: "Ver. 2.6 · Credly Verified",
        previewImage: "/certificates/certificate-12.png",
        credentialUrl:
          "https://www.credly.com/badges/0ffeb974-a4ea-4534-bee2-8c1ce7ae6593",
      },
      {
        id: "nptel-safe-ai",
        title: "Responsible & Safe AI Systems (12-Week Course)",
        issuer: "IIIT Hyderabad · NPTEL / SWAYAM",
        category: "AI & Cloud",
        tag: "NPTEL Certification",
        issuedDate: "Jul – Oct 2026",
        highlight: "56% Consolidated · 4 Credits",
        credentialId: "NPTEL26CS145S581602048",
        previewImage: "/certificates/certificate-13.png",
        credentialUrl: null,
      },
      {
        id: "sih-2025-codezilla",
        title: "AUB Smart India Hackathon 2025 — Team CODEZILLA",
        issuer: "Amity University Bengaluru · SIH 2025",
        category: "Hackathons & Community",
        tag: "Hackathon",
        issuedDate: "24–25 September 2025",
        highlight: "Team CODEZILLA",
        previewImage: "/certificates/certificate-10.png",
        credentialUrl: null,
      },
      {
        id: "internal-sih-2026",
        title: "Internal SIH 2026 — Smart India Hackathon",
        issuer: "Amity University Bengaluru",
        category: "Hackathons & Community",
        tag: "Hackathon",
        issuedDate: "16–17 September 2026",
        previewImage: "/certificates/certificate-11.png",
        credentialUrl: null,
      },
      {
        id: "hackerrank-python",
        title: "Python (Basic) — Skill Certification",
        issuer: "HackerRank",
        category: "Programming & Analytics",
        tag: "Programming",
        issuedDate: "02 September 2025",
        credentialId: "D640D9364716",
        previewImage: "/certificates/certificate-9.png",
        credentialUrl: null,
      },
      {
        id: "mlsa-copilot-studio",
        title: "Getting Started With Copilot Studio",
        issuer: "Microsoft Learn Student Ambassador",
        category: "AI & Cloud",
        tag: "Microsoft Learn",
        issuedDate: "2025",
        previewImage: "/certificates/certificate-4.png",
        credentialUrl: null,
      },
      {
        id: "mlsa-git-github",
        title: "Getting Started With Git, GitHub and Version Control",
        issuer: "Microsoft Learn Student Ambassador",
        category: "Programming & Analytics",
        tag: "Version Control",
        issuedDate: "2025",
        previewImage: "/certificates/certificate-3.png",
        credentialUrl: null,
      },
      {
        id: "gdg-ignite-ai",
        title: "Ignite AI Event",
        issuer: "GDG on Campus — Amity University Bengaluru",
        category: "AI & Cloud",
        tag: "Google Developer Groups",
        issuedDate: "21 July 2025",
        previewImage: "/certificates/certificate-8.png",
        credentialUrl: null,
      },
      {
        id: "gdg-build-with-ai",
        title: "Build with AI — When Gen-AI Meets Mythology",
        issuer: "GDG on Campus — Amity University Bengaluru",
        category: "AI & Cloud",
        tag: "Gen-AI Tech Talk",
        issuedDate: "04 April 2025",
        previewImage: "/certificates/certificate-6.png",
        credentialUrl: null,
      },
      {
        id: "internshala-isp-letter",
        title: "Internshala Student Partner (ISP) Appointment",
        issuer: "Internshala",
        category: "Hackathons & Community",
        tag: "Campus Leadership",
        issuedDate: "07 June 2025",
        previewImage: "/certificates/certificate-15.png",
        credentialUrl: null,
      },
      {
        id: "be10x-ai-tools",
        title: "AI Tools & ChatGPT Workshop",
        issuer: "be10X",
        category: "AI & Cloud",
        tag: "AI Workshop",
        issuedDate: "01 June 2025",
        previewImage: "/certificates/certificate-2.png",
        credentialUrl: null,
      },
      {
        id: "officemaster-powerbi",
        title: "PowerBI Workshop",
        issuer: "OfficeMaster",
        category: "Programming & Analytics",
        tag: "Analytics",
        issuedDate: "29 June 2025",
        previewImage: "/certificates/certificate-5.png",
        credentialUrl: null,
      },
      {
        id: "programiz-html",
        title: "Learn HTML",
        issuer: "Programiz",
        category: "Programming & Analytics",
        tag: "Web Fundamentals",
        issuedDate: "14 April 2025",
        credentialId: "318F09CD7117",
        previewImage: "/certificates/certificate-1.png",
        credentialUrl: null,
      },
      {
        id: "giz-sustainable-finance",
        title: "Introduction to Sustainable Finance",
        issuer: "GIZ · SEB · PAGE (UNITAR)",
        category: "Hackathons & Community",
        tag: "Finance & Sustainability",
        issuedDate: "24 August 2025",
        previewImage: "/certificates/certificate-7.png",
        credentialUrl: null,
      },
    ],
  },
  achievements: {
    eyebrow: "07 / VERIFIED MILESTONES",
    title: "Key",
    accentWord: "Achievements",
    description:
      "Documented academic distinctions, technical certifications, and hackathon engineering milestones.",
    items: [
      {
        id: "nptel-iot-elite",
        title: "NPTEL Elite Distinction — Internet of Things (83%)",
        category: "Academic Distinction · IIT Kharagpur",
        description:
          "Earned Elite certification in the 12-week NPTEL course 'Introduction to Internet of Things' (Jul–Oct 2026) with an 83% consolidated score and 25/25 in online assignments among 82,864 registered candidates.",
      },
      {
        id: "sih-codezilla",
        title: "Smart India Hackathon 2025 & 2026 — Team CODEZILLA",
        category: "Hackathon Engineering",
        description:
          "Participated in AUB Smart India Hackathon 2025 (Team CODEZILLA) and Internal SIH 2026, owning FastAPI backend design, AI inference integration, and alert generation for unified IP threat detection.",
        link: "https://github.com/yashwanthsr2/Final-SIH",
        linkLabel: "View Team Repository",
      },
      {
        id: "redhat-ansible-40h",
        title: "Red Hat Network Automation (AU457 - RHA)",
        category: "Systems & Networking · 40 Credit Hours",
        description:
          "Completed 40 credit hours of training in Network Automation with Red Hat Ansible Automation Platform Ver. 2.6 (Nov 2026), backed by a Credly digital badge.",
        link: "https://www.credly.com/badges/0ffeb974-a4ea-4534-bee2-8c1ce7ae6593",
        linkLabel: "Verify Credly Badge",
      },
      {
        id: "hackerrank-safe-ai",
        title: "HackerRank Python & NPTEL Responsible AI",
        category: "Verified Technical Credentials",
        description:
          "Passed the HackerRank Python (Basic) skill certification test (Sept 2025) and completed the 12-week IIIT Hyderabad NPTEL course on Responsible & Safe AI Systems (Jul–Oct 2026).",
      },
    ],
  },
  contact: {
    eyebrow: "08 / CONNECT",
    title: "Let's Build",
    accentWord: "Something",
    description:
      "I welcome conversations about software development, backend and streaming systems, AI projects, and engineering opportunities.",
    location: "Bengaluru, Karnataka, India",
    affiliation: "Amity University Bengaluru · B.Tech CSE",
    linkedinUrl: "https://www.linkedin.com/in/rohit-s-gowda-200457227/",
    email: "rohitsonnegowda@gmail.com",
    githubUrl: null,
  },
};
