
import {
  Download,
  Code2,
  Monitor,
  Database,
  Sparkles,
} from "lucide-react";

import { motion } from "motion/react";

import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";
import { useLanguage } from "../context/LanguageContext";

function Hero() {
  const { t, language } = useLanguage();

  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
  ];

  return (
    <section
      id="home"
      className="grid-background relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* BACKGROUND GLOW EFFECTS */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />

      <Container>
        <div className="relative z-10 grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            {/* WELCOME LABEL */}
            <Reveal direction="up" delay={0.1}>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                <Sparkles size={15} />
                {t.hero.welcome}
              </span>
            </Reveal>

            {/* MAIN HEADING */}
            <Reveal direction="up" delay={0.2}>
              <h1 className="heading-font mt-5 text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
                {t.hero.name}

                <span className="block text-gradient">
                  {t.hero.role}
                </span>
              </h1>
            </Reveal>

            {/* SUBTITLE */}
            <Reveal direction="up" delay={0.3}>
              <h2 className="mt-5 text-xl font-semibold text-brand sm:text-2xl">
                {t.hero.subtitle}
              </h2>
            </Reveal>

            {/* DESCRIPTION */}
            <Reveal direction="up" delay={0.4}>
              <p
                className={`mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg ${
                  language === "am" ? "leading-10" : ""
                }`}
              >
                {t.hero.description}
              </p>
            </Reveal>

            {/* ACTION BUTTONS */}
            <Reveal direction="up" delay={0.5}>
              <div className="mt-9 flex flex-wrap gap-4">

                <Button
                  href="#projects"
                  variant="primary"
                  icon
                >
                  {t.hero.viewProjects}
                </Button>

                <Button
                  href="/resume.pdf"
                  variant="secondary"
                  download
                >
                  <Download size={18} />
                  {t.hero.downloadCV}
                </Button>

              </div>
            </Reveal>

            {/* TECHNOLOGY BADGES */}
            <Reveal direction="up" delay={0.6}>
              <div className="mt-10">

                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  {t.hero.technologiesTitle}
                </p>

                <div className="flex flex-wrap gap-3">
                  {technologies.map((technology, index) => (
                    <motion.span
                      key={technology}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1,
                      }}
                      whileHover={{
                        y: -5,
                        scale: 1.05,
                      }}
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                    >
                      {technology}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>

          </div>

          {/* RIGHT PROFILE CARD */}
          <Reveal direction="right" delay={0.3}>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative mx-auto w-full max-w-md"
            >

              {/* OUTER GLOW */}
              <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-brand/20 via-transparent to-blue-500/20 blur-2xl" />

              <SurfaceCard className="relative p-8 sm:p-10">

                {/* PROFILE INITIALS */}
                <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-2 border-brand/40 bg-gradient-to-br from-brand/20 to-blue-500/10 shadow-2xl shadow-cyan-500/10 sm:h-48 sm:w-48">

                  <span className="heading-font text-6xl font-extrabold text-brand sm:text-7xl">
                    AG
                  </span>

                  <div className="absolute inset-0 rounded-full border border-brand/20" />

                </div>

                {/* PROFILE DETAILS */}
                <div className="text-center">

                  <h2 className="text-2xl font-bold text-white">
                    {t.hero.name}
                  </h2>

                  <p className="mt-2 text-sm text-brand">
                    {t.hero.profileRole}
                  </p>

                  <p
                    className={`mx-auto mt-4 max-w-xs text-sm leading-7 text-slate-400 ${
                      language === "am" ? "leading-9" : ""
                    }`}
                  >
                    {t.hero.profileDescription}
                  </p>

                </div>

                {/* SKILL CARDS */}
                <div className="mt-8 grid grid-cols-3 gap-3">

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center transition hover:-translate-y-1 hover:border-brand/40">
                    <Code2 className="mx-auto mb-2 text-brand" size={24} />

                    <p className="text-xs font-semibold text-slate-300">
                      {t.hero.frontend}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center transition hover:-translate-y-1 hover:border-brand/40">
                    <Database className="mx-auto mb-2 text-brand" size={24} />

                    <p className="text-xs font-semibold text-slate-300">
                      {t.hero.database}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center transition hover:-translate-y-1 hover:border-brand/40">
                    <Monitor className="mx-auto mb-2 text-brand" size={24} />

                    <p className="text-xs font-semibold text-slate-300">
                      {t.hero.webApps}
                    </p>
                  </div>

                </div>

                {/* STATUS */}
                <div className="mt-7 flex items-center justify-center gap-2 border-t border-white/10 pt-6">

                  <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-lg shadow-green-400/40" />

                  <span className="text-xs font-medium text-slate-400">
                    {t.hero.status}
                  </span>

                </div>

              </SurfaceCard>
            </motion.div>
          </Reveal>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
