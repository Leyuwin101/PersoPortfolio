import { motion as Motion } from "framer-motion";
import { FiGithub, FiMail } from "react-icons/fi";
import { fadeUp } from "../animations/variants";

const Footer = () => {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-24 bg-sage-950 px-4 py-12 text-black">
  <Motion.div
    className="mx-auto flex w-[min(1180px,100%)] flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.35 }}
    variants={fadeUp}
    transition={{ duration: 0.55 }}
  >
    <div className="max-w-2xl">
      <span className="text-xs font-black uppercase tracking-normal text-black">Available for opportunities</span>
      <h2 className="mt-2 text-balance text-2xl font-black leading-tight sm:text-3xl">
        Let us build something reliable, useful, and polished.
      </h2>
      <p className="mt-3 leading-7 text-white/70">
        Open to full-stack development roles, internships, freelance projects, and product-focused collaborations.
      </p>
    </div>

    <div className="flex flex-col gap-2 sm:flex-row">
      <a href="mailto:leeuwindave@example.com" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-white px-4 font-extrabold text-black transition hover:-translate-y-1 hover:bg-sage-100">
        <FiMail />
        Email Me
      </a>
      <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-4 font-extrabold text-black transition hover:-translate-y-1 hover:bg-white/10">
        <FiGithub />
        GitHub
      </a>
    </div>
  </Motion.div>
  <p className="mx-auto mt-6 w-[min(1180px,100%)] text-xs text-white/45">
    {"\u00a9"} 2026 Leeuwin Dave Mahinay. Built with React, Tailwind CSS, and Framer Motion.
  </p>
</footer>
  );
};

export default Footer;
