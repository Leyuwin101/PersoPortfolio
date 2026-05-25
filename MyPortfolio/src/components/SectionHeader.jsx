import { motion as Motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

const SectionHeader = ({ eyebrow, title, text, align = "center" }) => {
  const centered = align === "center";

  return (
    <Motion.div
      className={`mx-auto mb-10 max-w-3xl ${centered ? "text-center" : "text-left"}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
    >
      <span className="mb-4 inline-flex rounded-full border border-sage-300 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-normal text-sage-800 shadow-sm">
        {eyebrow}
      </span>
      <h2 className="text-balance text-3xl font-black leading-tight text-zinc-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-pretty text-base leading-8 text-zinc-600 sm:text-lg">{text}</p>}
    </Motion.div>
  );
};

export default SectionHeader;
