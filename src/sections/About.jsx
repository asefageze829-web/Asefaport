
import {
  UserRound,
  GraduationCap,
  Lightbulb,
  Target,
  Code2,
  Laptop,
} from "lucide-react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";
import { useLanguage } from "../context/LanguageContext";

function About() {
  const { t, language } = useLanguage();

  const highlights = [
    {
      icon: GraduationCap,
      title: t.about.education,
      description: t.about.educationDescription,
    },
    {
      icon: Code2,
      title: t.about.webDevelopment,
      description: t.about.webDevelopmentDescription,
    },
    {
      icon: Lightbulb,
      title: t.about.problemSolving,
      description: t.about.problemSolvingDescription,
    },
    {
      icon: Target,
      title: t.about.goal,
      description: t.about.goalDescription,
    },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-[#080e1b]"
    >
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            description={t.about.description}
          />
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* ABOUT DESCRIPTION */}
          <Reveal direction="left" delay={0.1}>
            <div>

              <h3 className="mb-6 text-2xl font-bold text-white">
                {t.about.whoIAm}
              </h3>

              <p className={`mb-5 text-base leading-8 text-slate-400 ${
                language === "am" ? "leading-10" : ""
              }`}>
                {t.about.paragraph1}
              </p>

              <p className={`mb-5 text-base leading-8 text-slate-400 ${
                language === "am" ? "leading-10" : ""
              }`}>
                {t.about.paragraph2}
              </p>

              <p className={`text-base leading-8 text-slate-400 ${
                language === "am" ? "leading-10" : ""
              }`}>
                {t.about.paragraph3}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <UserRound className="shrink-0 text-brand" size={25} />

                <span className="font-semibold text-white">
                  {t.about.passion}
                </span>
              </div>

            </div>
          </Reveal>

          {/* HIGHLIGHT CARDS */}
          <div className="grid gap-5 sm:grid-cols-2">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  direction="up"
                  delay={index * 0.15}
                >
                  <SurfaceCard className="h-full transition duration-300 hover:-translate-y-2 hover:border-brand/40">

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon size={25} />
                    </div>

                    <h4 className="mb-3 text-lg font-bold text-white">
                      {item.title}
                    </h4>

                    <p className={`text-sm leading-7 text-slate-400 ${
                      language === "am" ? "leading-9" : ""
                    }`}>
                      {item.description}
                    </p>

                  </SurfaceCard>
                </Reveal>
              );
            })}

          </div>

        </div>

        {/* DEVELOPMENT PHILOSOPHY */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-16">

            <SurfaceCard className="p-8 transition duration-300 hover:border-brand/30 sm:p-10">

              <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <Laptop size={32} />
                </div>

                <div>

                  <h3 className="mb-3 text-xl font-bold text-white">
                    {t.about.philosophyTitle}
                  </h3>

                  <p className={`leading-8 text-slate-400 ${
                    language === "am" ? "leading-10" : ""
                  }`}>
                    {t.about.philosophyDescription}
                  </p>

                </div>

              </div>

            </SurfaceCard>

          </div>
        </Reveal>

      </Container>
    </section>
  );
}

export default About;
