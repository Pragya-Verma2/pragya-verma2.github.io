/**
 * Centralized portfolio configuration for Pragya Verma.
 * Edit values here to update branding, contact endpoints, experience, and theme previewer settings.
 */
window.SITE_CONFIG = {
  brandName: "Pragya Verma",
  brandTagline: "Full-Stack Java & React Engineer",
  principalName: "Pragya Verma",
  principalTitle: "Full-Stack Java & React Engineer",
  location: "Indore & Pune, India",
  availabilityBadge: "Indore & Pune, India · Open to Full-Stack Java & React roles",
  contactEmail: "pragyagurjar23@gmail.com",
  githubUsername: "Pragya-Verma2",
  githubUrl: "https://github.com/Pragya-Verma2",
  linkedinUrl: "",
  calendlyUrl: "",
  formEndpoint: "",
  defaultTheme: "viridian",
  showThemePreviewer: true,

  themes: [
    { id: "viridian", label: "Viridian Studio", swatch: "#0F6B52", bg: "#F3F6F3" },
    { id: "obsidian", label: "Obsidian Brass", swatch: "#D9A441", bg: "#111315" },
    { id: "cobalt", label: "Cobalt Paper", swatch: "#1E40AF", bg: "#F7F8FC" },
    { id: "plum", label: "Plum Nocturne", swatch: "#E07A5F", bg: "#16101B" },
    { id: "graphite", label: "Graphite Moss", swatch: "#2D6A1E", bg: "#EFEFEF" }
  ],

  navLinks: [
    { label: "Architecture", href: "#architecture" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    headline: "Full-stack systems built with clarity and craft.",
    subheadline: "Pragya Verma designs React interfaces and Spring Boot REST APIs backed by MySQL, turning business workflows into dependable web software.",
    primaryCtaLabel: "Inspect live systems",
    primaryCtaHref: "#architecture"
  },

  topologies: [
    {
      id: "ats",
      name: "Job Pipeline Tracker",
      repoUrl: "https://github.com/Pragya-Verma2/job-tracking-application",
      summary: "Full-stack hiring pipeline tracker pairing a drag-and-drop React client with a JWT-secured Spring Boot REST API and MySQL.",
      nodes: [
        {
          id: "client",
          layer: "Presentation",
          title: "React.js & Tailwind UI",
          detail: "Interactive Kanban columns powered by @hello-pangea/dnd, Axios request handling, and responsive profile and pipeline views.",
          specs: ["React 19", "Tailwind CSS", "@hello-pangea/dnd", "React Router"]
        },
        {
          id: "security",
          layer: "Edge & Auth",
          title: "Spring Security & JWT",
          detail: "Stateless token authentication validating registration, login sessions, and protected profile routes on every API call.",
          specs: ["JWT Bearer", "Spring Security", "Role Guards", "CORS Policy"]
        },
        {
          id: "domain",
          layer: "API & Domain",
          title: "Spring Boot MVC Controllers",
          detail: "RESTful endpoints following MVC separation for job CRUD operations, validation, HTTP status precision, and Postman verification.",
          specs: ["Java", "Spring Boot", "REST API", "Maven"]
        },
        {
          id: "storage",
          layer: "Persistence",
          title: "MySQL with JPA & Hibernate",
          detail: "Normalized user and application entities mapped via Spring Data JPA and Hibernate ORM for reliable relational persistence.",
          specs: ["MySQL", "Spring Data JPA", "Hibernate ORM"]
        }
      ]
    },
    {
      id: "commerce",
      name: "E-Commerce Platform",
      repoUrl: "https://github.com/Pragya-Verma2/online-shopping-system",
      summary: "Multi-layer shopping architecture spanning Java Servlets, JSP, and MySQL alongside modern React Context API storefront patterns.",
      nodes: [
        {
          id: "client",
          layer: "Presentation",
          title: "React Context & JSP Views",
          detail: "Product catalog search, multi-attribute filtering, synchronized cart and wishlist state, and lazy-loaded storefront views.",
          specs: ["React.js", "Context API", "Axios", "JSP & CSS3"]
        },
        {
          id: "security",
          layer: "Session Control",
          title: "Customer & Admin Access",
          detail: "Session-backed authentication separating customer checkout and order history flows from protected admin inventory routes.",
          specs: ["HttpSession", "Role Guards", "Auth Servlets"]
        },
        {
          id: "domain",
          layer: "Business Logic",
          title: "Java Servlet Controllers",
          detail: "Server-side request routing for catalog queries, cart line items, wishlist updates, and real-time order placement.",
          specs: ["Java Servlets", "MVC Pattern", "REST Endpoints"]
        },
        {
          id: "storage",
          layer: "Persistence",
          title: "MySQL via JDBC 9.6",
          detail: "Relational schema tracking user accounts, catalog inventory, carts, wishlists, and historical order statuses.",
          specs: ["MySQL", "JDBC 9.6", "PreparedStatements"]
        }
      ]
    },
    {
      id: "banking",
      name: "Banking & Hospital Systems",
      repoUrl: "https://github.com/Pragya-Verma2/FBS_Work",
      summary: "Enterprise Java systems built during full-stack training, modeling strict MVC boundaries for financial ledgers and clinical workflows.",
      nodes: [
        {
          id: "client",
          layer: "Interface",
          title: "Structured Operator Workflows",
          detail: "Validated input flows for customer onboarding, patient registration, appointment scheduling, and ledger reconciliation.",
          specs: ["Core Java", "REST Clients", "Input Validation"]
        },
        {
          id: "security",
          layer: "Validation",
          title: "Domain Guards & Auth",
          detail: "Rule enforcement preventing overdraft breaches, malformed schedules, and unauthorized access to customer or medical records.",
          specs: ["Spring Security", "Error Handling", "Type Safety"]
        },
        {
          id: "domain",
          layer: "Controller & Service",
          title: "Spring Boot & MVC Services",
          detail: "Layered service classes orchestrating transactions, loan interest calculations, patient billing, and medical record updates.",
          specs: ["Spring Boot", "OOP Design", "MVC Separation"]
        },
        {
          id: "storage",
          layer: "Persistence",
          title: "MySQL Relational Store",
          detail: "Structured relational tables maintaining transaction logs, appointment calendars, billing summaries, and audit trails.",
          specs: ["MySQL", "Spring Data JPA", "DSA Optimization"]
        }
      ]
    }
  ],

  capabilities: [
    {
      title: "Frontend Engineering",
      description: "Responsive, accessible single-page interfaces crafted with reusable React components, clean CSS architecture, and cross-browser precision.",
      items: ["HTML5 & CSS3", "JavaScript (ES6+)", "React.js (Hooks & Context)", "Tailwind CSS & Bootstrap"]
    },
    {
      title: "Java & Spring Backend",
      description: "Production-minded REST APIs and MVC services featuring input validation, structured error handling, and stateless JWT security.",
      items: ["Core Java & OOP", "Spring Boot & Spring Security", "Spring Data JPA & JWT", "Java Servlets & JSP"]
    },
    {
      title: "Databases & Tooling",
      description: "Normalized relational modeling in MySQL paired with disciplined API verification, version control, and algorithmic problem solving.",
      items: ["MySQL, JDBC & Hibernate ORM", "Data Structures & Algorithms", "Postman & Maven", "Git, GitHub & IntelliJ IDEA"]
    }
  ],

  experience: [
    {
      role: "Full Stack Development Trainee",
      organization: "First Bit Solutions",
      period: "Oct 2025 - Present",
      location: "Pune, India",
      summary: "Engineering enterprise Java applications with Core Java, Spring Boot, and MySQL, delivering Bank Management and Hospital Management systems with validated RESTful CRUD APIs and daily DSA practice."
    },
    {
      role: "Frontend Development Intern",
      organization: "Mind Coders (MSME Registered)",
      period: "Feb 2024 - May 2024",
      location: "Indore, India",
      summary: "Designed mobile-first responsive UIs in HTML5, CSS3, and ES6+, building reusable React hook components (useState, useEffect, useContext) aligned with accessibility standards."
    },
    {
      role: "Frontend Developer Intern",
      organization: "VidyaGxP & Alphawizz Technology",
      period: "2024",
      location: "Indore, India",
      summary: "Contributed production frontend views and interactive component behaviors in HTML5, CSS3, and JavaScript, partnering with engineering teams to hit sprint delivery milestones."
    },
    {
      role: "B.Tech in Computer Engineering",
      organization: "Sage University",
      period: "Aug 2021 - May 2025",
      location: "Indore, India",
      summary: "Completed undergraduate degree in Computer Engineering alongside Core Java certification from Naresh IT Technologies and full-stack software architecture projects."
    }
  ],

  certifications: [
    {
      title: "Core Java Programming Certification",
      issuer: "Naresh IT Technologies",
      period: "Sept 2023 - Nov 2023"
    },
    {
      title: "Frontend Development Internship Certificate",
      issuer: "Mind Coders (MSME Registered)",
      period: "Feb 2024 - May 2024"
    }
  ]
};
