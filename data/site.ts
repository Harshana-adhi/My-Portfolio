// All page content lives here.
export type Project = {
  title: string;
  summary: string;
  did: string;
  tech: string[];
  code: string;
  live?: string;
  image: { src: string; width: number; height: number };
  /** Part of the screenshot to keep in view when it is cropped; left by default. */
  focus?: string;
};

export type Entry = { title: string; place: string; meta: string; detail: string; photos?: Photo[] };

/** Shown small, side by side at the same height. */
export type Photo = { src: string; width: number; height: number; alt: string };

export type Certification = {
  title: string;
  /** Shorter name for the button that selects it. */
  short?: string;
  issuer: string;
  date?: string;
  detail: string;
  /** All certificate pictures are shown at 800 x 565. */
  image: string;
};

export const site = {
  url: "https://www.harshanapraveen.best",
  name: ["Harshana", "Praveen"],
  title: "Harshana Praveen | Software developer and IT undergraduate",
  description:
    "IT undergraduate at the University of Kelaniya building web, mobile and AI-powered software.",
  email: "harshana23738@gmail.com",
  github: "https://github.com/Harshana-adhi",
  linkedin: "https://www.linkedin.com/in/harshanapraveen",
  resume: "/resume.pdf",
  heroImage: "/images/hero-bg.webp",
};

export const hero = {
  roles: ["Software developer", "AI/ML enthusiast", "IT undergraduate"],
  intro:
    "I'm an IT undergraduate at the University of Kelaniya. I build web, mobile and AI-powered software that turns ideas into practical tools.",
};

export const about = {
  lead: "I study at the Department of Industrial Management, University of Kelaniya, where technology, business and innovation meet.",
  paragraphs: [
    "My coursework and projects have taken me through software development, information systems, databases, artificial intelligence and machine learning. I like building practical solutions to real problems, and I keep exploring how intelligent technologies can improve the systems people already use.",
    "Alongside my studies I work on software projects, take part in technology events, and develop my leadership and communication skills.",
  ],
  heading: "A career in software engineering and AI/ML, where I keep learning and contribute to innovative solutions.",
  interests: ["Artificial intelligence", "Machine learning", "Web development", "Mobile apps", "Database systems", "System design"],
};

export const skills: [string, string[]][] = [
  ["Programming languages", ["Java", "Kotlin", "JavaScript", "Python", "SQL", "C++"]],
  ["Web development", ["React.js", "Next.js", "Node.js", "Express.js", "HTML", "CSS"]],
  ["Mobile development", ["Android development", "Kotlin", "Android Studio", "XML"]],
  ["AI and machine learning", ["Artificial intelligence", "Machine learning", "Python for AI/ML", "Data analysis"]],
  ["Databases", ["PostgreSQL", "MySQL", "MongoDB", "Supabase"]],
  ["Engineering practice", ["Object-oriented programming", "Database design", "REST API development", "System modeling"]],
  ["Working with people", ["Leadership", "Teamwork", "Communication", "Problem solving", "Project and time management"]],
];

export const projects: Project[] = [
  {
    title: "Task Management System",
    summary: "A team-built platform for planning, assigning and tracking work in real time, with role-based access for admins, project managers and collaborators.",
    did: "I led the team from requirements and database design to deployment, and implemented core backend and API features.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Supabase", "JWT", "WebSockets"],
    code: "https://github.com/Harshana-adhi/task-management-system",
    live: "https://taskify.task-management-system.best/",
    image: { src: "/projects/task-management-system.webp", width: 1583, height: 759 },
  },
  {
    title: "AI Powered Smart Resume Reviewer",
    summary: "Upload a resume or CV and get structured feedback on clarity, grammar, ATS-friendliness and impact, with concrete fixes.",
    did: "I built and deployed the app end to end, including the AI analysis pipeline, PDF and OCR text extraction, and validated responses.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "Zod", "Tesseract.js"],
    code: "https://github.com/Harshana-adhi/ai-powered-smart-resume-cv-reviewer",
    live: "https://ai-powered-smart-resume-cv-reviewer.onrender.com/",
    image: { src: "/projects/smart-resume-reviewer.webp", width: 1900, height: 911 },
    focus: "center",
  },
  {
    title: "Store Management System",
    summary: "A Java system for inventory, billing and refunds, with separate dashboards for admin, manager and staff.",
    did: "I worked with the team on the OOP architecture, the DAO layer, and the inventory, billing and refund modules.",
    tech: ["Java", "Java Swing", "MySQL", "DAO pattern"],
    code: "https://github.com/Harshana-adhi/clothing_warehouse.rebuilt",
    image: { src: "/projects/clothing-warehouse.webp", width: 1355, height: 763 },
  },
  {
    title: "Hand-Gesture Car Game",
    summary: "A driving game played with one hand in front of a webcam. Tilt to steer, open your palm to accelerate, make a fist to brake.",
    did: "I engineered hand features from MediaPipe's 21 landmarks and trained two models on my own hand: one for steering, one for gestures (99.7% cross-validated accuracy).",
    tech: ["Python", "MediaPipe", "OpenCV", "scikit-learn", "Pygame"],
    code: "https://github.com/Harshana-adhi/hand-gesture-car-game--ML-and-computer-vision-",
    image: { src: "/projects/hand-gesture-card.webp", width: 1200, height: 1000 },
    focus: "center",
  },
  {
    title: "GreenCharge",
    summary: "A mobile app that helps EV drivers in Sri Lanka find a charger on a live map, book it, and scan a QR code to charge with prepaid credits.",
    did: "On a team project, I worked on the backend architecture, the credit and payment engine, authentication, the wallet, the live map and the booking system.",
    tech: ["React Native", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Socket.io"],
    code: "https://github.com/Harshana-adhi/MAD_Project_EV-charging-tracker",
    image: { src: "/projects/greencharge.webp", width: 1200, height: 1000 },
    focus: "center",
  },
];

