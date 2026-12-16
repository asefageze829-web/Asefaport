
import { motion } from "motion/react";

import {
  Lightbulb,
  Code2,
  Target,
  Quote,
} from "lucide-react";

import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";

import StaggerContainer, {
  StaggerItem,
} from "../components/common/StaggerContainer";

import SurfaceCard from "../components/ui/SurfaceCard";

import { testimonials } from "../data/testimonials";
import { useLanguage } from "../context/LanguageContext";

function Testimonials() {
  const { t, language } = useLanguage();

  const amharicText = language === "am";

  const journeyKeys = [
    "learning",
    "practical",
    "problemSolving",
  ];

  const journeyIcons = [
    Lightbulb,
    Code2,
    Target,
  ];

  const translatedItems = testimonials.map((item, index) => ({
    ...item,
    ...t.testimonials.items[journeyKeys[index]],
    icon: journeyIcons[index],
  }));

  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden bg-dark"
    >
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.testimonials.eyebrow}
            title={t.testimonials.title}
            description={t.testimonials.description}
          />
        </Reveal>

        {/* DEVELOPMENT JOURNEY CARDS */}
        <StaggerContainer
          className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.16}
          delay={0.15}
        >
          {translatedItems.map((item) => {
            const Icon = item.icon;

            return (
              <StaggerItem key={item.id}>
                <motion.div
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <SurfaceCard className="h-full border border-white/10 transition-colors duration-300 hover:border-brand/40">

                    <div className="flex h-full flex-col p-6">

                      {/* ICON AND QUOTE */}
                      <div className="mb-6 flex items-center justify-between">

                        <motion.div
                          whileHover={{
                            rotate: -10,
                            scale: 1.1,
                          }}
                          transition={{ duration: 0.25 }}
                          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand"
                        >
                          <Icon size={28} />
                        </motion.div>

                        <Quote
                          size={34}
                          className="text-brand/50"
                        />

                      </div>

                      {/* CARD TITLE */}
                      <h3
                        className={`mb-2 text-xl font-bold text-white transition-colors hover:text-brand ${
                          amharicText ? "leading-10" : ""
                        }`}
                      >
                        {item.title}
                      </h3>

                      {/* CARD ROLE */}
                      <p
                        className={`mb-5 text-xs font-semibold uppercase tracking-wider text-brand ${
                          amharicText ? "leading-8 tracking-normal" : ""
                        }`}
                      >
                        {item.role}
                      </p>

                      {/* DESCRIPTION */}
                      <p
                        className={`flex-1 text-sm leading-7 text-slate-400 ${
                          amharicText ? "leading-9" : ""
                        }`}
                      >
                        {item.message}
                      </p>

                      {/* BOTTOM DECORATION */}
                      <div className="mt-7 border-t border-white/10 pt-4">
                        <div className="h-1 w-12 rounded-full bg-brand/60" />
                      </div>

                    </div>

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

export default Testimonials;
