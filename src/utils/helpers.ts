import uuid from "react-uuid";
import { FaGithub, FaAt } from "react-icons/fa6";

export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "mayokun-areola.firebaseapp.com",
  projectId: "mayokun-areola",
  storageBucket: "mayokun-areola.appspot.com",
  messagingSenderId: "744227965855",
  appId: "1:744227965855:web:16e717449af6cbccd5cbaa",
  measurementId: "G-HZ63N933N2",
};

export const NavLinks = [
  {
    id: uuid(),
    name: "work",
    link: "/",
  },
  {
    id: uuid(),
    name: "resume",
    link: "/resume",
  },
  {
    id: uuid(),
    name: "contact",
    link: "/contact",
  },
];

export const ContactLinks = [
  {
    id: uuid(),
    name: "github",
    link: "https://github.com/therealEmma",
    Icon: FaGithub,
  },
  {
    id: uuid(),
    name: "email",
    link: "mailto:eozegbe68@gmail.com",
    Icon: FaAt,
  },
];

export const projects = [
  {
    id: uuid(),
    title: "Artilance",
    description:
      "A digital service marketplace connecting customers with skilled artisans and professional service providers. Designed and implemented the backend infrastructure and administrative dashboard, supporting service bookings, provider management, transaction monitoring, and secure escrow-based payments through Payscrow.",
    isPrivate: true,
    liveLink: "https://artilance.com",
    github: "",
    stack:
      "Node.js + Express.js + TypeScript + PostgreSQL + Prisma + React.js + Payscrow",
    featured: true,
  },
  {
    id: uuid(),
    title: "Hykers — Impulsecraft",
    description:
      "A real-time tour guide marketplace connecting travelers with professional tour guides. Engineered the backend infrastructure, including live GPS tracking, isolated WebSocket communication channels, dynamic fare calculation using Google Maps route metrics, guide verification, multi-stage onboarding, and secure OTP-based tour initiation.",
    isPrivate: true,
    liveLink: "",
    github: "",
    stack:
      "Node.js + Express.js + TypeScript + PostgreSQL + Prisma + Redis + Socket.io + Google Maps API",
    featured: true,
  },
  {
    id: uuid(),
    title: "ChowEazy",
    description:
      "A hyper-local food delivery ecosystem connecting customers, restaurants, and dispatch riders. Built the transactional backend, customer ordering platform, and vendor management infrastructure. Implemented real-time order dispatch, automated vendor commission calculation, order lifecycle management, idempotent payment processing, and secure webhook verification.",
    isPrivate: true,
    liveLink: "https://choweazy.com",
    github: "",
    stack:
      "Node.js + Express.js + TypeScript + PostgreSQL + Prisma + Redis + Socket.io + Next.js + React Native + Korapay",
    featured: true,
  },
  {
    id: uuid(),
    title: "XnorPay",
    description:
      "A developer-focused escrow payment platform designed to facilitate secure transactions between businesses and consumers. The platform provides hosted payment experiences, transaction management dashboards, and escrow-based payment workflows. Built with a Go backend and independently deployable frontend applications for payments, merchant management, and internal operations.",
    isPrivate: true,
    liveLink: "",
    github: "",
    stack:
      "Go + Next.js + TypeScript + Turborepo + Cloudflare Workers + Mintlify",
    featured: true,
  },
  {
    id: uuid(),
    title: "BachsProof",
    description:
      "A developer-focused CLI testing toolkit designed to validate payment integrations and webhook reliability. Enables engineers to simulate payment events, test duplicate webhook delivery, evaluate idempotency handling, and generate structured integration test reports without requiring real financial transactions.",
    isPrivate: false,
    liveLink: "",
    github: "",
    stack:
      "Node.js + TypeScript + CLI Development + Webhooks + Payment APIs + Automated Testing",
    featured: true,
  },
  {
    id: uuid(),
    title: "Norma",
    description:
      "A Telegram-based peer-to-peer marketplace designed for fiat and stablecoin transactions. Built a multi-currency internal ledger supporting available, locked, and pending balances, escrow-based trade workflows, merchant management, payment reconciliation, and automated funding and withdrawal integrations through Bachs.",
    isPrivate: true,
    liveLink: "",
    github: "",
    stack:
      "Node.js + Express.js + TypeScript + PostgreSQL + Prisma + Telegram Bot API + Bachs + Railway",
    featured: true,
  },
  {
    id: uuid(),
    title: "Lendsqr — Technical Automation",
    description:
      "Designed and developed internal software tools at Lendsqr, including custom CRM modules, operational dashboards, and workflow automation systems to streamline business processes and improve operational efficiency. Engineered API integrations, automated data processing pipelines, and reporting infrastructure using JavaScript, n8n, and Google Apps Script. Implemented scheduled background jobs, data validation, duplicate detection, batch processing, and automated communication workflows, with a focus on system reliability, maintainability, and reducing manual operational overhead.",
    isPrivate: true,
    liveLink: "",
    github: "",
    stack:
      "n8n + JavaScript + Google Apps Script + Google Sheets API + Gmail API + REST APIs",
    featured: true,
  },
  {
    id: uuid(),
    title: "Ticketer Africa",
    description:
      "A digital ticketing and event management platform enabling users to discover events, purchase tickets, and manage event-related transactions. Contributed to frontend architecture, REST API integrations, backend debugging, payment workflows, and application performance improvements.",
    isPrivate: true,
    liveLink: "https://www.ticketer.africa/",
    github: "",
    stack:
      "Next.js + TypeScript + NestJS + Prisma + PostgreSQL",
    featured: true,
  },
  {
    id: uuid(),
    title: "Cartesian Genetic Programming",
    description:
      "An artificial intelligence research project implementing an autonomous Snake-playing agent using Cartesian Genetic Programming and A* pathfinding. Developed a hybrid evolutionary and heuristic search approach, alongside training, visualization, and performance evaluation tools to compare different decision-making strategies.",
    isPrivate: false,
    liveLink: "https://snake-ai-gamma.vercel.app/",
    github: "https://github.com/therealEmma/Snake_AI",
    stack:
      "Python + Flask + React.js + Tailwind CSS + Genetic Programming + A* Search",
    featured: true,
  },
  {
    id: uuid(),
    title: "GameHub",
    description:
      "A video game discovery application that allows users to explore, search, and filter games by platform, genre, and other categories. Implements external API integration, asynchronous data fetching, request caching, and responsive user interfaces.",
    isPrivate: true,
    liveLink: "https://game-project-eta-sepia.vercel.app/",
    github: "",
    stack:
      "Next.js + TypeScript + TanStack Query + Chakra UI + REST APIs",
    featured: false,
  },
  {
    id: uuid(),
    title: "Personal Portfolio",
    description:
      "A personal engineering portfolio showcasing my professional experience, technical capabilities, software projects, and interests in backend engineering, distributed systems, and financial technology.",
    isPrivate: false,
    liveLink: "",
    github: "https://github.com/therealEmma",
    stack:
      "React.js + TypeScript + React Helmet + Styled Components",
    featured: false,
  },
];

