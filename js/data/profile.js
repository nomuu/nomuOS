/* ============================================================
   NomuOS — Portfolio profile data
   ------------------------------------------------------------
   Content mirrored from imronaldmendoza.com.
   Edit here to update what the About / Skills / Projects /
   Contact apps display.
   ============================================================ */
window.NomuProfile = {
  /* ---- Identity ---- */
  name: "Ronald Fernandez Mendoza",
  initials: "RFM",
  role: "Full Stack Developer",
  professions: ["Full Stack Developer", "Software Engineer", "Application Developer"],
  tagline:
    "I love programming in different languages and always look for ways to " +
    "improve my skills and learn new things.",
  avatar: "🧑‍💻",

  /* ---- 01. About Me ---- */
  about: {
    bio: [
      "Currently, I am working as a Mid-Level Web Developer in an international " +
        "BPO company. My professional journey is driven by a passion for building " +
        "robust and scalable web solutions. In my current role, I focus on empowering " +
        "our support team by developing specialized tools that automate payroll " +
        "processing, including complex computations and report generation.",
      "I am also spearheading a project that leverages UiPath bots and Document " +
        "Understanding to streamline data extraction and processing. In my free time, " +
        "I immerse myself in AI research and exploring emerging programming paradigms. " +
        "I believe that staying ahead of the curve is the key to creating impactful technology.",
    ],
    beyondTheCode: [
      { title: "Endurance Running", description: "Fun run participant and finisher", icon: "fas fa-running" },
      { title: "Competitive Racing", description: "Tamiya Mini 4WD & RC tournament player", icon: "fas fa-trophy" },
      { title: "Pickleball", description: "Active court player and enthusiast", icon: "fas fa-table-tennis" },
      { title: "Coffee Craft", description: "Amateur barista and manual brewing", icon: "fas fa-mug-hot" },
    ],
  },

  /* ---- 02. Skills ---- */
  skills: {
    techStack: [
      { category: "PROGRAMMING LANGUAGES", skills: "C#, HTML, CSS, JavaScript, SQL" },
      { category: "FRAMEWORKS & LIBRARIES", skills: ".NET, ASP.NET, Bootstrap" },
      { category: "DATABASE MANAGEMENT", skills: "SQL Server, MySQL, MSSQL, PostgreSQL" },
      { category: "CLOUD & DEVOPS", skills: "Azure (Container Instances/Apps, SSO Integration), Docker, AWS EC2, Cloud Migration, Server Management" },
      { category: "AUTOMATION & AI TOOLS", skills: "UiPath Document Understanding (OCR), Claude Code, Kiro CLI, AI-Assisted Development" },
      { category: "TOOLS & PLATFORMS", skills: "Git, Visual Studio, Azure (SSO Integration)" },
      { category: "WEB DEVELOPMENT", skills: "Responsive Web Design, MVC Architecture" },
      { category: "WEBSITE ADMINISTRATION", skills: "Security Vulnerability Fixes, Server Management, Site Maintenance" },
      { category: "OTHERS", skills: "Problem-Solving, Debugging" },
    ],
    coreStrengths: [
      { name: "Problem Solving & Debugging", percentage: 95 },
      { name: "Responsive Web Design", percentage: 100 },
      { name: "Web Security Integration", percentage: 90 },
      { name: "Full-Stack Portal Development", percentage: 85 },
    ],
    professionalDevelopment: [
      "Continuously exploring backend improvements and cloud integration (Azure, APIs).",
      "Currently studying advanced .NET Core and API design patterns to build more scalable enterprise solutions.",
      "Actively upskilling in AI-driven automation and RPA development (UiPath, Document Understanding, and AI coding workflows) to transition into RPA Developer roles.",
    ],
  },

  /* ---- 03. Projects ---- */
  projects: {
    featured: [
      { name: "Mockify", description: "Prepare for real-world interviews by practicing your own questions on your terms.", url: "https://mockify.imronaldmendoza.com", icon: "fas fa-microphone-alt", tags: ["AI / Career"] },
      { name: "Marsh", description: "Fact-checking buddy that tells you if what's on screen is fake news. Web portal + Android app with on-device OCR.", url: "https://hellomarsh.app/", icon: "fas fa-search", tags: ["AI / Fact-Check", "Mobile"] },
      { name: "Misuri PC Builder", description: "Pick PC parts, check compatibility, and estimate gaming performance with a 3D view of your build.", url: "https://misuri.imronaldmendoza.com/", icon: "fas fa-desktop", tags: ["PC Builder"] },
      { name: "Nvitado", description: "Online invitation maker: design, publish, and share digital invitations for weddings, birthdays, and other events.", url: "https://nvitado.com", icon: "fas fa-envelope-open-text", tags: ["Events / Invitations"] },
      { name: "Markipify", description: "Diagonal watermark security tool for media protection.", url: "https://imronaldmendoza.com/Projects/Markipify", icon: "fas fa-file-signature", tags: ["Media Security"] },
      { name: "NxtHRISuite", description: "People, time, and pay in one place: HRIS and payroll software for Philippine businesses.", url: "https://nxthrisuite.vercel.app/", icon: "fas fa-users", tags: ["HR / Payroll"] },
    ],
    others: [
      { name: "All Codes", description: "Count lines of code in your project files across multiple languages.", url: "https://imronaldmendoza.com/Projects/Allcodes/home.html", icon: "fas fa-file-code" },
      { name: "Beaniria", description: "Sleek online presence for a premium coffee bean shop.", url: "https://beaniria.my.canva.site/beaniria", icon: "fas fa-coffee" },
      { name: "JSONate", description: "Excel to JSON dataset converter using JavaScript.", url: "https://imronaldmendoza.com/Projects/JSONate", icon: "fas fa-database" },
      { name: "Fast Forward", description: "Responsive logistics landing page with smooth animations.", url: "https://fastforwardfreight.ph", icon: "fas fa-truck-fast" },
      { name: "Loanatic", description: "Real-time amortization schedules and financial summaries for debt-tracking.", url: "https://imronaldmendoza.com/Projects/Loanatic", icon: "fas fa-hand-holding-usd" },
      { name: "Photopify", description: "Converts images locally in your browser using hardware acceleration — no uploads.", url: "https://imronaldmendoza.com/Projects/Photopify", icon: "fas fa-camera-retro" },
    ],
  },

  /* ---- 04. Contact ---- */
  contact: {
    greeting: "Hello Visitors!",
    description:
      "I'm always open to discussing my projects, receiving feedback, or exploring " +
      "new opportunities. I look forward to connecting with you!",
    email: "mypersonal@imronaldmendoza.com",
    location: "Makati City, Philippines",
    languages: ["Pilipino", "English"],
    socials: [
      { label: "Facebook", url: "https://facebook.com/446046595495367", icon: "fab fa-facebook" },
      { label: "LinkedIn", url: "https://linkedin.com/in/imronaldmendoza", icon: "fab fa-linkedin" },
      { label: "GitHub", url: "https://github.com/nomuu", icon: "fab fa-github" },
    ],
  },
};
