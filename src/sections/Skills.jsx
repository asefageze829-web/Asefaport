
import { motion } from "motion/react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";

import StaggerContainer, {
  StaggerItem,
} from "../components/common/StaggerContainer";

import {
  skillCategories,
  skillHighlights,
} from "../data/skills";

import { useLanguage } from "../context/LanguageContext";

function Skills() {
  const { t, language } = useLanguage();

  // Connect existing skill categories to translation keys.
  const categoryKeys = [
    "frontend",
    "backend",
    "database",
  ];

  // Connect existing highlight cards to translation keys.
  const highlightKeys = [
    "programming",
    "uiDevelopment",
    "responsive",
    "dataManagement",
    "backendConcepts",
    "problemSolving",
  ];

  const translatedCategories = skillCategories.map(
    (category, index) => ({
      ...category,
      ...t.skills.categories[categoryKeys[index]],
    })
  );

  const translatedHighlights = skillHighlights.map(
    (item, index) => ({
      ...item,
      ...t.skills.highlights[highlightKeys[index]],
    })
  );

  const amharicText = language === "am";

  return (
    <section id="skills" className="section-padding bg-dark">
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.skills.eyebrow}
            title={t.skills.title}
            description={t.skills.description}
          />
        </Reveal>

        {/* SKILL CATEGORIES */}
        <StaggerContainer
          className="grid gap-6 lg:grid-cols-3"
          stagger={0.18}
          delay={0.15}
        >
          {translatedCategories.map((category) => (
            <StaggerItem key={category.title}>
              <motion.div
                whileHover={{ y: -7 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <SurfaceCard className="h-full border border-white/10 transition-colors duration-300 hover:border-brand/40">

                  <h3
                    className={`mb-3 text-xl font-bold text-white ${
                      amharicText ? "leading-9" : ""
                    }`}
                  >
                    {category.title}
                  </h3>

                  <p
                    className={`mb-6 text-sm leading-7 text-slate-400 ${
                      amharicText ? "leading-9" : ""
                    }`}
                  >
                    {category.description}
                  </p>

                  {/* SKILL BADGES */}
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: skillIndex * 0.07,
                        }}
                        whileHover={{
                          scale: 1.08,
                          y: -3,
                        }}
                        className="cursor-default rounded-lg border border-brand/20 bg-brand/5 px-3 py-2 text-sm text-brand transition-colors hover:border-brand/50 hover:bg-brand/10"
                        title={t.skills.learning}
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>

                </SurfaceCard>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* SKILL HIGHLIGHTS HEADING */}
        <Reveal direction="up">
          <h3
            className={`mb-8 mt-16 text-center text-2xl font-bold text-white ${
              amharicText ? "leading-10" : ""
            }`}
          >
            {t.skills.capabilities}
          </h3>
        </Reveal>

        {/* SKILL HIGHLIGHT CARDS */}
        <StaggerContainer
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.14}
          delay={0.1}
        >
          {translatedHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <SurfaceCard className="h-full border border-white/10 transition-colors duration-300 hover:border-brand/40">

                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"
                    >
                      <Icon size={25} />
                    </motion.div>

                    <h4
                      className={`mb-2 font-bold text-white ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {item.title}
                    </h4>

                    <p
                      className={`text-sm leading-7 text-slate-400 ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {item.description}
                    </p>

                  </SurfaceCard>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </Container>
    </section>
  );
}

export default Skills;
