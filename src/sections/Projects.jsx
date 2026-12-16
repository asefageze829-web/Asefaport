
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";

import StaggerContainer, {
  StaggerItem,
} from "../components/common/StaggerContainer";

import SurfaceCard from "../components/ui/SurfaceCard";
import ProjectCard from "../components/ui/ProjectCard";

import {
  projects,
  projectCategories,
} from "../data/projects";

import { useLanguage } from "../context/LanguageContext";

function Projects() {
  const { t, language } = useLanguage();

  const [activeCategory, setActiveCategory] = useState("All");

  const amharicText = language === "am";

  // Translate category labels without changing their original values.
  const categoryLabels = {
    All: t.projects.all,
    Frontend: t.projects.frontend,
    "Full Stack": t.projects.fullStack,
  };

  // Translate project content using stable project IDs.
  const projectTranslationKeys = {
    1: "portfolio",
    2: "woreda",
    3: "sundaySchool",
    4: "dukan",
  };

  const translatedProjects = projects.map((project) => {
    const translationKey = projectTranslationKeys[project.id];
    const translatedItem = t.projects.items[translationKey];

    return {
      ...project,
      title: translatedItem?.title || project.title,
      description:
        translatedItem?.description || project.description,
      category: categoryLabels[project.category] || project.category,
      status:
        project.status === "In Development"
          ? t.projects.status.inDevelopment
          : project.status === "Project Work"
            ? t.projects.status.projectWork
            : project.status,
    };
  });

  // Filter using the original category values.
  const filteredProjects =
    activeCategory === "All"
      ? translatedProjects
      : translatedProjects.filter(
          (project) =>
            projects.find((original) => original.id === project.id)
              ?.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden bg-dark"
    >
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />
        </Reveal>

        {/* PROJECT CATEGORY FILTERS */}
        <Reveal direction="up" delay={0.1}>
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {projectCategories.map((category) => (
              <motion.button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "border-brand bg-brand text-dark shadow-lg shadow-brand/20"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-brand hover:text-brand"
                } ${amharicText ? "leading-8" : ""}`}
              >
                {categoryLabels[category] || category}
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* PROJECT COUNT */}
        <div className="mb-6 flex items-center justify-between">
          <p className={`text-sm text-slate-400 ${amharicText ? "leading-8" : ""}`}>
            {t.projects.showing}{" "}
            <motion.span
              key={filteredProjects.length}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block font-bold text-brand"
            >
              {filteredProjects.length}
            </motion.span>{" "}
            {filteredProjects.length === 1
              ? t.projects.project
              : t.projects.projects}
          </p>

          <p className={`text-sm font-medium text-brand ${amharicText ? "leading-8" : ""}`}>
            {categoryLabels[activeCategory] || activeCategory}
          </p>
        </div>

        {/* PROJECT GRID */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <StaggerContainer
              key={activeCategory}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
              stagger={0.15}
              delay={0.1}
            >
              {filteredProjects.map((project, index) => (
                <StaggerItem
                  key={project.id || project.title || index}
                >
                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <SurfaceCard className="h-full overflow-hidden border border-white/10 transition-colors duration-300 hover:border-brand/40">
                      <ProjectCard
                        project={project}
                        labels={t.projects}
                        language={language}
                      />
                    </SurfaceCard>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center"
            >
              <p className={`mb-3 text-xl font-semibold text-white ${amharicText ? "leading-10" : ""}`}>
                {t.projects.noProjects}
              </p>

              <p className={`text-sm text-slate-400 ${amharicText ? "leading-9" : ""}`}>
                {t.projects.noProjectsDescription}
              </p>

              <motion.button
                type="button"
                onClick={() => setActiveCategory("All")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`mt-6 rounded-full bg-brand px-6 py-3 text-sm font-bold text-dark ${amharicText ? "leading-8" : ""}`}
              >
                {t.projects.viewAll}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM MESSAGE */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-16">
            <SurfaceCard>
              <div className="px-6 py-8 text-center">
                <h3 className={`mb-3 text-xl font-bold text-white ${amharicText ? "leading-10" : ""}`}>
                  {t.projects.bottomTitle}
                </h3>

                <p className={`mx-auto max-w-2xl text-sm leading-7 text-slate-400 ${amharicText ? "leading-9" : ""}`}>
                  {t.projects.bottomDescription}
                </p>
              </div>
            </SurfaceCard>
          </div>
        </Reveal>

      </Container>
    </section>
  );
}

export default Projects;
