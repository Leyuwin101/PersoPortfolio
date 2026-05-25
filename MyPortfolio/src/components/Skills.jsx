import { motion as Motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { skillGroups } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const Skills = () => {
  return (
    <section id="skills" className="relative z-10 scroll-mt-24 bg-sage-100/60 px-4 py-20 lg:py-28">
      <div className="mx-auto w-[min(1180px,100%)]">
        <SectionHeader
          eyebrow="Skills"
          title="A practical stack for complete web application delivery."
          text="Organized across frontend, backend, database work, and deployment tooling."
        />

        <Motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {skillGroups.map((group) => (
            <Motion.article
              key={group.title}
              className="rounded-3xl border border-sage-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-sage-400 hover:shadow-soft"
              variants={fadeUp}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-100 text-xl text-sage-900">
                  {group.icon}
                </span>
                <h3 className="text-xl font-black text-zinc-950">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill.name} className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-bold text-zinc-700">
                    {skill.icon}
                    {skill.name}
                  </span>
                ))}
              </div>
            </Motion.article>
          ))}
        </Motion.div>
      </div>
    </section>
  );
};

export default Skills;
