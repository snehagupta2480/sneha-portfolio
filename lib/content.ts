/** All the text on the site lives here. Edit this file to update the portfolio. */

export const ROLES = ["software", "data", "product"] as const;
export type Role = (typeof ROLES)[number];
type ByRole = Record<Role, string>;

export const profile = {
  name: "Sneha Gupta",
  email: "guptasnehanitrkl@gmail.com",
  github: "https://github.com/snehagupta2480",
  linkedin: "https://www.linkedin.com/in/sneha-gupta-1618572b4",
  leetcode: "https://leetcode.com/u/guptasneha2480/",
};

type RoleConfig = {
  label: string;
  path: string;
  headline: string;
  resume: string;
  projects: string[];
  skills: string[];
};

export const roles: Record<Role, RoleConfig> = {
  software: {
    label: "Software engineering",
    path: "/",
    headline: "I build software that stays fast as the data grows.",
    resume: "/Sneha_Gupta_Resume_Software.pdf",
    projects: ["routesarthi", "quickai", "ids-evaluation"],
    skills: ["languages", "web", "cloud", "ml", "delivery"],
  },
  data: {
    label: "Data and ML",
    path: "/data",
    headline: "I test whether models hold up on data they haven’t seen.",
    resume: "/Sneha_Gupta_Resume_Software.pdf",
    projects: ["ids-evaluation", "routesarthi", "quickai"],
    skills: ["languages", "ml", "web", "cloud", "delivery"],
  },
  product: {
    label: "Product",
    path: "/product",
    headline: "I build products end to end, then measure how they run.",
    resume: "/Sneha_Gupta_Resume_Product.pdf",
    projects: ["routesarthi", "quickai", "ids-evaluation"],
    skills: ["delivery", "languages", "web", "cloud", "ml"],
  },
};

type Experience = {
  id: string;
  company: string;
  title: string;
  dates: string;
  lead: ByRole;
  points: string[];
  stack?: string;
  certificate?: string;
};

const amazonLead =
  "Joining for a six-month software development internship in my final semester.";

export const experience: Experience[] = [
  {
    id: "amazon",
    company: "Amazon",
    title: "Incoming SDE Intern",
    dates: "January to June 2027",
    lead: { software: amazonLead, data: amazonLead, product: amazonLead },
    points: [],
  },
  {
    id: "natwest",
    company: "NatWest Group",
    title: "Software Development Engineer Intern",
    dates: "May to July 2026",
    certificate:
      "https://drive.google.com/file/d/1xvfmfQE0Z7053KmTjAUTmgbafphncyum/view",
    lead: {
      software:
        "Built a virtual credit card platform and deployed it on AWS, with the monitoring to show how it was running.",
      data: "Turned a card platform’s raw activity into 20+ live metrics covering transactions, latency and infrastructure.",
      product:
        "Built a virtual credit card product covering the full journey, from identity checks to payment.",
    },
    points: [
      "Built onboarding with KYC checks, wallets, card issuance and payment workflows, deployed on AWS EC2 with Docker.",
      "Wrote 20+ PromQL queries and built Grafana dashboards to track latency, business transactions and infrastructure health in real time.",
      "Automated Ops Story documentation from Jira and Confluence using Kiro with MCP servers, which cut repetitive manual work.",
    ],
    stack:
      "React.js, TypeScript, Express.js, Docker, AWS EC2, Prometheus, Grafana",
  },
];

export type Bar = { label: string; from: number; to: number; value: string };
export type Figure = {
  title: string;
  note: string;
  axis: boolean;
  bars: [Bar, Bar];
};

export type Flow = {
  title: string;
  steps: { name: string; detail: string }[];
  note: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  dates: string;
  /** The line colour used on the project's own page. */
  role: Role;
  lead: ByRole;
  problem: string;
  built: string[];
  result: string;
  stack: string;
  figure?: Figure;
  flow?: Flow;
  demo?: "ranking";
  live?: string;
  code: string;
};

const quickaiLead =
  "A full-stack app that puts several generative AI tools behind one login and subscription.";
const idsLead =
  "Intrusion detection models can look near perfect on the dataset they were trained on. I measured what happens when the dataset changes.";

