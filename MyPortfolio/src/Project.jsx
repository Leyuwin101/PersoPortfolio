import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaJava,
  FaReact,
  FaServer,
} from "react-icons/fa";
import {
  SiJavascript,
  SiJsonwebtokens,
  SiPostgresql,
  SiSpringboot,
  SiSupabase,
  SiTailwindcss,
} from "react-icons/si";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import Project1 from "./assets/Project1-LuxeFashion.png";
import Project2 from "./assets/Project2-GildedPalate.png";

const projects = [
  {
    title: "LuxeFashion",
    type: "E-commerce Experience",
    description:
      "A responsive fashion storefront built around clear product discovery, smooth checkout flow, and a premium visual shopping experience.",
    impact: "Focused on responsive layouts, reusable UI, and conversion-friendly presentation.",
    images: [Project1],
    tech: [
      { icon: <FaReact />, name: "React.js" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <FaGithub />, name: "GitHub" },
    ],
    demo: "#contact",
    github: "https://github.com/",
  },
  {
    title: "Gilded Palate",
    type: "Restaurant Platform",
    description:
      "A polished restaurant web application concept with refined menu presentation, strong visual hierarchy, and mobile-first browsing.",
    impact: "Designed to make dining content easy to scan while preserving an elegant brand feel.",
    images: [Project2, Project1],
    tech: [
      { icon: <FaReact />, name: "React.js" },
      { icon: <FaJava />, name: "Java" },
      { icon: <SiSpringboot />, name: "Spring Boot" },
      { icon: <FaServer />, name: "REST APIs" },
      { icon: <SiJsonwebtokens />, name: "JWT Auth" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiSupabase />, name: "Supabase" },
    ],
    demo: "#contact",
    github: "https://github.com/",
  },
];

const Project = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  const activeProject = useMemo(
    () =>
      activeProjectIndex === null ? null : projects[activeProjectIndex],
    [activeProjectIndex]
  );

  const openGallery = (projectIndex) => {
    setActiveProjectIndex(projectIndex);
    setActiveImageIndex(0);
  };

  const closeGallery = () => setActiveProjectIndex(null);

  const showNext = useCallback(() => {
    if (!activeProject) return;
    setActiveImageIndex((current) => (current + 1) % activeProject.images.length);
  }, [activeProject]);

  const showPrevious = useCallback(() => {
    if (!activeProject) return;
    setActiveImageIndex(
      (current) =>
        (current - 1 + activeProject.images.length) % activeProject.images.length
    );
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, showNext, showPrevious]);

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const touchEnd = event.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;

    if (Math.abs(distance) > 45) {
      if (distance > 0) showNext();
      else showPrevious();
    }

    setTouchStart(null);
  };

  return (
    <section id="projects" className="section projects">
      <div className="section-heading">
        <span className="eyebrow">Selected Work</span>
        <h2>Project showcases with product thinking and technical depth.</h2>
        <p>
          Each project is presented with the architecture, interface decisions,
          and interaction details that matter to real users and hiring teams.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Motion.article
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <button
              className="project-image"
              onClick={() => openGallery(index)}
              aria-label={`Open ${project.title} screenshots`}
            >
              <img src={project.images[0]} alt={`${project.title} screenshot`} loading="lazy" />
              <span className="image-overlay">
                <FiMaximize2 />
                Preview Gallery
              </span>
            </button>

            <div className="project-content">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-impact">{project.impact}</p>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech.name}>
                    {tech.icon}
                    {tech.name}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a className="btn compact primary" href={project.demo}>
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
                <a
                  className="btn compact ghost"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          </Motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <Motion.div
            className="gallery-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <Motion.div
              className="gallery-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} gallery`}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="gallery-header">
                <div>
                  <span className="project-type">{activeProject.type}</span>
                  <h3>{activeProject.title}</h3>
                </div>
                <button className="gallery-close" onClick={closeGallery} aria-label="Close gallery">
                  <FiX />
                </button>
              </div>

              <div
                className="gallery-stage"
                onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
                onTouchEnd={handleTouchEnd}
              >
                <button className="gallery-nav prev" onClick={showPrevious} aria-label="Previous image">
                  <FiArrowLeft />
                </button>
                <AnimatePresence mode="wait">
                  <Motion.img
                    key={`${activeProject.title}-${activeImageIndex}`}
                    src={activeProject.images[activeImageIndex]}
                    alt={`${activeProject.title} screenshot ${activeImageIndex + 1}`}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -32 }}
                    transition={{ duration: 0.24 }}
                  />
                </AnimatePresence>
                <button className="gallery-nav next" onClick={showNext} aria-label="Next image">
                  <FiArrowRight />
                </button>
              </div>

              <div className="gallery-footer">
                <div className="gallery-dots" aria-label="Gallery slides">
                  {activeProject.images.map((_, index) => (
                    <button
                      key={index}
                      className={index === activeImageIndex ? "active" : ""}
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Show screenshot ${index + 1}`}
                    />
                  ))}
                </div>
                <span>
                  {activeImageIndex + 1} / {activeProject.images.length}
                </span>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Project;
