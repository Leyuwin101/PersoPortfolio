import { motion as Motion } from "framer-motion";
import profileImg from "./assets/profile.jpg";
import {
  FaDocker,
  FaGithub,
  FaJava,
  FaReact,
  FaServer,
} from "react-icons/fa";
import {
  SiJavascript,
  SiJsonwebtokens,
  SiPostgresql,
  SiRender,
  SiSpringboot,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { FiArrowDownRight, FiLayers, FiZap } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { value: "10+", label: "Full-stack features shipped" },
  { value: "4", label: "Production deployment tools" },
  { value: "100%", label: "Focus on clean, scalable code" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: <FaReact />,
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "UI/UX Systems", icon: <FiLayers /> },
    ],
  },
  {
    title: "Backend",
    icon: <SiSpringboot />,
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "REST APIs", icon: <FaServer /> },
      { name: "JWT Auth", icon: <SiJsonwebtokens /> },
      { name: "Swagger", icon: <SiSwagger /> },
    ],
  },
  {
    title: "Database",
    icon: <SiPostgresql />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Supabase", icon: <SiSupabase /> },
      { name: "Data Modeling", icon: <FiLayers /> },
    ],
  },
  {
    title: "Deployment Tools",
    icon: <FaDocker />,
    skills: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Git & GitHub", icon: <FaGithub /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Render", icon: <SiRender /> },
    ],
  },
];

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="hero-bg" aria-hidden="true">
        <span className="grid-glow" />
        <span className="particle particle-one" />
        <span className="particle particle-two" />
        <span className="particle particle-three" />
        <div className="walking-stage">
          <div className="walker">
            <span className="walker-head" />
            <span className="walker-body" />
            <span className="walker-arm walker-arm-left" />
            <span className="walker-arm walker-arm-right" />
            <span className="walker-leg walker-leg-left" />
            <span className="walker-leg walker-leg-right" />
          </div>
        </div>
      </div>

      <div className="hero-layout">
        <Motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.75 }}
        >
          <span className="eyebrow">Full-Stack Developer</span>
          <h1>
            Building polished web apps with clean architecture and thoughtful
            user experiences.
          </h1>
          <p>
            I am Leeuwin Dave Mahinay, a developer focused on React, Java,
            Spring Boot, scalable APIs, and responsive interfaces that feel fast,
            useful, and recruiter-ready.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              View Projects <FiArrowDownRight />
            </a>
            <a className="btn secondary" href="#contact">
              Start a Conversation
            </a>
          </div>
        </Motion.div>

        <Motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="profile-card">
            <img src={profileImg} alt="Leeuwin Dave Mahinay" loading="eager" />
            <div className="profile-status">
              <span />
              Open to work
            </div>
          </div>
          <Motion.div
            className="floating-card api-card"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiZap />
            <span>Fast APIs</span>
          </Motion.div>
          <Motion.div
            className="floating-card ui-card"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiLayers />
            <span>Scalable UI</span>
          </Motion.div>
        </Motion.div>
      </div>

      <Motion.div
        className="about-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <Motion.div className="story-card" variants={fadeUp}>
          <span className="eyebrow">About Me</span>
          <h2>Developer with a product mindset.</h2>
          <p>
            I enjoy transforming practical ideas into full-stack applications
            with clear flows, maintainable code, and interfaces that make sense
            immediately. My work blends backend structure with frontend polish,
            so the final product is not only functional but pleasant to use.
          </p>
          <p>
            I am especially interested in scalable systems, clean API contracts,
            authentication, performance optimization, and UI/UX details that
            help users complete work with confidence.
          </p>
        </Motion.div>

        <Motion.div className="stats-grid" variants={fadeUp}>
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Motion.div>
      </Motion.div>

      <Motion.div
        className="skills-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        transition={{ staggerChildren: 0.08 }}
      >
        <div className="section-heading">
          <span className="eyebrow">Tech Stack</span>
          <h2>Tools I use to ship complete web applications.</h2>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <Motion.article className="skill-card" key={group.title} variants={fadeUp}>
              <div className="skill-card-heading">
                <span>{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill.name}>
                    {skill.icon}
                    {skill.name}
                  </span>
                ))}
              </div>
            </Motion.article>
          ))}
        </div>
      </Motion.div>
    </section>
  );
};

export default About;
