import { PortfolioData } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO DATA — single source of truth
 * ─────────────────────────────────────────────────────────────
 *  Every section of the site reads from this file. Edit the
 *  values below and the entire website updates automatically —
 *  no other file needs to change.
 * ─────────────────────────────────────────────────────────────
 */
export const portfolioData: PortfolioData = {
  name: "Prithiga Arangaraj",
  initials: "PA",
  role: "Data Analyst",
  headline: "Data Analyst",
  subtitle:
    "Transforming raw data into business insights using SQL, Python, Power BI and ETL.",
  location: "Tamil Nadu, India",
  email: "prithiarangaraj@gmail.com",
  phone: "+91 9361166473",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://prithiga-arangaraj.vercel.app",
  seoKeywords: [
    "Prithiga Arangaraj",
    "Data Analyst",
    "SQL",
    "Python",
    "Power BI",
    "ETL",
    "Data Analytics Portfolio",
    "Business Intelligence",
  ],

  navItems: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Education", href: "#education" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],

  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/prithiga-arangaraj-874013250/", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com/PrithiArangaraj", icon: "github" },
    { name: "LeetCode", url: "https://leetcode.com/u/prithiarangaraj/", icon: "leetcode" },
  ],

  about: {
    summary:
      "Data Analyst with hands-on experience in SQL, Python, Excel, and Power BI, specializing in building end-to-end ETL pipelines, interactive dashboards, and business intelligence solutions.",
    paragraphs: [
      "Data Analyst with hands-on experience in SQL, Python, Excel, and Power BI, specializing in building end-to-end ETL pipelines, interactive dashboards, and business intelligence solutions.",
      "Passionate about transforming raw data into actionable insights through data visualization, reporting automation, and data-driven decision making.",
    ],
    stats: [
      { label: "Projects", value: 3, suffix: "+" },
      { label: "Dashboards", value: 10, suffix: "+" },
      { label: "Technologies", value: 15, suffix: "+" },
      { label: "Certifications", value: 2, suffix: "" },
    ],
  },

  skills: [
    {
      category: "Programming",
      icon: "code",
      skills: [
        { name: "Python", level: 88 },
        { name: "SQL", level: 92 },
        { name: "MySQL", level: 85 },
      ],
    },
    {
      category: "Analytics",
      icon: "chart",
      skills: [
        { name: "Power BI", level: 90 },
        { name: "Excel", level: 88 },
      ],
    },
    {
      category: "Libraries",
      icon: "layers",
      skills: [
        { name: "Pandas", level: 85 },
        { name: "NumPy", level: 80 },
        { name: "Matplotlib", level: 78 },
        { name: "Seaborn", level: 78 },
      ],
    },
    {
      category: "Cloud",
      icon: "cloud",
      skills: [{ name: "AWS", level: 75 }],
    },
    {
      category: "Core",
      icon: "database",
      skills: [
        { name: "ETL", level: 88 },
        { name: "Data Cleaning", level: 90 },
        { name: "EDA", level: 86 },
        { name: "Dashboard Design", level: 90 },
        { name: "Power Query", level: 84 },
        { name: "DAX", level: 82 },
        { name: "Data Modeling", level: 83 },
        { name: "KPI Reporting", level: 87 },
        { name: "Business Intelligence", level: 89 },
      ],
    },
  ],

  projects: [
    {
      id: "saas-customer-health-analytics",
      title: "SaaS Customer Health Analytics",
      description:
        "Designed an end-to-end analytics solution for a SaaS business by building ETL pipelines, cleaning and transforming customer data, storing it in MySQL, and developing Power BI dashboards to monitor customer health, churn, ARR, MRR, feature adoption, and support performance.",
      tech: ["Python", "SQL", "MySQL", "Power BI", "Pandas", "ETL"],
      features: [
        "Customer Health Score",
        "ARR & MRR Dashboard",
        "Churn Analysis",
        "Feature Adoption",
        "Support Analytics",
        "SQL Views",
        "Power BI",
        "ETL Pipeline",
      ],
      image: "/project1.png",
      githubUrl: "https://github.com/PrithiArangaraj/SaaS-Customer-Health-Analytics",
      category: "Power BI",
      featured: true,
    },
    {
      id: "annual-sales-performance-dashboard",
      title: "Annual Sales Performance Dashboard",
      description:
        "Developed an interactive Power BI dashboard to analyze sales performance across revenue, profit, customers, quantity, and cost using advanced DAX calculations and interactive visualizations.",
      tech: ["Power BI", "Excel", "DAX", "Power Query"],
      features: [
        "Revenue Analysis",
        "Profit Analysis",
        "Location Insights",
        "Decomposition Tree",
        "Interactive Filters",
      ],
      image: "/project2.png",
      githubUrl: "https://github.com/PrithiArangaraj/Annual-Sales-Performance-Dashboard",
      category: "Power BI",
      featured: true,
    },
    {
      id: "mental-health-predictor",
      title: "Mental Health Predictor",
      description:
        "Built an NLP-powered application that analyzes social media posts to classify sentiment, emotions, and MBTI personality using transformer models, with automated report generation.",
      tech: ["Python", "NLP", "Transformers", "Streamlit"],
      features: [
        "Sentiment Analysis",
        "Emotion Detection",
        "MBTI Prediction",
        "PDF Reports",
        "CSV Export",
        "Real-time Dashboard",
      ],
      image: "/project3.png",
      githubUrl: "https://github.com/PrithiArangaraj/Mental-Health-Analyzer",
      category: "Python",
      featured: true,
    },
  ],

  certificates: [
    {
      title: "AWS Cloud Solution Architect",
      issuer: "Amazon Web Services",
      date: "2024",
    },
    {
      title: "Data Analyst",
      issuer: "Infosys Springboard",
      date: "2023",
    },
  ],

  education: [
    {
      degree: "B.Tech",
      field: "Artificial Intelligence and Data Science",
      institution: "Dhanalakshmi Srinivasan Engineering College",
      duration: "2021 — 2025",
      score: "8.2",
      scoreLabel: "CGPA",
    },
  ],

  experience: [],
};
