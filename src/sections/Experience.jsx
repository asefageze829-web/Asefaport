
import { motion } from "motion/react";

import { BriefcaseBusiness, Code2 } from "lucide-react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";

import { experiences } from "../data/experience";
import { useLanguage } from "../context/LanguageContext";

function Experience() {
  const { t, language } = useLanguage();

  const experienceKeys = ["learning", "projects"];

  const translatedExperiences = experiences.map((item, index) => ({
    ...item,
    ...t.experience.entries[experienceKeys[index]],
  }));

  const amharicText = language === "am";

  return (
    <section id="experience" className="section-padding bg-dark">
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.experience.eyebrow}
            title={t.experience.title}
            description={t.experience.description}
          />
        </Reveal>

        {/* EXPERIENCE TIMELINE */}
        <div className="mx-auto max-w-3xl">
          <div className="relative space-y-8 border-l border-brand/30 pl-7 sm:pl-10">

            {translatedExperiences.map((item, index) => (
              <Reveal
                key={experienceKeys[index]}
                direction="right"
                delay={index * 0.15}
              >
                <div className="relative">

                  {/* TIMELINE DOT */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.15,
                    }}
                    className="absolute -left-[35px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-4 border-dark bg-brand shadow-lg shadow-cyan-500/30 sm:-left-[47px]"
                  />

                  {/* EXPERIENCE CARD */}
                  <SurfaceCard className="group transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-cyan-500/5">

                    {/* PERIOD AND TYPE */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                        {item.period}
                      </span>

                      <span className="text-xs text-slate-500">
                        {item.type}
                      </span>
                    </div>

                    {/* ROLE AND ORGANIZATION */}
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"
                      >
                        {item.type === t.experience.entries.learning.type ? (
                          <Code2 size={22} />
                        ) : (
                          <BriefcaseBusiness size={22} />
                        )}
                      </motion.div>

                      <div>
                        <h3
                          className={`text-lg font-bold text-white transition-colors group-hover:text-brand ${
                            amharicText ? "leading-9" : ""
                          }`}
                        >
                          {item.role}
                        </h3>

                        <p className="mt-1 text-sm text-brand">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p
                      className={`mt-5 text-sm leading-7 text-slate-400 ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {item.description}
                    </p>

                  </SurfaceCard>
                </div>
              </Reveal>
            ))}

          </div>
        </div>

      </Container>
    </section>
  );
}

export default Experience;
