import {
  FaGithub,
  FaJava,
  FaPhp,
  FaReact,
  FaServer,
} from "react-icons/fa";
import {
  SiJavascript,
  SiJsonwebtokens,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiRender,
  SiSpringboot,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FiDatabase, FiGitBranch, FiLayers, FiShield, FiTrendingUp } from "react-icons/fi";
import profileImage from "../assets/profile.jpg";
import luxeFashionImage from "../assets/Project1-LuxeFashion.png";
import gildedPalateImage from "../assets/Project2-GildedPalate.png";
import sariStoreImageOne from "../assets/Project3-SariStrore-1 (1).png";
import sariStoreImageTwo from "../assets/Project3-SariStrore-1 (2).png";
import sariStoreImageThree from "../assets/Project3-SariStrore-1 (3).png";
import expenseTrackerImage from "../assets/Project4-ExpenseTracker.png";
import expenseTrackerVideo from "../assets/Project4-ExpenseTracker.mp4";

const image = (src, alt) => ({ type: "image", src, alt });
const video = (src, title) => ({ type: "video", src, title });

export const profile = {
  image: profileImage,
  name: "Leeuwin Dave Mahinay",
};

export const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const highlights = [
  { icon: <FiLayers />, title: "Full-stack delivery", text: "From data models and APIs to polished, responsive interfaces." },
  { icon: <FiShield />, title: "Reliable systems", text: "Authentication, validation, documentation, and maintainable contracts." },
  { icon: <FiTrendingUp />, title: "UX performance", text: "Interfaces tuned for clarity, speed, and repeated everyday use." },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: <FaReact />,
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    skills: [
      { name: "Java Spring Boot", icon: <SiSpringboot /> },
      { name: "PHP", icon: <FaPhp /> },
    ],
  },
  {
    title: "Database",
    icon: <FiDatabase />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Tools & Deployment",
    icon: <FiGitBranch />,
    skills: [
      { name: "JWT", icon: <SiJsonwebtokens /> },
      { name: "Swagger", icon: <SiSwagger /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Render", icon: <SiRender /> },
    ],
  },
];

export const projects = [
  {
    title: "SariStore IMS",
    type: "Featured Project",
    description:
      "A modern Inventory Management System for sari-sari stores with inventory tracking, analytics, authentication, and responsive dashboard features.",
    tech: [
      "Java Spring Boot",
      "PostgreSQL",
      "JWT",
      "Postman",
      "React.js",
      "JavaScript",
      "Swagger",
      "Tailwind CSS",
      "Vercel",
      "Render",
      "GitHub",
    ],
    media: [
      image(sariStoreImageOne, "SariStore IMS inventory dashboard"),
      image(sariStoreImageTwo, "SariStore IMS product management screen"),
      image(sariStoreImageThree, "SariStore IMS analytics screen"),
    ],
    liveUrl: "https://ssims-project-frontend.vercel.app",
    featured: true,
  },
  {
    title: "LuxeFashion",
    type: "eCommerce Website",
    description: "An eCommerce website project.",
    tech: ["React.js", "TypeScript"],
    media: [image(luxeFashionImage, "LuxeFashion storefront screenshot")],
  },
  {
    title: "Gilded Palate",
    type: "Restaurant Website",
    description: "A restaurant website project.",
    tech: ["PHP", "MySQL"],
    media: [image(gildedPalateImage, "Gilded Palate restaurant website screenshot")],
  },
  {
    title: "ExpenseTracker",
    type: "Finance Application",
    description: "An expense tracking and financial management application.",
    tech: ["Java Spring Boot", "PostgreSQL", "JWT", "React.js", "JavaScript", "GitHub"],
    media: [
      image(expenseTrackerImage, "ExpenseTracker dashboard screenshot"),
      video(expenseTrackerVideo, "ExpenseTracker walkthrough video"),
    ],
  },
];
