import type { ComponentType } from "react";
import {
  Bot,
  Braces,
  BrainCircuit,
  Cloud,
  CreditCard,
  GraduationCap,
  Landmark,
  Music,
  Network,
  PhoneCall,
  ShoppingBag,
  Waypoints,
} from "lucide-react";
import { FaAws, FaJava, FaLinkedinIn } from "react-icons/fa6";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGmail,
  SiHtml5,
  SiJavascript,
  SiLeetcode,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTelegram,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export type Icon = ComponentType<{ className?: string; "aria-hidden"?: "true" }>;

export const profile = {
  name: "Davit Sharma",
  initials: "DS",
  role: "Software Developer",
  /** Follows "I'm Davit Sharma" in the hero. */
  intro:
    "a Computer Engineering student and Software Developer passionate about building practical digital solutions, exploring modern technologies, and solving real-world problems through code.",
  location: "Rajkot, Gujarat, India",
  email: "davitsharma7739@gmail.com",
  resumeUrl: "/Davit_Sharma_Resume.pdf",
  resumeFileName: "Davit_Sharma_Resume.pdf",
  /** Hero portrait, a square image. Set to null to show the initials instead. */
  photoUrl: "/davit-sharma.jpg" as string | null,
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navLinks)[number]["id"];

export const aboutTabs = [
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "profile", label: "Profile" },
] as const;

export type AboutTab = (typeof aboutTabs)[number]["id"];

export type Social = {
  label: "GitHub" | "LinkedIn" | "Gmail" | "Telegram" | "LeetCode";
  handle: string;
  url: string;
  icon: Icon;
};

export const socials: Social[] = [
  {
    label: "GitHub",
    handle: "codewithdavit",
    url: "https://github.com/codewithdavit",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    handle: "Davit Sharma",
    url: "https://www.linkedin.com/in/davit-sharma-40b77732a/",
    icon: FaLinkedinIn,
  },
  { label: "Gmail", handle: profile.email, url: `mailto:${profile.email}`, icon: SiGmail },
  {
    label: "Telegram",
    handle: "@Davitsharma4",
    url: "https://t.me/Davitsharma4",
    icon: SiTelegram,
  },
  {
    label: "LeetCode",
    handle: "Davitsharma",
    url: "https://leetcode.com/u/Davitsharma/",
    icon: SiLeetcode,
  },
];

/** Web links open in a new tab; mailto links hand over to the email app. */
export function externalLinkProps(url: string) {
  return url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export const education = [
  {
    title: "B.Tech in Computer Engineering",
    place: "Marwadi University, Rajkot",
    period: "2024–2028",
  },
  { title: "Class 12th", place: "BSEB Board", period: "2024" },
  { title: "Class 10th", place: "BSEB Board", period: "2022" },
];

export const internship = {
  organisation: "IBM SkillsBuild",
  title: "Machine Learning & Applied AI Internship Program",
  details: [
    "Six-week training programme.",
    "Associated with AICTE and BharatCares.",
    "Focused on machine learning and applied AI learning.",
  ],
};

export const techIcons: Record<string, Icon> = {
  JavaScript: SiJavascript,
  "IBM Bob": Bot,
  MongoDB: SiMongodb,
  "Express.js": SiExpress,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  "Machine Learning": BrainCircuit,
  HTML: SiHtml5,
  CSS: SiCss,
};

export const skillGroups: { title: string; skills: { name: string; icon: Icon }[] }[] = [
  {
    title: "Programming",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "React.js", icon: SiReact },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "VS Code", icon: VscVscode },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
    ],
  },
  {
    title: "Cloud",
    skills: [
      { name: "AWS EC2", icon: FaAws },
      { name: "IBM Cloud", icon: Cloud },
    ],
  },
  {
    title: "Core concepts",
    skills: [
      { name: "Data Structures and Algorithms", icon: Network },
      { name: "Object-Oriented Programming", icon: Braces },
      { name: "RESTful APIs", icon: Waypoints },
    ],
  },
];

export type Project = {
  name: string;
  status: "Completed" | "In progress";
  tech: string[];
  description: string;
  icon: Icon;
  /** Omit until a repository link is supplied. */
  github?: string;
  /** Only set when a real, working demo exists. */
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "StudyMate AI",
    status: "In progress",
    tech: ["JavaScript", "IBM Bob"],
    description:
      "AI-powered student study assistant designed to support students with study-related tasks.",
    github: "https://github.com/codewithdavit/Studymate-ai",
    icon: GraduationCap,
  },
  {
    name: "MERN E-Commerce Website",
    status: "Completed",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description: "E-commerce application focused on online shopping functionality.",
    // Restore once public (returns 404 today): https://github.com/codewithdavit/mern-ecommerce
    icon: ShoppingBag,
  },
  {
    name: "Credit Card Fraud Detection",
    status: "Completed",
    tech: ["Python", "Machine Learning"],
    description:
      "A data-driven project focused on identifying potentially fraudulent credit card transactions.",
    icon: CreditCard,
  },
  {
    name: "Fraud Call & SMS Detector",
    status: "Completed",
    tech: ["JavaScript", "Python", "HTML", "CSS"],
    description: "A project focused on detecting potentially suspicious calls and SMS messages.",
    github: "https://github.com/codewithdavit/MINI-PROJECT",
    icon: PhoneCall,
  },
  {
    name: "College Clone",
    status: "Completed",
    tech: ["HTML", "CSS"],
    description: "A college website interface inspired by Marwadi University.",
    github: "https://github.com/codewithdavit/College-Clone-",
    icon: Landmark,
  },
  {
    name: "Musicweb",
    status: "Completed",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "A music-themed website featuring song listings and a browser-based music player.",
    github: "https://github.com/codewithdavit/Musicweb",
    icon: Music,
  },
];

export const hackathons = [
  { name: "Smart India Hackathon (SIH)", role: "Participant" },
  { name: "TCS College-Level Hackathon", role: "Participant" },
];

export const certifications = [
  { title: "Machine Learning & Applied AI", issuer: "IBM SkillsBuild" },
  { title: "Foundational Course on Applied Machine Learning and AI", issuer: "CII" },
  { title: "Data Science Essentials with Python", issuer: "Cisco Networking Academy" },
  { title: "Python Fundamentals", issuer: "Infosys Springboard" },
  {
    title: "Problem Solving Using Computational Thinking",
    issuer: "University of Michigan / Coursera",
  },
  { title: "Introduction to Data Preprocessing", issuer: "Infosys Springboard" },
  { title: "Linux Essentials", issuer: "Cisco Networking Academy" },
];
