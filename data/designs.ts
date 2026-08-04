// ─── Design Gallery ──────────────────────────────────────────────────────────

export interface DesignItem {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface DesignCategory {
  id: string;
  title: string;
  items: DesignItem[];
}

export const designCategories: DesignCategory[] = [
  {
    id: "oatmeal-store",
    title: "Oatmeal Store",
    items: [
      { src: "/designs/oatmeal-store-01.webp", width: 1024, height: 1024, alt: "Oatmeal Store 1" },
      { src: "/designs/oatmeal-store-02.webp", width: 716,  height: 1024, alt: "Oatmeal Store 2" },
      { src: "/designs/oatmeal-store-03.webp", width: 1024, height: 1024, alt: "Oatmeal Store 3" },
      { src: "/designs/oatmeal-store-04.webp", width: 1008, height: 1024, alt: "Oatmeal Store 4" },
      { src: "/designs/oatmeal-store-05.webp", width: 1024, height: 614,  alt: "Oatmeal Store 5" },
    ],
  },
  {
    id: "mini-crepe-factory",
    title: "Mini Crepe Factory",
    items: [
      { src: "/designs/mini-crepe-01.webp", width: 1024, height: 721,  alt: "Mini Crepe Factory 1" },
      { src: "/designs/mini-crepe-02.webp", width: 1024, height: 721,  alt: "Mini Crepe Factory 2" },
      { src: "/designs/mini-crepe-03.webp", width: 1024, height: 721,  alt: "Mini Crepe Factory 3" },
      { src: "/designs/mini-crepe-04.webp", width: 819,  height: 1024, alt: "Mini Crepe Factory 4" },
      { src: "/designs/mini-crepe-05.webp", width: 819,  height: 1024, alt: "Mini Crepe Factory 5" },
      { src: "/designs/mini-crepe-06.webp", width: 819,  height: 1024, alt: "Mini Crepe Factory 6" },
    ],
  },
  {
    id: "magical-gallery",
    title: "Magical Gallery",
    items: [
      { src: "/designs/magical-gallery-01.webp", width: 1024, height: 1024, alt: "Magical Gallery 1" },
      { src: "/designs/magical-gallery-02.webp", width: 1024, height: 1024, alt: "Magical Gallery 2" },
      { src: "/designs/magical-gallery-03.webp", width: 1024, height: 727,  alt: "Magical Gallery 3" },
      { src: "/designs/magical-gallery-04.webp", width: 1024, height: 618,  alt: "Magical Gallery 4" },
      { src: "/designs/magical-gallery-05.webp", width: 901,  height: 1024, alt: "Magical Gallery 5" },
    ],
  },
  {
    id: "social-media",
    title: "Social Media",
    items: [
      // Qamar (3)
      { src: "/designs/qamar-01.webp",  width: 1017, height: 1024, alt: "Social Media 1"  },
      { src: "/designs/qamar-02.webp",  width: 1020, height: 1024, alt: "Social Media 2"  },
      { src: "/designs/qamar-03.webp",  width: 1018, height: 1024, alt: "Social Media 3"  },
      // LWC (4)
      { src: "/designs/lwc-01.webp",    width: 1024, height: 1024, alt: "Social Media 4"  },
      { src: "/designs/lwc-02.webp",    width: 1024, height: 1024, alt: "Social Media 5"  },
      { src: "/designs/lwc-03.webp",    width: 1024, height: 1024, alt: "Social Media 6"  },
      { src: "/designs/lwc-04.webp",    width: 1024, height: 1024, alt: "Social Media 7"  },
      // Others — current contents (4)
      { src: "/designs/others-01.webp", width: 819,  height: 1024, alt: "Social Media 8"  },
      { src: "/designs/others-02.webp", width: 819,  height: 1024, alt: "Social Media 9"  },
      { src: "/designs/others-03.webp", width: 1024, height: 521,  alt: "Social Media 10" },
      { src: "/designs/others-04.webp", width: 1024, height: 871,  alt: "Social Media 11" },
    ],
  },
  {
    id: "asara",
    title: "Asra cocktail",
    items: [
      { src: "/designs/asara-01.webp", width: 1024, height: 1024, alt: "Asra cocktail 1" },
      { src: "/designs/asara-02.webp", width: 1024, height: 617,  alt: "Asra cocktail 2" },
      { src: "/designs/asara-03.webp", width: 1024, height: 578,  alt: "Asra cocktail 3" },
      { src: "/designs/asara-04.webp", width: 1024, height: 575,  alt: "Asra cocktail 4" },
    ],
  },
  {
    id: "ghirass",
    title: "Ghirass",
    items: [
      { src: "/designs/ghirass-01.webp", width: 1024, height: 1024, alt: "Ghirass 1"  },
      { src: "/designs/ghirass-02.webp", width: 1024, height: 390,  alt: "Ghirass 2"  },
      { src: "/designs/ghirass-03.webp", width: 1024, height: 1024, alt: "Ghirass 3"  },
      { src: "/designs/ghirass-04.webp", width: 819,  height: 1024, alt: "Ghirass 4"  },
      { src: "/designs/ghirass-05.webp", width: 1024, height: 1024, alt: "Ghirass 5"  },
      { src: "/designs/ghirass-06.webp", width: 730,  height: 1024, alt: "Ghirass 6"  },
      { src: "/designs/ghirass-07.webp", width: 1024, height: 1024, alt: "Ghirass 7"  },
      { src: "/designs/ghirass-08.webp", width: 1024, height: 1024, alt: "Ghirass 8"  },
      { src: "/designs/ghirass-09.webp", width: 1024, height: 1024, alt: "Ghirass 9"  },
      { src: "/designs/ghirass-10.webp", width: 1024, height: 1024, alt: "Ghirass 10" },
      { src: "/designs/ghirass-11.webp", width: 1024, height: 1024, alt: "Ghirass 11" },
      { src: "/designs/ghirass-12.webp", width: 731,  height: 1024, alt: "Ghirass 12" },
      { src: "/designs/ghirass-13.webp", width: 1024, height: 676,  alt: "Ghirass 13" },
      { src: "/designs/ghirass-14.webp", width: 1024, height: 1024, alt: "Ghirass 14" },
      { src: "/designs/ghirass-15.webp", width: 1024, height: 1024, alt: "Ghirass 15" },
      { src: "/designs/ghirass-16.webp", width: 724,  height: 1024, alt: "Ghirass 16" },
      { src: "/designs/ghirass-17.webp", width: 1024, height: 737,  alt: "Ghirass 17" },
      { src: "/designs/ghirass-18.webp", width: 1024, height: 668,  alt: "Ghirass 18" },
    ],
  },
  {
    id: "e-invitations",
    title: "Invitations",
    items: [
      { src: "/designs/e-invitations-01.webp", width: 717, height: 1024, alt: "Invitations 1"  },
      { src: "/designs/e-invitations-02.webp", width: 573, height: 1024, alt: "Invitations 2"  },
      { src: "/designs/e-invitations-03.webp", width: 576, height: 1024, alt: "Invitations 3"  },
      { src: "/designs/e-invitations-04.webp", width: 576, height: 1024, alt: "Invitations 4"  },
      { src: "/designs/e-invitations-05.webp", width: 576, height: 1024, alt: "Invitations 5"  },
      { src: "/designs/e-invitations-06.webp", width: 726, height: 1024, alt: "Invitations 6"  },
      { src: "/designs/e-invitations-07.webp", width: 576, height: 1024, alt: "Invitations 7"  },
      { src: "/designs/e-invitations-08.webp", width: 576, height: 1024, alt: "Invitations 8"  },
      { src: "/designs/e-invitations-09.webp", width: 576, height: 1024, alt: "Invitations 9"  },
      { src: "/designs/e-invitations-10.webp", width: 576, height: 1024, alt: "Invitations 10" },
      { src: "/designs/e-invitations-11.webp", width: 576, height: 1024, alt: "Invitations 11" },
      { src: "/designs/e-invitations-12.webp", width: 717, height: 1024, alt: "Invitations 12" },
      { src: "/designs/e-invitations-13.webp", width: 576, height: 1024, alt: "Invitations 13" },
      { src: "/designs/e-invitations-14.webp", width: 576, height: 1024, alt: "Invitations 14" },
    ],
  },
  {
    id: "dr-slim",
    title: "Dr. Slim",
    items: [
      { src: "/designs/dr-slim-01.webp", width: 1024, height: 1024, alt: "Dr. Slim 1" },
      { src: "/designs/dr-slim-02.webp", width: 1024, height: 245,  alt: "Dr. Slim 2" },
      { src: "/designs/dr-slim-03.webp", width: 1024, height: 1024, alt: "Dr. Slim 3" },
    ],
  },
  {
    id: "jvp",
    title: "Jordanian Volunteer Program",
    items: [
      { src: "/designs/jvp-01.webp", width: 1024, height: 307,  alt: "JVP 1"  },
      { src: "/designs/jvp-02.webp", width: 819,  height: 1024, alt: "JVP 2"  },
      { src: "/designs/jvp-03.webp", width: 1024, height: 340,  alt: "JVP 3"  },
      { src: "/designs/jvp-04.webp", width: 1024, height: 1024, alt: "JVP 4"  },
      { src: "/designs/jvp-05.webp", width: 1024, height: 1024, alt: "JVP 5"  },
      { src: "/designs/jvp-06.webp", width: 1024, height: 1024, alt: "JVP 6"  },
      { src: "/designs/jvp-07.webp", width: 1024, height: 1024, alt: "JVP 7"  },
      { src: "/designs/jvp-08.webp", width: 1024, height: 1024, alt: "JVP 8"  },
      { src: "/designs/jvp-09.webp", width: 1024, height: 353,  alt: "JVP 9"  },
      { src: "/designs/jvp-10.webp", width: 1024, height: 1024, alt: "JVP 10" },
      { src: "/designs/jvp-11.webp", width: 792,  height: 1024, alt: "JVP 11" },
      { src: "/designs/jvp-12.webp", width: 1024, height: 730,  alt: "JVP 12" },
      { src: "/designs/jvp-13.webp", width: 1024, height: 730,  alt: "JVP 13" },
      { src: "/designs/jvp-14.webp", width: 1024, height: 730,  alt: "JVP 14" },
      { src: "/designs/jvp-15.webp", width: 576,  height: 1024, alt: "JVP 15" },
      { src: "/designs/jvp-16.webp", width: 576,  height: 1024, alt: "JVP 16" },
      { src: "/designs/jvp-17.webp", width: 1024, height: 1024, alt: "JVP 17" },
    ],
  },
  {
    id: "illustration",
    title: "Illustration",
    items: [
      { src: "/designs/illustration-01.webp", width: 819,  height: 1024, alt: "Illustration 1" },
      { src: "/designs/illustration-02.webp", width: 970,  height: 1024, alt: "Illustration 2" },
      { src: "/designs/illustration-03.webp", width: 819,  height: 1024, alt: "Illustration 3" },
      { src: "/designs/illustration-04.webp", width: 819,  height: 1024, alt: "Illustration 4" },
      { src: "/designs/illustration-05.webp", width: 819,  height: 1024, alt: "Illustration 5" },
    ],
  },
  {
    id: "graduation-books",
    title: "Graduation Books",
    items: [
      { src: "/designs/graduation-books-01.webp", width: 1024, height: 655, alt: "Graduation Books 1" },
      { src: "/designs/graduation-books-02.webp", width: 1024, height: 694, alt: "Graduation Books 2" },
    ],
  },
];

// ─── Case Studies ─────────────────────────────────────────────────────────────

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  src: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "learno",
    title: "Learno — AI Educational App",
    description:
      "Full UI/UX prototype for Learno, an AI-powered voice-based learning app for children (K–Grade 4). Covers onboarding, subject selection, and interactive fox tutor screens.",
    src: "/casestudies/learno.pdf",
  },
  {
    id: "milk-jo-prototype",
    title: "Milk Jo — Prototype",
    description:
      "Interactive prototype for Milk Jo, a food & beverage ordering app. Detailed user flows covering menu browsing, cart, and checkout.",
    src: "/casestudies/milk-jo-prototype.pdf",
  },
  {
    id: "milk-jo-wireframe",
    title: "Milk Jo — Wireframes",
    description:
      "Low-fidelity wireframe set for the Milk Jo app, mapping the full information architecture before visual design.",
    src: "/casestudies/milk-jo-wireframe.pdf",
  },
  {
    id: "smart-hospital",
    title: "Smart Hospital System — Prototype",
    description:
      "UI prototype for a smart hospital management system, covering patient intake, appointment booking, and dashboard views.",
    src: "/casestudies/smart-hospital-prototype.pdf",
  },
  {
    id: "jordan-news",
    title: "Ammon News — Prototype",
    description:
      "Wireframe set for a Jordan-focused news aggregator app, mapping navigation, article feed, and bookmarking flows.",
    src: "/casestudies/jordan-news-wireframe.pdf",
  },
];
