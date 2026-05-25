import { motion as Motion } from "framer-motion";
import { FiCpu, FiDatabase, FiLayout } from "react-icons/fi";
import { fadeUp, staggerContainer } from "../animations/variants";
import { highlights } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const About = () => {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 px-4 py-20 lg:py-28">
      <div className="mx-auto w-[min(1180px,100%)]">
        <SectionHeader
          eyebrow="About Me"
          title="A developer focused on scalable systems and clean product experiences."
          text="I enjoy connecting backend structure with frontend clarity: clean APIs, thoughtful data design, responsive layouts, and UI details that make software feel dependable."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Motion.article
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-soft sm:p-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <div className="grid gap-5 text-base leading-8 text-zinc-600">
              <p>
                My work sits across full-stack development: building Spring Boot services, PostgreSQL-backed features, authentication flows, and React interfaces that stay usable across mobile, tablet, laptop, desktop, and ultrawide screens.
              </p>
              <p>
                I care about clean architecture, performance, and optimization because small technical choices shape how easy a product is to maintain. I also enjoy UI/UX work, especially turning complex workflows into layouts that are easy to scan and act on.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: <FiCpu />, label: "Backend logic" },
                { icon: <FiLayout />, label: "Frontend polish" },
                { icon: <FiDatabase />, label: "Data design" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-sage-50 p-4 text-sm font-extrabold text-zinc-900">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-white text-sage-800 shadow-sm">
                    {item.icon}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </Motion.article>

          <Motion.div
            className="grid gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer}
          >
            {highlights.map((item) => (
              <Motion.article key={item.title} className="rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-sm" variants={fadeUp}>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-zinc-950 text-xl text-white">
                  {item.icon}
                </span>
                <h3 className="text-xl font-black text-zinc-950">{item.title}</h3>
                <p className="mt-2 leading-7 text-zinc-600">{item.text}</p>
              </Motion.article>
            ))}
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
