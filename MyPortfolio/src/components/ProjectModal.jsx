import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";

const ProjectModal = ({ project, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const activeMedia = project.media[activeIndex];

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % project.media.length);
  }, [project.media.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + project.media.length) % project.media.length);
  }, [project.media.length]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, showNext, showPrevious]);

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const distance = touchStart - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 45) {
      if (distance > 0) showNext();
      else showPrevious();
    }
    setTouchStart(null);
  };

  return (
    <Motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-zinc-950/70 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <Motion.div
        className="w-[min(1080px,100%)] overflow-hidden rounded-3xl border border-white/20 bg-white shadow-soft"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} screenshot gallery`}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ duration: 0.22 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 p-4 sm:p-5">
          <div>
            <span className="text-xs font-black uppercase tracking-normal text-sage-800">{project.type}</span>
            <h3 className="text-2xl font-black text-zinc-950">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-sage-50" aria-label="Close gallery">
            <FiX />
          </button>
        </div>

        <div
          className="relative grid min-h-[280px] place-items-center bg-sage-50"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <button type="button" onClick={showPrevious} className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-zinc-900 shadow-sm transition hover:bg-sage-100" aria-label="Previous image">
            <FiArrowLeft />
          </button>
          <AnimatePresence mode="wait">
            {activeMedia.type === "video" ? (
              <Motion.video
                key={`${project.title}-${activeIndex}`}
                src={activeMedia.src}
                className="max-h-[68vh] w-full object-contain"
                controls
                playsInline
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.22 }}
              />
            ) : (
              <Motion.img
              key={`${project.title}-${activeIndex}`}
              src={activeMedia.src}
              alt={activeMedia.alt}
              className="max-h-[68vh] w-full object-contain"
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.22 }}
              />
            )}
          </AnimatePresence>
          <button type="button" onClick={showNext} className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-zinc-900 shadow-sm transition hover:bg-sage-100" aria-label="Next image">
            <FiArrowRight />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex gap-2" aria-label="Gallery slides">
            {project.media.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition ${index === activeIndex ? "w-9 bg-zinc-950" : "w-2.5 bg-zinc-300"}`}
                aria-label={`Show ${item.type} ${index + 1}`}
              />
            ))}
          </div>
          <span className="text-sm font-bold text-zinc-500">
            {activeIndex + 1} / {project.media.length}
          </span>
        </div>
      </Motion.div>
    </Motion.div>
  );
};

export default ProjectModal;
