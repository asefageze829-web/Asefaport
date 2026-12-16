
import { motion } from "motion/react";

import {
  GraduationCap,
  BookOpen,
  CalendarDays,
} from "lucide-react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";

import { education } from "../data/education";
import { useLanguage } from "../context/LanguageContext";

function Education() {
  const { t, language } = useLanguage();

  const amharicText = language === "am";

  const translatedEducation = education.map((item) => ({
    ...item,
    qualification: t.education.entry.qualification,
    period: t.education.entry.period,
    description: t.education.entry.description,
    status: t.education.entry.status,
  }));

  return (
    <section id="education" className="section-padding bg-[#080e1b]">
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.education.eyebrow}
            title={t.education.title}
            description={t.education.description}
          />
        </Reveal>

        {/* EDUCATION CARDS */}
        <div className="mx-auto max-w-3xl space-y-6">
          {translatedEducation.map((item, index) => (
            <Reveal
              key={item.institution}
              direction="up"
              delay={index * 0.15}
            >
              <SurfaceCard className="group p-8 transition duration-300 hover:-translate-y-2 hover:border-brand/40 hover:shadow-lg hover:shadow-cyan-500/5">

                <div className="flex flex-col gap-6 sm:flex-row">

                  {/* EDUCATION ICON */}
                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand"
                  >
                    <GraduationCap size={34} />
                  </motion.div>

                  <div className="flex-1">

                    {/* STATUS */}
                    <span
                      className={`inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand ${
                        amharicText ? "leading-7" : ""
                      }`}
                    >
                      {item.status}
                    </span>

                    {/* INSTITUTION */}
                    <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-brand">
                      {item.institution}
                    </h3>

                    {/* QUALIFICATION */}
                    <p
                      className={`mt-2 text-base font-medium text-brand ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {item.qualification}
                    </p>

                    {/* PERIOD AND LEARNING */}
                    <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-400">

                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} className="shrink-0" />
                        <span className={amharicText ? "leading-8" : ""}>
                          {item.period}
                        </span>
                      </span>

                      <span className="flex items-center gap-2">
                        <BookOpen size={16} className="shrink-0" />
                        <span className={amharicText ? "leading-8" : ""}>
                          {t.education.academicLearning}
                        </span>
                      </span>

                    </div>

                    {/* DESCRIPTION */}
                    <p
                      className={`mt-5 text-sm leading-7 text-slate-400 ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {item.description}
                    </p>

                  </div>
                </div>

              </SurfaceCard>
            </Reveal>
          ))}
        </div>

      </Container>
    </section>
  );
}

export default Education;
