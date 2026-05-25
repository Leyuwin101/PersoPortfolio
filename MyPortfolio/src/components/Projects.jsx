import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeader from "./SectionHeader";

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id="projects" className="relative z-10 scroll-mt-24 px-4 py-20 lg:py-28">
      <div className="mx-auto w-[min(1180px,100%)]">
        <SectionHeader
          eyebrow="Projects"
          title="Modern project showcases with real screens and walkthroughs."
          text="Open each project to view screenshots, MP4 demos, keyboard navigation, previous/next controls, and mobile swipe gestures."
        />

        <div className="space-y-6">
          <ProjectCard project={featuredProject} index={0} onOpen={() => setActiveProject(featuredProject)} />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index + 1} onOpen={() => setActiveProject(project)} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