export const resumeObj = {
  coreTechnologies: [
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma ORM",
    "Redis",
    "Socket.io",
    "REST APIs",
    "React.js",
    "Next.js",
    "React Native",
    "Python",
    "SQL",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "n8n",
    "Google Apps Script",
  ],

  familiarWith: [
    "Go",
    "Gin",
    "GORM",
    "NestJS",
    "MongoDB",
    "MySQL",
    "BullMQ",
    "Docker",
    "Flask",
    "TanStack Query",
    "Styled Components",
    "Shadcn UI",
    "Chakra UI",
    "Swagger / OpenAPI",
    "CI/CD",
    "Railway",
    "Cloudflare Workers",
    "Cloudflare Pages",
    "Vercel",
    "Render",
    "Firebase",
    "Telegram Bot API",
    "Google Maps API",
    "Turborepo",
    "Mintlify",
    "Figma",
  ],

  education: [
    {
      id: uuid(),
      school: "Covenant University, Ota, Nigeria.",
      degree: "Bachelor of Science in Computer Science",
      grade: "Second Class Upper Division (4.25/5.00 CGPA)",
      startDate: "September 2021",
      endDate: "July 2025",
    },
  ],

  hobbies: [
    "Software Engineering",
    "Building Developer Tools",
    "Financial Technology",
    "System Design",
    "Video Games",
  ],

  experience: [
    {
      id: uuid(),
      company: "Lendsqr",
      position: "Technical Automation and Operations (Growth — NYSC)",
      startDate: "August 2026",
      endDate: "Present",
      description:
        "Developing internal workflow automation solutions and supporting technical operations within a lending infrastructure SaaS company, with a focus on CRM processes, data processing, operational efficiency, and automated reporting.",

      achievements: [
        "Designed and implemented workflow automations using n8n, JavaScript, and Google Apps Script to streamline repetitive operational processes and reduce manual data handling.",

        "Engineered automated sales performance reporting pipelines that aggregate prospect engagement data, calculate conversion metrics, track individual performance, and distribute structured reports to management.",

        "Developed scheduled email outreach and follow-up workflows integrating Gmail and Google Sheets, incorporating configurable batch limits, eligibility validation, duplicate prevention, and processing logs.",

        "Implemented prospect screening mechanisms to identify previously engaged organizations and prevent redundant outreach across existing operational records.",

        "Contributed to CRM customization and workflow configuration, supporting structured lead management, operational visibility, and internal business processes.",

        "Developed reusable JavaScript data transformation utilities for normalizing spreadsheet records, validating contact information, calculating reporting periods, and generating structured operational reports.",

        "Implemented email thread matching and follow-up eligibility checks to maintain conversation continuity and enforce minimum intervals between prospect communications.",
      ],
    },

    {
      id: uuid(),
      company: "Artilance",
      position: "Software Engineer",
      startDate: "March 2026",
      endDate: "September 2026",
      description:
        "Designed and developed backend infrastructure and administrative management systems for a digital marketplace connecting customers with skilled artisans and professional service providers.",

      achievements: [
        "Designed and implemented backend REST APIs supporting customer accounts, artisan profiles, service discovery, booking management, and marketplace operations.",

        "Developed relational database models to manage users, service providers, bookings, transactions, and administrative workflows while maintaining data consistency.",

        "Integrated Payscrow payment infrastructure to support secure escrow-based transactions between customers and service providers.",

        "Implemented payment verification and transaction status management to maintain consistency between payment events and service booking records.",

        "Built an administrative dashboard providing operational visibility into platform users, service providers, bookings, and financial transactions.",

        "Implemented authentication, authorization, and role-based access control to protect sensitive administrative functionality and user-specific resources.",

        "Collaborated with frontend and product teams to define API contracts, troubleshoot integration issues, and deliver end-to-end marketplace functionality.",
      ],
    },

    {
      id: uuid(),
      company: "Impulsecraft",
      position: "Backend Engineer",
      startDate: "January 2026",
      endDate: "March 2026",
      description:
        "Architected the backend infrastructure for Hykers, a real-time tour guide marketplace supporting tour bookings, guide verification, administrative operations, live geolocation tracking, and dynamic pricing.",

      achievements: [
        "Designed and implemented RESTful APIs using Node.js, Express.js, TypeScript, Prisma, and PostgreSQL to support marketplace operations and tour management.",

        "Built a secure bidirectional GPS tracking system using Socket.io, utilizing isolated room-based WebSocket channels to broadcast live coordinate updates between matched travelers and tour guides.",

        "Engineered a Redis caching layer for frequently accessed tour location data, reducing unnecessary database queries and improving data retrieval efficiency.",

        "Developed a dynamic fare calculation engine that computes tour pricing using server-side Google Maps route metrics, travel distance, estimated duration, multi-stop itineraries, and travel-mode multipliers.",

        "Designed a secure tour initiation mechanism using randomized one-time verification codes delivered through email and validated before activating tours and billing timers.",

        "Implemented multi-stage tour guide onboarding and administrative verification workflows to support identity review and provider approval.",

        "Documented backend endpoints using Swagger and OpenAPI to facilitate frontend integration and API testing.",
      ],
    },

    {
      id: uuid(),
      company: "ChowEazy",
      position: "Full-Stack Engineer",
      startDate: "October 2025",
      endDate: "January 2026",
      description:
        "Architected and developed a hyper-local food delivery ecosystem connecting customers, local restaurants, and dispatch riders across the Warri metropolis.",

      achievements: [
        "Designed and deployed a transactional Node.js and Express.js backend on Railway, supporting customer orders, restaurant operations, dispatch coordination, and payment processing.",

        "Implemented automated commission calculation logic supporting a 15% vendor commission and platform service fees for completed transactions.",

        "Designed a relational PostgreSQL database using Prisma ORM to model customers, vendors, riders, orders, payments, and transaction relationships.",

        "Developed an order lifecycle management system supporting order placement, vendor acceptance, preparation, dispatch, and delivery confirmation.",

        "Engineered real-time communication infrastructure using Socket.io to support order notifications, vendor acceptance, and dispatch updates.",

        "Integrated Korapay payment infrastructure, implementing transaction verification, webhook signature validation, and idempotent payment processing.",

        "Developed customer-facing ordering interfaces and a React Native vendor application supporting menu management, real-time order acceptance, and earnings tracking.",

        "Implemented Redis-backed mechanisms for temporary order state management and time-sensitive operational workflows.",
      ],
    },

    {
      id: uuid(),
      company: "Ticketer Africa",
      position: "Frontend Engineer",
      startDate: "August 2025",
      endDate: "October 2025",
      description:
        "Contributed to the development of a digital ticketing and event management platform, focusing on frontend architecture, backend integrations, and application reliability.",

      achievements: [
        "Developed responsive user interfaces for event discovery, ticket purchasing, and event management workflows.",

        "Integrated more than 10 RESTful API endpoints, implementing structured error handling, asynchronous state management, and request caching.",

        "Contributed to the backend codebase built with NestJS, Prisma, and PostgreSQL to debug integration issues and improve data retrieval.",

        "Collaborated with cross-functional teams to define MVP requirements, technical deliverables, and product development priorities.",

        "Maintained collaborative Git and GitHub workflows through feature branching, code reviews, and structured version control practices.",
      ],
    },

    {
      id: uuid(),
      company: "SkySenx Limited",
      position: "Frontend Developer (Intern)",
      startDate: "June 2024",
      endDate: "August 2024",
      description:
        "Completed a software engineering internship focused on modern frontend development, reusable component architecture, and collaborative engineering workflows.",

      achievements: [
        "Developed responsive web applications using React.js and reusable component-based architecture.",

        "Implemented API consumption and asynchronous data management using React Context and modern frontend development practices.",

        "Collaborated with engineering team members using Git and GitHub for version control, feature development, and code organization.",

        "Mentored junior learners in programming fundamentals through interactive coding sessions and practical exercises.",
      ],
    },
  ],
};