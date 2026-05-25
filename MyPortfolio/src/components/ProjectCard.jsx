import { motion as Motion } from "framer-motion";
import { FiExternalLink, FiMaximize2, FiPlayCircle } from "react-icons/fi";
import { fadeUp } from "../animations/variants";

const ProjectCard = ({ project, index, onOpen }) => {
  const isFeatured = project.featured;
  const cover = project.media[0];
  const hasVideo = project.media.some((item) => item.type === "video");

  return (
    <Motion.article
      className={`group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-sage-300 hover:shadow-soft ${
        isFeatured ? "grid gap-0 lg:grid-cols-[1.08fr_0.92fr]" : ""
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={fadeUp}
      transition={{ duration: 0.55, delay: index * 0.04 }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full overflow-hidden bg-sage-50 text-left"
        aria-label={`Open ${project.title} gallery`}
      >
        {cover.type === "video" ? (
          <video
            src={cover.src}
            muted
            loop
            playsInline
            className={`w-full object-cover transition duration-500 group-hover:scale-105 ${isFeatured ? "aspect-[16/10] lg:h-full" : "aspect-[16/10]"}`}
          />
        ) : (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className={`w-full object-cover transition duration-500 group-hover:scale-105 ${isFeatured ? "aspect-[16/10] lg:h-full" : "aspect-[16/10]"}`}
          />
        )}
        {hasVideo && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-black text-sage-900 shadow-sm">
            <FiPlayCircle />
            Video
          </span>
        )}
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-zinc-950/90 px-4 py-2 text-sm font-extrabold text-white opacity-0 shadow-sm transition group-hover:opacity-100">
          <FiMaximize2 />
          Preview
        </span>
      </button>

      <div className={isFeatured ? "p-6 sm:p-8 lg:p-10" : "p-6"}>
        <span className="mb-3 inline-flex rounded-full bg-sage-100 px-3 py-1 text-xs font-black uppercase tracking-normal text-sage-900">
          {project.type}
        </span>
        <h3 className={`${isFeatured ? "text-3xl sm:text-4xl" : "text-2xl"} font-black text-zinc-950`}>
          {project.title}
        </h3>
        <p className="mt-4 leading-8 text-zinc-600">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="rounded-full border border-zinc-200 bg-stone-50 px-3 py-2 text-xs font-extrabold text-zinc-700">
              {tech}
            </span>
          ))}
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sage-800 px-5 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-sage-900"
          >
            <FiExternalLink />
            Live Project
          </a>
        )}
      </div>
    </Motion.article>
  );
};

export default ProjectCard;
