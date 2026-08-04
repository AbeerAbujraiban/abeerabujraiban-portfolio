// Personal Info
export const personalInfo = {
  name: "Abeer Abujraiban",
  firstName: "Abeer",
  lastName: "Abujraiban",
  title: "Software Engineer & UI/UX Designer",
  tagline: "Building digital experiences at the intersection of code and design.",
  location: "Amman, Jordan",
  email: "Abeerfozan0@gmail.com",
  phone: "962791884679",
  phoneDisplay: "+962 7 9188 4679",
  whatsapp: "https://wa.me/962791884679",
  linkedin: "https://www.linkedin.com/in/abeer-a-9785442b1",
  github: "https://github.com/Abeerfozan",
  cvUrl: "/Abeer_Abujraiban_CV.pdf",
  status: "Open to internships & training",
  university: "Jordan University of Science and Technology (JUST)",
  degree: "B.Sc. Software Engineering",
  graduationDate: "July 2026",
};

// About
export const about = {
  bio: [
    "I'm a Software Engineering graduate from Jordan University of Science and Technology (JUST), passionate about developing user-friendly web and mobile applications. I enjoy working at the intersection of engineering and design—where elegant code meets thoughtful UI/UX—to create intuitive, engaging, and meaningful digital experiences.",
    "Through academic and personal projects, I've developed mobile applications using Flutter and web applications using Java, HTML, CSS, and JavaScript. I contributed to the development of an AI-powered educational platform by designing and implementing the Flutter user interface while collaborating on backend integration. I'm eager to apply my skills, contribute to real-world projects, and continue growing as a software engineer.",
    "Beyond software development, I have experience in graphic design and visual content creation. I've led design teams, managed social media for student organizations, and created visual identities, event branding, and digital campaigns—strengthening my ability to combine technical expertise with creative problem-solving."
  ],
};

// Skills
export const skills = {
  languages: ["C++", "C#", "Java", "JavaScript", "Dart", "HTML", "CSS"],
  frameworks: ["React Native", "Node.js", "Flutter"],
  design: ["Figma", "Photoshop", "Illustrator", "Canva"],
  concepts: ["UI/UX Design", "Responsive Web", "OOP", "MVC", "Design Patterns"],
};

// Projects
export const projects = [
  {
    id: "learno",
    title: "Learno",
    description:
      "AI-powered voice-based educational mobile app for children (K–Grade 4), featuring an interactive AI fox tutor that makes learning engaging and personalized.",
    longDescription:
      "Learno is an AI-powered educational mobile app for children from kindergarten through Grade 4. An interactive AI fox tutor communicates through voice, adapting lessons to each child's learning pace using GPT-4o for natural language understanding.",
    tech: ["Flutter", "FastAPI", "GPT-4o"],
    team: "Team of 2",
    images: Array.from({ length: 14 }, (_, i) => `/images/learno/learno-${i + 1}.webp`),
    image: "",
    githubUrl: "https://github.com/Abeerfozan/Learno",
    liveUrl: "",
    featured: true,
  },
  {
    id: "campus-events",
    title: "Campus Event Management System",
    description:
      "Bilingual (EN/AR, RTL) full-stack web app for university event browsing and real-time ticket/seat reservation with concurrency-safe booking and role-based access.",
    longDescription:
      "A full-stack web application for university event management with bilingual support (EN/AR, RTL layout), concurrency-safe seat reservation, and role-based access for admins, organizers, and attendees. Built with MVC + Factory/Strategy/DAO patterns.",
    tech: ["Java", "Servlets/JSP", "SQL Server", "Bootstrap 5", "Tomcat"],
    patterns: ["MVC", "Factory", "Strategy", "DAO"],
    team: "",
    images: [],
    image: "",
    githubUrl: "",
    liveUrl: "",
    featured: true,
  },
];

// Experience
export const experience = [
  {
    id: "ghiras-lead",
    role: "Design & Social Media Lead",
    organization: "Ghirass Team",
    duration: "",
    description:
      "Led the design office and managed social media presence. Oversaw visual identity, digital campaigns, and creative direction for all team communications.",
    type: "leadership" as const,
    certificateImages: ["/certificates/ghirass.webp"],
  },
  {
    id: "irshad-lead",
    role: "Design Team Lead",
    organization: "Irshad Snafer Ghirass",
    duration: "",
    description:
      "Led the design team, coordinating creative projects and mentoring team members in visual design and branding.",
    type: "leadership" as const,
    certificateImages: ["/certificates/irshad-ghirass.webp"],
  },
  {
    id: "expo-business-city",
    role: "Photography & Design",
    organization: "EXPO Business City",
    duration: "",
    description:
      "Covered the EXPO Business City event through photography and visual design, producing event materials and imagery.",
    type: "volunteer" as const,
    certificateImages: ["/certificates/madinat-alamal.webp"],
  },
  {
    id: "jvp-volunteer",
    role: "Graphic Designer",
    organization: "Jordanian Volunteer Program",
    duration: "",
    description:
      "Contributed graphic design work to the Jordanian Volunteer Program, supporting event branding and visual communications.",
    type: "volunteer" as const,
    certificateImages: [
      "/certificates/abeer-cert-01.webp",
      "/certificates/abeer-cert.webp",
    ],
  },
];

// Certifications
export const certifications = [
  {
    id: "ccna",
    name: "CCNA Introduction to Networks",
    issuer: "Cisco",
    description: "Cisco Certified Network Associate — networking fundamentals, routing, and switching.",
    image: "/certificates/ccna-intro-networks.webp",
  },
  {
    id: "cybersecurity",
    name: "Industrial Cybersecurity Essentials",
    issuer: "",
    description: "Foundations of industrial cybersecurity, threat landscapes, and defensive practices.",
    image: "/certificates/industrial-cybersecurity.webp",
  },
  {
    id: "asp-net",
    name: "ASP.NET MVC Core 7",
    issuer: "",
    description: "Certification in ASP.NET Core MVC 7 web development and design patterns.",
    image: "/certificates/asp-net-mvc-core-7.webp",
  },
  {
    id: "ghirass",
    name: "Ghirass Certificate",
    issuer: "Ghirass",
    description: "Recognition for contributions and leadership within the Ghirass student organisation.",
    image: "/certificates/ghirass.webp",
  },
  {
    id: "irshad-ghirass",
    name: "Irshad Ghirass",
    issuer: "Ghirass",
    description: "Certificate of leadership and mentorship within the Irshad Ghirass programme.",
    image: "/certificates/irshad-ghirass.webp",
  },
  {
    id: "madinat-alamal",
    name: "EXPO Business City — Achievement Certificate",
    issuer: "Jordanian Volunteer Program",
    description: "Certificate of achievement from the EXPO Business City event.",
    image: "/certificates/madinat-alamal.webp",
  },
  {
    id: "abeer-cert-01",
    name: "Achievement Certificate",
    issuer: "Jordanian Volunteer Program",
    description: "Certificate of achievement recognising academic and extracurricular excellence.",
    image: "/certificates/abeer-cert-01.webp",
  },
  {
    id: "abeer-cert",
    name: "Achievement Certificate II",
    issuer: "Jordanian Volunteer Program",
    description: "Additional certificate of achievement recognising contributions and accomplishments.",
    image: "/certificates/abeer-cert.webp",
  },
];

// Nav
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