export const projects: Record<string, Project> = {
  routesarthi: {
    slug: "routesarthi",
    name: "RouteSarthi",
    kind: "Delay-aware railway travel planner",
    dates: "June 2026 to present",
    role: "software",
    lead: {
      software:
        "Route search took about 100 seconds. Loading the network as a graph in memory brought it under one second.",
      data: "Uses 2.7M+ railway records to estimate how likely a train is to run on time, and whether a connection is safe.",
      product:
        "Helps travellers choose a train by how reliable it is, as well as by cost and time.",
    },
    problem:
      "The network has 10,000+ trains and 190,000+ stops. Each search joined those tables in SQL, so one answer took about 100 seconds. The fastest route on paper is also a poor choice if the train often runs late or the connection is tight.",
    built: [
      "A routing engine that computes the network graph once, keeps it in memory and searches that instead of joining tables on every request.",
      "A delay prediction pipeline, trained on 2.7M+ railway records, that gives on-time probability, worst-case delay and connection safety for each route.",
      "A ranking that weighs cost, time, reliability and transfers, with filters for class, departure time and AC.",
    ],
    result:
      "Search time fell from about 100 seconds to under one second, and routes can be compared on reliability as well as cost and time.",
    stack:
      "Python, FastAPI, React.js, PostgreSQL, PostGIS, scikit-learn, OpenRouteService API",
    figure: {
      title: "Time to search for a route",
      note: "Bars are drawn to scale.",
      axis: false,
      bars: [
        { label: "SQL joins", from: 0, to: 100, value: "about 100 s" },
        { label: "Graph in memory", from: 0, to: 1, value: "under 1 s" },
      ],
    },
    demo: "ranking",
    live: "https://route-sarthi.vercel.app",
    code: "https://github.com/kishanbehera90/RouteSarthi",
  },
  quickai: {
    slug: "quickai",
    name: "QuickAI",
    kind: "AI content tools as a subscription app",
    dates: "August 2025",
    role: "product",
    lead: {
      software: quickaiLead,
      data: quickaiLead,
      product:
        "One place to write articles, make images, remove backgrounds and review a resume, with a paid tier for premium tools.",
    },
    problem:
      "Writing an article, making an image, removing a background and reviewing a resume usually means using separate tools. QuickAI brings them into one app with one account.",
    built: [
      "Sign-in, profiles and subscription billing with Clerk, so premium features open only for paying users.",
      "Connections to generative AI APIs for article and image generation, background removal and resume analysis.",
      "A Neon serverless PostgreSQL backend with indexed queries.",
    ],
    result:
      "A deployed app that covers sign-up, subscription and four AI tools.",
    stack: "React.js, Express.js, PostgreSQL, Clerk, Cloudinary, Vercel",
    flow: {
      title: "How a request moves through the app",
      steps: [
        { name: "React app", detail: "Clerk handles sign-in and the paid plan" },
        { name: "Express API", detail: "Neon PostgreSQL stores the data" },
        { name: "AI services", detail: "Generative AI APIs, with Cloudinary for images" },
      ],
      note: "Four tools behind one login: articles, images, background removal and resume review.",
    },
    live: "https://quick-ai-three-livid.vercel.app/",
    code: "https://github.com/snehagupta2480/QuickAI",
  },
  "ids-evaluation": {
    slug: "ids-evaluation",
    name: "Cross-dataset evaluation of ML-based IDS",
    kind: "Capstone research, NIT Rourkela",
    dates: "August 2026 to present",
    role: "data",
    lead: { software: idsLead, data: idsLead, product: idsLead },
    problem:
      "An intrusion detection system (IDS) flags attacks in network traffic. Models for this are often tested on the same dataset they learned from, which says little about how they would do on a different network.",
    built: [
      "Aligned two public datasets, CIC-IDS2017 and CSE-CIC-IDS2018, to 77 shared features and 7 attack classes across 490K network flows.",
      "Tested 4 models within each dataset and then across datasets.",
      "Looked for the cause using Kolmogorov–Smirnov tests for feature shift and a MITRE ATT&CK analysis.",
    ],
    result:
      "Balanced accuracy fell from 0.97–1.00 within a dataset to 0.44–0.77 across datasets. I also found that 29% of the 2018 flows were duplicates.",
    stack: "Python, pandas, scikit-learn, XGBoost, MITRE ATT&CK, Google Colab",
    figure: {
      title: "Balanced accuracy across 4 models",
      note: "Each bar runs from 0 to 1. The coloured part is the range of scores.",
      axis: true,
      bars: [
        { label: "Same dataset", from: 97, to: 100, value: "0.97 to 1.00" },
        { label: "Different dataset", from: 44, to: 77, value: "0.44 to 0.77" },
      ],
    },
    code: "https://github.com/snehagupta2480/cross-dataset-ids",
  },
};

export const skills: Record<string, { name: string; items: string }> = {
  languages: {
    name: "Languages",
    items: "C++, Python, JavaScript, TypeScript, SQL, C",
  },
  web: {
    name: "Web and backend",
    items:
      "React.js, Node.js, Express.js, FastAPI, REST APIs, PostgreSQL, PostGIS, MongoDB",
  },
  ml: {
    name: "Data and ML",
    items: "scikit-learn, XGBoost, pandas, feature-shift analysis",
  },
  cloud: {
    name: "Cloud and monitoring",
    items: "AWS (EC2), Docker, Prometheus, Grafana, Git",
  },
  delivery: {
    name: "Product and delivery",
    items: "Jira, Confluence, metrics dashboards, generative AI tools",
  },
};

export const activities = [
  {
    name: "NIT Rourkela",
    detail: "B.Tech in Computer Science and Engineering, CGPA 8.19",
    when: "September 2023 to May 2027 (expected)",
  },
  {
    name: "Naukri Campus Engineers’ Ring of Honour",
    detail: "All India Rank 9, and first at NIT Rourkela",
    when: "March 2025",
  },
  {
    name: "HackNITR 7.0",
    detail:
      "Coordinated guest speakers for a hackathon with 5,000+ registrations, working with 50+ volunteers",
    when: "Guest Lecturer Team, January 2025",
  },
  {
    name: "Institute Counselling Service",
    detail:
      "Mentor. Helped run Mental Health Week activities that reached 200+ students",
    when: "July 2024 to present",
  },
];
