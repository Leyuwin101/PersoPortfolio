import { motion as Motion } from "framer-motion";
import { FiArrowDownRight, FiMail, FiServer, FiZap } from "react-icons/fi";
import { fadeUp } from "../animations/variants";
import { profile } from "../data/portfolioData";

const Hero = () => {
  return (
    <section id="home" className="relative z-10 scroll-mt-24 px-4 pb-20 pt-16 sm:pt-24 lg:pb-28">
      <div className="mx-auto grid w-[min(1180px,100%)] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <Motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.65 }}>
          <span className="mb-5 inline-flex rounded-full border border-sage-300 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-normal text-sage-800 shadow-sm">
            Full-Stack Developer
          </span>
          <h1 className="max-w-4xl text-balance text-5xl font-black leading-[1.02] text-zinc-950 sm:text-6xl xl:text-7xl">
            Clean web applications with reliable backends and polished interfaces.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-zinc-600">
            I build responsive React experiences, Spring Boot APIs, database-backed systems, and product workflows that feel calm, fast, and maintainable.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 font-extrabold text-white shadow-soft transition hover:-translate-y-1 hover:bg-sage-800">
              View Projects <FiArrowDownRight />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 font-extrabold text-zinc-900 shadow-sm transition hover:-translate-y-1 hover:border-sage-300 hover:bg-sage-50">
              Contact Me <FiMail />
            </a>
          </div>
        </Motion.div>

        <Motion.div
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="relative rounded-[2rem] border border-sage-200 bg-white p-4 shadow-soft">
            <div className="overflow-hidden rounded-[1.5rem] bg-sage-100">
              <img
                src={profile.image}
                alt={profile.name}
                loading="eager"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-sage-200 bg-white/95 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase text-sage-800">Portfolio</p>
                  <p className="text-xl font-black text-zinc-950">{profile.name}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage-700 text-xl text-white">
                  <FiZap />
                </span>
              </div>
            </div>
            <Motion.div
              className="absolute -right-3 top-8 hidden items-center gap-2 rounded-full border border-sage-200 bg-white px-4 py-3 text-sm font-extrabold text-zinc-800 shadow-sm sm:flex"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiServer className="text-sage-700" />
              Full-stack
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Hero;