export const beyond: { intro: string; entries: Entry[] } = {
  intro:
    "Away from the editor, I take part in hackathons and tech events and enjoy bringing people together. It's where I grow as a leader and communicator.",
  entries: [
    {
      title: "Chief Coordinator (2026)",
      place: "hackX Junior School Hackathon, University of Kelaniya",
      meta: "Leadership role",
      detail: "Leading the coordination of a school-level hackathon organised by the Department of Industrial Management.",
      photos: [
        {
          src: "/events/hackx-podium.webp",
          width: 640,
          height: 427,
          alt: "Harshana speaking at the podium at the hackX Junior School Hackathon",
        },
        {
          src: "/events/hackx-stage.webp",
          width: 480,
          height: 533,
          alt: "Harshana on stage handing a hackX gift bag to a guest",
        },
      ],
    },
  ],
};

export const education: Entry[] = [
  {
    title: "BSc in Information Technology",
    place: "University of Kelaniya",
    meta: "Undergraduate, expected graduation 2029",
    detail: "Department of Industrial Management, Faculty of Science.",
  },
  {
    title: "GCE Ordinary and Advanced Level",
    place: "Ibbagamuwa Central College",
    meta: "Secondary education",
    detail: "",
  },
];

// The section stays hidden while this is empty.
export const certifications: Certification[] = [
  {
    title: "Build Your First Production-Ready AI Agent with RAG & Tools",
    short: "AI agent with RAG & tools",
    issuer: "NirvanaClouds",
    date: "19 December 2026",
    detail: "A two-hour live online workshop on building an AI agent with retrieval-augmented generation (RAG) and tools. Another step forward in my AI journey.",
    image: "/certificates/nirvanaclouds-ai-agent.webp",
  },
  {
    title: "Build with AI: Creating AI Agents with GPT-5",
    short: "AI agents with GPT-5",
    issuer: "LinkedIn Learning",
    date: "30 March 2026",
    detail: "An online course on creating AI agents with GPT-5, covering AI agents and AI software development.",
    image: "/certificates/linkedin-ai-agents-gpt-5.webp",
  },
  {
    title: "Getting Started with Microsoft AI Development Tools",
    short: "Microsoft AI tools",
    issuer: "Microsoft Learn Student Ambassadors",
    date: "October 2025",
    detail: "A hands-on session at the University of Kelaniya on bringing AI into real-world development with Azure AI Foundry, GitHub Models and the AI Toolkit for VS Code.",
    image: "/certificates/microsoft-ai-tools.webp",
  },
  {
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    detail: "An online learning programme from the Centre for Open & Distance Learning (CODL), conducted by the Department of Information Technology.",
    image: "/certificates/uom-web-design.webp",
  },
];

export const services = [
  {
    title: "Product design",
    detail: "Turning an idea into a clear plan and interface: user flows, system design and screens that are easy to use.",
  },
  {
    title: "Full-stack web application development",
    detail: "Web apps built from front to back, with the APIs and databases behind them.",
  },
  {
    title: "Mobile application development",
    detail: "Mobile apps designed around the people who use them, from first screen to working release.",
  },
  {
    title: "AI-accelerated delivery",
    detail: "Working products in weeks instead of months, using AI tools across design and development, with every release reviewed and tested.",
  },
];

export const toolkit: { group: string; tools: [name: string, detail: string][] }[] = [
  {
    group: "Design",
    tools: [["Figma", "Interface design, prototypes and design systems."]],
  },
  {
    group: "Build",
    tools: [
      ["VS Code", "My everyday editor for web and Python work."],
      ["Android Studio", "Building and testing Android apps."],
      ["Git", "Version control for every project."],
      ["GitHub", "Hosting code and working with a team."],
      ["Postman", "Testing and debugging APIs."],
      ["Vercel", "Deploying and hosting web apps."],
      ["Render", "Running live web services and back ends."],
      ["Cloudflare", "Domains, DNS and protection for live sites."],
    ],
  },
  {
    group: "AI",
    tools: [
      ["Claude", "AI-assisted design and coding."],
      ["Antigravity", "Agent-driven development in the editor."],
      ["Cursor", "AI-assisted code editing and refactoring."],
    ],
  },
];
